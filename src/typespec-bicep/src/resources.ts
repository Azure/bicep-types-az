// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { EmitContext, getNamespaceFullName, getProperty, Model, ModelProperty, Namespace, navigateTypesInNamespace, Operation, Program, Type } from "@typespec/compiler";
import { ScopeType } from "@azure/bicep-types";
import { getArmProviderNamespace, getArmResource, getArmResourceOperationData, getPublicResourceKind, getResourceOperation,
  getSingletonResourceKey, getUsedLibraryNamespaces, isArmProviderNamespace, isCustomAzureResource, isSingletonResource,
  resolveArmResourceOperations, resolveResourceOperations, ArmResourceDetails, ArmResourceOperation, ResolvedResource } from "@azure-tools/typespec-azure-resource-manager";
import { getHttpService, getHttpOperation, getRoutePath, HttpOperation } from "@typespec/http";
import { getActionDetails, getParentResource, getResourceOperation as getRestResourceOperation } from "@typespec/rest";
import { BicepEmitterOptions, $lib } from "./lib.js";
import { expandParameterizedSegments, getActionNameFromPath, getActionTypeSegmentsFromPath, getDefaultScopeFromKind,
  getFullyQualifiedType, getNestedActionTypeSegments, getProviderNamespaceFromPath, getResolvedTypeSegments,
  getScopeFromPath, getTypeSegmentsFromPath, isProviderOrResourceActionPath, isResourceInstancePath } from "./resource-helpers.js";

/**
 * Describes the scope path segments for an ARM resource type.
 */
export interface ResourceDescriptor {
  namespace: string;
  typeSegments: string[];
  apiVersion: string;
  readableScopes: ScopeType;
  writableScopes: ScopeType;
  constantName?: string;
}

/**
 * A single ARM resource definition extracted from the TypeSpec program.
 */
export interface ResourceDefinition {
  descriptor: ResourceDescriptor;
  /** The TypeSpec Model representing the resource body (PUT request body). */
  putModel?: Model;
  /** The TypeSpec Model representing the resource response (GET response). */
  getModel?: Model;
  /** The name property on the resource, including any constraint decorators. */
  nameProperty?: ModelProperty;
  /** False when this model only exposes actions (no lifecycle operations) at this path. */
  hasPathLifecycle?: boolean;
}

/**
 * An ARM resource action (POST list* operation).
 */
export interface ResourceActionDefinition {
  actionName: string;
  descriptor: ResourceDescriptor;
  requestType?: Type;
  responseType?: Type;
}

/**
 * A top-level provider operation (e.g. checkNameAvailability).
 */
export interface ProviderOperationDefinition {
  operationName: string;
  namespace: string;
  resourceType: string;
  apiVersion: string;
  requestType?: Type;
  responseType?: Type;
}

/**
 * All resource definitions grouped by provider namespace and API version.
 */
export interface ProviderDefinition {
  namespace: string;
  apiVersion: string;
  resourcesByType: Record<string, ResourceDefinition[]>;
  resourceActions: ResourceActionDefinition[];
  providerOperations: ProviderOperationDefinition[];
}

/**
 * Get the existing provider entry for a namespace/apiVersion pair, creating it if absent.
 */
function getOrCreateProvider(providers: Map<string, ProviderDefinition>, namespace: string, apiVersion: string): ProviderDefinition {
  const key = `${namespace.toLowerCase()}/${apiVersion}`;
  let provider = providers.get(key);
  if (!provider) {
    provider = { namespace, apiVersion, resourcesByType: {}, resourceActions: [], providerOperations: [] };
    providers.set(key, provider);
  }
  return provider;
}

/**
 * Extract all ARM provider definitions from a TypeSpec program.
 *
 * Uses the official @azure-tools/typespec-azure-resource-manager APIs
 * to discover ARM resources in a service snapshot,
 * their operations, and determine scopes from actual REST paths.
 */
export function getProviderDefinitions(context: EmitContext<BicepEmitterOptions>, serviceNamespace: Namespace, version?: string): ProviderDefinition[] {
  const program = context.program;
  const providers = new Map<string, ProviderDefinition>();
  const serviceProviderNamespace = getArmProviderNamespace(program, serviceNamespace);

  // Global ARM discovery caches contain the original, unversioned models.
  // Discover resources and operations from this service snapshot instead.
  // Resources may also be declared in ARM library namespaces brought in with @useLibraryNamespace
  // or referenced as template instances through the service's HTTP operations.
  const armResources: ArmResourceDetails[] = [];
  const armResourceModels = new Set<Model>();
  function addArmResource(model: Model, defaultProviderNamespace?: string): void {
    if (armResourceModels.has(model)) return;
    const resource = getArmResource(program, model);
    if (resource) {
      armResourceModels.add(model);
      armResources.push({
        ...resource,
        armProviderNamespace: resource.armProviderNamespace || defaultProviderNamespace || "",
        operations: resolveResourceOperations(program, model),
      });
    }
  }

  for (const namespace of [serviceNamespace, ...(getUsedLibraryNamespaces(program, serviceNamespace) ?? [])]) {
    navigateTypesInNamespace(namespace, {
      model: (model) => addArmResource(model, serviceProviderNamespace),
    });
  }

  const [httpService, diagnostics] = getHttpService(program, serviceNamespace);
  program.reportDiagnostics(diagnostics);
  const httpOperations = httpService.operations.filter((operation) => !isClientScopedOperation(operation.operation));

  for (const operation of httpOperations) {
    const resourceType = getRestResourceOperation(program, operation.operation)?.resourceType;
    if (resourceType) {
      addArmResource(resourceType, serviceProviderNamespace);
    }
  }

  const resolvedResources: ResolvedResource[] = armResources.flatMap((resource) =>
    resolveArmResourceOperations(program, resource.typespecType)
      .flatMap((resolved) => {
        const filtered = filterClientScopedResolvedResource(resolved);
        return filtered ? [{
          ...filtered,
          type: resource.typespecType,
          kind: getPublicResourceKind(resource.typespecType) ?? "Other",
          providerNamespace: resource.armProviderNamespace,
        }] : [];
      }),
  );

  // Data-plane services have no ARM provider namespace, so their operations are not ARM provider actions.
  const providerOperations = !serviceProviderNamespace ? [] : httpOperations
    .filter((operation) => !getArmResourceOperationData(program, operation.operation))
    .filter((operation) =>
      !!getResourceOperation(program, operation.operation)
      || !!operation.operation.interface
      || !!getActionDetails(program, operation.operation)
      || !!getRoutePath(program, operation.operation)
      || /\/providers\//i.test(operation.path),
    );
  const { customResourceRoutes, httpResourceScopes, httpResourcePutModels, httpPutRoutes } = getHttpResourceMetadata(program, httpOperations);
  const resolvedAliasRoutes: ResolvedAliasRoute[] = [];

  /** Discover a single ARM resource's type(s) and record them on its provider. */
  function processArmResource(armResource: (typeof armResources)[number]): void {
    const namespace = armResource.armProviderNamespace;
    if (!namespace) {
      $lib.reportDiagnostic(program, {
        code: "missing-provider-namespace",
        target: armResource.typespecType,
        format: { resource: armResource.name },
      });
      return;
    }

    const model = armResource.typespecType;
    const lifecycle = getPublicLifecycleOperations(program, model);
    const apiVersion = version ?? getApiVersion(model.namespace) ?? getApiVersion(serviceNamespace);
    if (!apiVersion) {
      $lib.reportDiagnostic(program, {
        code: "missing-api-version",
        target: model,
        format: { resource: armResource.name },
      });
      return;
    }

    const provider = getOrCreateProvider(providers, namespace, apiVersion);

    // A single resource model can be exposed at multiple paths. Preserve every
    // resolved instance instead of selecting only the first one. Exclude
    // instances that merely share a route with the resource but whose actual
    // lifecycle operation returns a different model (e.g. a "backups" or
    // "commands" sub-path read that returns an unrelated response type) —
    // those aren't real instances of this resource.
    const resolvedCandidates = resolvedResources.filter((r) => r.type === model || r.resourceName === armResource.name);
    const resolvedMatches = resolvedCandidates.filter((r) => resolvedRepresentsModel(r, armResource));
    for (const resolved of resolvedCandidates) {
      if (!resolvedMatches.includes(resolved)) {
        queueResolvedAliasRoute(provider, model, resolved);
      }
    }

    // Determine scopes from operations and paths
    const { readableScopes, writableScopes } = getResourceScopesFromArm(program, armResource, resolvedMatches, httpResourceScopes);

    const routeMatches = customResourceRoutes.get(model) ?? [];
    if (readableScopes === ScopeType.None && writableScopes === ScopeType.None && routeMatches.length === 0) {
      $lib.reportDiagnostic(program, {
        code: "no-resource-scopes",
        target: model,
        format: { resource: armResource.name },
      });
      // The resource itself has no deployable scopes here, but its actions are still callable functions.
      for (const resolved of resolvedMatches) {
        const typeSegments = getResolvedTypeSegments(resolved.resourceType.types, armResource.collectionName, resolved.resourceInstancePath);
        for (const segments of expandParameterizedSegments(typeSegments, armResource)) {
          if (!segments.some((segment) => segment.startsWith("{"))) {
            discoverResourceActions(resolved, provider, segments);
          }
        }
      }
      return;
    }

    // Check for singleton resources (e.g. @singleton("default"))
    const isSingleton = isSingletonResource(program, model);
    const singletonKey = isSingleton ? getSingletonResourceKey(program, model) : undefined;

    // Build resource paths with fallback priority:
    // 1. Use resolved matches from ARM library
    // 2. Fall back to custom HTTP routes
    // 3. Fall back to singleton route or parent/collection chain
    const resourcePaths = buildResourcePaths(program, resolvedMatches, routeMatches, armResource, readableScopes, writableScopes, httpResourceScopes);
    const seenResourcePaths = new Set<string>();

    for (const resourcePath of resourcePaths) {
      if (resourcePath.typeSegments.length === 0) {
        $lib.reportDiagnostic(program, {
          code: "unmapped-type-segments",
          target: model,
          format: { resource: armResource.name },
        });
        continue;
      }

      const expandedSegmentSets = expandParameterizedSegments(resourcePath.typeSegments, armResource);

      for (const segments of expandedSegmentSets) {
        if (segments.some((segment) => segment.startsWith("{"))) {
          continue;
        }
        const fullyQualifiedType = `${namespace}/${segments.join("/")}`.toLowerCase();
        if (seenResourcePaths.has(fullyQualifiedType)) {
          // Another resolved route for the same type (e.g. a subscription-level
          // list) may carry the actions, so collect them before skipping.
          if (resourcePath.resolved) {
            discoverResourceActions(resourcePath.resolved, provider, segments);
          }
          continue;
        }
        seenResourcePaths.add(fullyQualifiedType);

        // Resources without resolved ARM routes are inferred from HTTP routes or
        // collection names, so they must not collide with a resolved definition
        // (e.g. a read-only response projection of another resource).
        if (resolvedMatches.length === 0 && provider.resourcesByType[fullyQualifiedType]?.length) {
          continue;
        }

        if (!provider.resourcesByType[fullyQualifiedType]) {
          provider.resourcesByType[fullyQualifiedType] = [];
        }

        const createOperation = getWriteOperations(resourcePath.resolved?.operations.lifecycle.createOrUpdate)[0]
          ?? (resourcePath.ownLifecycleOnly ? undefined : getWriteOperations(lifecycle.createOrUpdate)[0]);
        const key = getHttpResourceKey(namespace, segments);
        const definition: ResourceDefinition = {
          descriptor: {
            namespace,
            typeSegments: segments,
            apiVersion,
            readableScopes: resourcePath.readableScopes,
            writableScopes: resourcePath.writableScopes,
            constantName: singletonKey,
          },
          putModel: getOperationRequestModel(createOperation?.httpOperation)
            ?? httpResourcePutModels.get(key)
            ?? (resourcePath.writableScopes !== ScopeType.None ? model : undefined),
          getModel: model,
          nameProperty: resourcePath.nameProperty ?? getProperty(model, "name"),
          hasPathLifecycle: resourcePath.resolved ? hasLifecycleOperations(resourcePath.resolved) : undefined,
        };
        provider.resourcesByType[fullyQualifiedType].push(definition);

        if (resourcePath.resolved) {
          discoverResourceActions(resourcePath.resolved, provider, segments);
          for (const nested of getNestedActionResources(resolvedResources, resourcePath.resolved, model, armResource)) {
            discoverResourceActions(nested, provider, segments, resourcePath.resolved.resourceInstancePath);
          }
        }
      }
    }
  }

  /**
   * Queue a resolved route that shares a resource's operations but is a
   * distinct resource type (e.g. a PUT-only sub-resource with its own request
   * and response models).
   */
  function queueResolvedAliasRoute(provider: ProviderDefinition, model: Model, resolved: ResolvedResource): void {
    const { read, createOrUpdate } = resolved.operations.lifecycle;
    const readOperation = read?.[0]?.httpOperation;
    const putOperation = getWriteOperations(createOrUpdate)[0]?.httpOperation;
    const instanceOperation = readOperation ?? putOperation;
    if (!instanceOperation) {
      return;
    }

    const returnsModel = [readOperation, putOperation].some((operation) => operation && [...getResponseBodyModels(operation)].includes(model));
    // Reads that return unrelated models (e.g. "backups" or "commands" sub-paths)
    // are not resources; PUT routes are resources in their own right.
    if (!returnsModel && !putOperation) {
      return;
    }

    const typeSegments = getTypeSegmentsFromPath(instanceOperation.path);
    if (!typeSegments || typeSegments.some((segment) => segment.startsWith("{"))) {
      return;
    }

    const getModel = returnsModel ? model : [...getResponseBodyModels(putOperation!)][0];
    resolvedAliasRoutes.push({
      provider,
      typeSegments,
      resolved,
      getModel,
      putModel: (putOperation && getOperationRequestModel(putOperation)) ?? getModel,
      nameProperty: getInstanceNameParameter(instanceOperation) ?? getProperty(model, "name"),
    });
  }

  function processResolvedAliasRoute(alias: ResolvedAliasRoute): void {
    const { provider, typeSegments } = alias;
    const fullyQualifiedType = `${provider.namespace}/${typeSegments.join("/")}`.toLowerCase();
    if (provider.resourcesByType[fullyQualifiedType]?.length) {
      return;
    }

    const scopes = httpResourceScopes.get(getHttpResourceKey(provider.namespace, typeSegments));
    if (!scopes || (scopes.readableScopes === ScopeType.None && scopes.writableScopes === ScopeType.None)) {
      return;
    }

    provider.resourcesByType[fullyQualifiedType] = [{
      descriptor: {
        namespace: provider.namespace,
        typeSegments,
        apiVersion: provider.apiVersion,
        readableScopes: scopes.readableScopes,
        writableScopes: scopes.writableScopes,
      },
      putModel: scopes.writableScopes !== ScopeType.None ? alias.putModel : undefined,
      getModel: alias.getModel,
      nameProperty: alias.nameProperty,
    }];
    discoverResourceActions(alias.resolved, provider, typeSegments);
  }

  /** Record a top-level provider operation (e.g. checkNameAvailability) on its provider. */
  function processProviderOperation(httpOperation: HttpOperation): void {
    if (httpOperation.verb !== "post") {
      return;
    }

    const { operation } = httpOperation;
    const operationNs = operation.namespace ?? operation.interface?.namespace;
    if (!operationNs) {
      return;
    }

    const operationPath = httpOperation.path;
    const hasProvidersSegment = operationPath.toLowerCase().split("/").includes("providers");
    if (hasProvidersSegment && !isProviderOrResourceActionPath(operationPath)) {
      return;
    }

    const enclosingArmNs = getEnclosingArmProviderNamespace(program, operationNs);
    const operationNamespace = getProviderNamespaceFromPath(operationPath)
      ?? (enclosingArmNs && getArmProviderNamespace(program, enclosingArmNs))
      ?? serviceProviderNamespace
      ?? getNamespaceFullName(operationNs);
    if (operationNamespace.toLowerCase() === "microsoft.thiswillbereplaced") {
      return;
    }

    const apiVersion = version ?? getApiVersion(operationNs) ?? getApiVersion(serviceNamespace);
    if (!apiVersion) {
      return;
    }

    const action = getActionDetails(program, operation);
    const operationName = getActionNameFromPath(operationPath)
      ?? (action?.kind === "specified" ? action.name : undefined)
      ?? operation.name;
    const typeSegments = getActionTypeSegmentsFromPath(operationPath);
    if (typeSegments.some((segment) => segment.startsWith("{"))) {
      return;
    }
    const resourceType = [operationNamespace, ...typeSegments].join("/");
    const provider = getOrCreateProvider(providers, operationNamespace, apiVersion);

    if (hasAction(provider, resourceType, operationName)) {
      return;
    }

    provider.providerOperations.push({
      operationName,
      namespace: operationNamespace,
      resourceType,
      apiVersion,
      requestType: getOperationRequestType(httpOperation),
      responseType: getOperationResponseType(httpOperation),
    });
  }

  const hasResolvedMatches = (resource: ArmResourceDetails) =>
    resolvedResources.some((r) => (r.type === resource.typespecType || r.resourceName === resource.name) && resolvedRepresentsModel(r, resource));
  for (const armResource of [...armResources.filter(hasResolvedMatches), ...armResources.filter((resource) => !hasResolvedMatches(resource))]) {
    processArmResource(armResource);
  }

  for (const alias of resolvedAliasRoutes) {
    processResolvedAliasRoute(alias);
  }

  // Legacy @customAzureResource models and GET-only routes returning ARM resource
  // envelopes (e.g. a model extending Foundations.ProxyResource read via LegacyOperations)
  // are not reported as ARM resources, so derive them from their HTTP instance routes.
  for (const [model, routes] of customResourceRoutes) {
    if (armResourceModels.has(model)) {
      continue;
    }
    const isCustom = isCustomAzureResource(program, model);
    const isEnvelope = !isCustom && isArmResourceEnvelope(model);
    if (!isCustom && !isEnvelope) {
      continue;
    }

    const apiVersion = version ?? getApiVersion(model.namespace) ?? getApiVersion(serviceNamespace);
    if (!apiVersion) {
      continue;
    }

    for (const route of routes) {
      const routeNamespace = route.providerNamespace;
      if (!routeNamespace) {
        continue;
      }
      if (isEnvelope && (!route.armOperation || routeNamespace.toLowerCase() !== serviceProviderNamespace?.toLowerCase())) {
        continue;
      }

      const key = getHttpResourceKey(routeNamespace, route.typeSegments);
      const provider = getOrCreateProvider(providers, routeNamespace, apiVersion);
      const fullyQualifiedType = `${routeNamespace}/${route.typeSegments.join("/")}`.toLowerCase();
      if (provider.resourcesByType[fullyQualifiedType]) {
        continue;
      }

      const scopes = httpResourceScopes.get(key) ?? route;
      provider.resourcesByType[fullyQualifiedType] = [{
        descriptor: {
          namespace: routeNamespace,
          typeSegments: route.typeSegments,
          apiVersion,
          readableScopes: scopes.readableScopes,
          writableScopes: scopes.writableScopes,
        },
        putModel: scopes.writableScopes !== ScopeType.None ? (httpResourcePutModels.get(key) ?? model) : undefined,
        getModel: model,
        nameProperty: getProperty(model, "name"),
      }];
    }
  }

  // PUT instance routes whose bodies aren't ARM resource models (e.g. Key Vault's
  // "vaults/{vaultName}/accessPolicies/{operationKind}") are still deployable.
  if (serviceProviderNamespace) {
    for (const route of httpPutRoutes) {
      const apiVersion = version ?? getApiVersion(route.operation.operation.namespace) ?? getApiVersion(serviceNamespace);
      if (!apiVersion) continue;

      const provider = getOrCreateProvider(providers, route.namespace, apiVersion);
      const key = getHttpResourceKey(route.namespace, route.typeSegments);
      const fullyQualifiedType = `${route.namespace}/${route.typeSegments.join("/")}`.toLowerCase();
      if (provider.resourcesByType[fullyQualifiedType]) continue;

      const scopes = httpResourceScopes.get(key);
      provider.resourcesByType[fullyQualifiedType] = [{
        descriptor: {
          namespace: route.namespace,
          typeSegments: route.typeSegments,
          apiVersion,
          readableScopes: scopes?.readableScopes ?? ScopeType.None,
          writableScopes: scopes?.writableScopes ?? route.writableScopes,
        },
        putModel: route.requestModel,
        getModel: route.requestModel,
        nameProperty: route.nameProperty,
      }];
    }
  }

  for (const operation of providerOperations) {
    processProviderOperation(operation);
  }

  // The ARM library doesn't associate every POST action with a resource or provider operation
  // (e.g. singletons resolved to their parent's path, resources without lifecycle scopes,
  // actions on non-resource routes, or POST operations modeled as reads). Emit each remaining
  // ARM POST action on the resource type of its own route, matching AutoRest.
  if (serviceProviderNamespace) {
    for (const httpOperation of httpOperations) {
      if (httpOperation.verb !== "post" || !isProviderOrResourceActionPath(httpOperation.path)) {
        continue;
      }

      const actionName = getActionNameFromPath(httpOperation.path);
      const namespace = getProviderNamespaceFromPath(httpOperation.path);
      const operationNs = httpOperation.operation.namespace ?? httpOperation.operation.interface?.namespace;
      const apiVersion = version ?? getApiVersion(operationNs) ?? getApiVersion(serviceNamespace);
      const typeSegments = getActionTypeSegmentsFromPath(httpOperation.path);
      if (!actionName || !namespace || !apiVersion || typeSegments.some((segment) => segment.startsWith("{"))) {
        continue;
      }
      if (namespace.toLowerCase() === "microsoft.thiswillbereplaced") {
        continue;
      }

      const provider = getOrCreateProvider(providers, namespace, apiVersion);
      const resourceType = [namespace, ...typeSegments].join("/");
      if (hasAction(provider, resourceType, actionName)) {
        continue;
      }

      if (typeSegments.length > 0) {
        addResourceAction(httpOperation, provider, typeSegments);
      } else {
        provider.providerOperations.push({
          operationName: actionName,
          namespace,
          resourceType,
          apiVersion,
          requestType: getOperationRequestType(httpOperation),
          responseType: getOperationResponseType(httpOperation),
        });
      }
    }
  }

  return [...providers.values()];
}

interface ResourceRoute {
  typeSegments: string[];
  readableScopes: ScopeType;
  writableScopes: ScopeType;
  resolved?: ResolvedResource;
  providerNamespace?: string;
  armOperation?: boolean;
  /** Only use the resolved entry's own lifecycle operations (not the model's). */
  ownLifecycleOnly?: boolean;
  /** Overrides the model's name property (e.g. the instance path parameter). */
  nameProperty?: ModelProperty;
}

interface ResolvedAliasRoute {
  provider: ProviderDefinition;
  typeSegments: string[];
  resolved: ResolvedResource;
  getModel?: Model;
  putModel?: Model;
  nameProperty?: ModelProperty;
}

interface HttpPutRoute {
  namespace: string;
  typeSegments: string[];
  writableScopes: ScopeType;
  requestModel: Model;
  nameProperty?: ModelProperty;
  operation: HttpOperation;
}

interface ResourceScopes {
  readableScopes: ScopeType;
  writableScopes: ScopeType;
}

function hasAction(provider: ProviderDefinition, resourceType: string, actionName: string): boolean {
  const targetType = resourceType.toLowerCase();
  const targetName = actionName.toLowerCase();
  return (
    provider.resourceActions.some(
      (action) => getFullyQualifiedType(action.descriptor).toLowerCase() === targetType && action.actionName.toLowerCase() === targetName,
    ) ||
    provider.providerOperations.some(
      (op) => op.resourceType.toLowerCase() === targetType && op.operationName.toLowerCase() === targetName,
    )
  );
}

function hasLifecycleOperations(resolved: ResolvedResource): boolean {
  const lifecycle = resolved.operations.lifecycle;
  return !!(lifecycle.read?.length || getWriteOperations(lifecycle.createOrUpdate).length || lifecycle.update?.length);
}

/**
 * Whether an operation is limited to specific client languages by `@Azure.ClientGenerator.Core.scope` (e.g.
 * `@@scope(op, "csharp")`). Such operations are not part of the REST API surface emitted to OpenAPI.
 */
function isClientScopedOperation(operation: Operation): boolean {
  return operation.decorators.some((decorator) => {
    const definition = decorator.definition;
    if (definition?.name !== "@scope" || getNamespaceFullName(definition.namespace) !== "Azure.ClientGenerator.Core") {
      return false;
    }
    const scope = decorator.args[0]?.jsValue;
    return typeof scope === "string" && !scope.trim().startsWith("!");
  });
}

function filterClientScopedOperations<T extends { operation: Operation }>(operations: T[] | undefined): T[] | undefined {
  return operations?.filter((operation) => !isClientScopedOperation(operation.operation));
}

function filterClientScopedResolvedResource<T extends Pick<ResolvedResource, "operations">>(resolved: T): T | undefined {
  const { lifecycle, actions, lists } = resolved.operations;
  const hadOperations = !!(
    lifecycle.read?.length || lifecycle.createOrUpdate?.length || lifecycle.update?.length || lifecycle.delete?.length
    || actions.length || lists.length
  );
  const filteredLifecycle = {
    ...lifecycle,
    read: filterClientScopedOperations(lifecycle.read),
    createOrUpdate: filterClientScopedOperations(lifecycle.createOrUpdate),
    update: filterClientScopedOperations(lifecycle.update),
    delete: filterClientScopedOperations(lifecycle.delete),
  };
  const filteredActions = filterClientScopedOperations(actions) ?? [];
  const filteredLists = filterClientScopedOperations(lists) ?? [];
  const hasRemainingOperations = !!(
    filteredLifecycle.read?.length || filteredLifecycle.createOrUpdate?.length || filteredLifecycle.update?.length || filteredLifecycle.delete?.length
    || filteredActions.length || filteredLists.length
  );
  if (hadOperations && !hasRemainingOperations) {
    return undefined;
  }
  return {
    ...resolved,
    operations: {
      ...resolved.operations,
      lifecycle: filteredLifecycle,
      actions: filteredActions,
      lists: filteredLists,
    },
  };
}

function getPublicLifecycleOperations(program: Program, model: Model) {
  const lifecycle = resolveResourceOperations(program, model).lifecycle;
  const filterOp = <T extends { operation: Operation }>(op: T | undefined) =>
    op && !isClientScopedOperation(op.operation) ? op : undefined;
  return {
    ...lifecycle,
    read: filterOp(lifecycle.read),
    createOrUpdate: filterOp(lifecycle.createOrUpdate),
    update: filterOp(lifecycle.update),
    delete: filterOp(lifecycle.delete),
  };
}

/**
 * Whether a createOrUpdate operation is a PUT write rather than a POST action.
 */
function isWriteOperation(operation: ArmResourceOperation): boolean {
  return operation.httpOperation.verb === "put";
}

function getWriteOperations(operations: ArmResourceOperation[] | ArmResourceOperation | undefined): ArmResourceOperation[] {
  return (Array.isArray(operations) ? operations : operations ? [operations] : []).filter(isWriteOperation);
}

/** Get the path parameter that names the instance addressed by an operation's route. */
function getInstanceNameParameter(operation: HttpOperation): ModelProperty | undefined {
  const name = operation.path.split("/").filter(Boolean).at(-1)?.match(/^\{([^}]+)\}$/)?.[1];
  return operation.parameters.parameters.find((parameter) => parameter.type === "path" && parameter.name === name)?.param;
}

/** Whether a resolved resource's path ends in the resource model's own collection segment. */
function isCollectionPath(resolved: ResolvedResource, armResource: ArmResourceDetails): boolean {
  const collectionName = armResource.collectionName;
  return collectionName !== undefined && resolved.resourceType.types.at(-1)?.toLowerCase() === collectionName.toLowerCase();
}

/** Whether a resolved resource is a constant-name child resource resolved to its parent's instance path. */
function isConstantNameChild(resolved: ResolvedResource, armResource: ArmResourceDetails): boolean {
  const collectionName = armResource.collectionName;
  const nameType = armResource.typespecType.properties.get("name")?.type;
  if (!collectionName || resolved.resourceName !== armResource.name || nameType?.kind !== "String") {
    return false;
  }
  const instanceSuffix = `/${collectionName}/${nameType.value}`.toLowerCase();
  return (resolved.operations.lifecycle.read ?? []).some((operation) => operation.path.toLowerCase().endsWith(instanceSuffix));
}

/** Whether a resolved resource exposes the same model under an alternate collection path (e.g. via LegacyOperations). */
function isAlternateCollectionPath(resolved: ResolvedResource, armResource: ArmResourceDetails): boolean {
  const instancePath = resolved.resourceInstancePath.toLowerCase();
  return isResourceInstancePath(resolved.resourceInstancePath)
    && (resolved.operations.lifecycle.read ?? []).some((operation) =>
      operation.path.toLowerCase() === instancePath
      && [...getResponseBodyModels(operation.httpOperation)].includes(armResource.typespecType));
}

/**
 * Determines whether a resolved resource actually represents an instance of
 * `model`, as opposed to a synthetic entry created because some operation
 * (e.g. a read-styled action with extra path segments like a "backups" or
 * "commands" sub-path) shares the resource's route but returns a different
 * model. `resolveArmResources` groups operations purely by instance path, so
 * such operations get attached to the outer resource type even though their
 * request/response body is unrelated to it.
 */
function resolvedRepresentsModel(resolved: ResolvedResource, armResource: ArmResourceDetails): boolean {
  if (isCollectionPath(resolved, armResource)) {
    return true;
  }
  if (isConstantNameChild(resolved, armResource)) {
    return true;
  }
  return isAlternateCollectionPath(resolved, armResource);
}

/**
 * Build the list of resource paths with fallback priority:
 * 1. If resolved matches exist from ARM library, use those
 * 2. Else if custom HTTP routes exist, use those
 * 3. Else derive from singleton route or parent/collection chain
 */
function buildResourcePaths(
  program: Program,
  resolvedMatches: ResolvedResource[],
  routeMatches: ResourceRoute[],
  armResource: ArmResourceDetails,
  readableScopes: ScopeType,
  writableScopes: ScopeType,
  httpResourceScopes: Map<string, ResourceScopes>,
): ResourceRoute[] {
  if (resolvedMatches.length > 0) {
    const getSegments = (resolved: ResolvedResource) =>
      !isCollectionPath(resolved, armResource) && !isConstantNameChild(resolved, armResource)
        ? [...resolved.resourceType.types]
        : getResolvedTypeSegments(resolved.resourceType.types, armResource.collectionName, resolved.resourceInstancePath);
    const typeKey = (resolved: ResolvedResource) => getSegments(resolved).join("/").toLowerCase();
    const multipleTypes = new Set(resolvedMatches.map(typeKey)).size > 1;

    return resolvedMatches.map((resolved) => {
      const isAlternate = !isCollectionPath(resolved, armResource) && !isConstantNameChild(resolved, armResource);
      const typeSegments = getSegments(resolved);
      if (isAlternate) {
        const ownScopes = getResolvedScopes([resolved], httpResourceScopes, false);
        const readOp = resolved.operations.lifecycle.read?.find((operation) => operation.path.toLowerCase() === resolved.resourceInstancePath.toLowerCase());
        return {
          typeSegments,
          readableScopes: ownScopes.readableScopes,
          writableScopes: ownScopes.writableScopes,
          resolved,
          ownLifecycleOnly: true,
          nameProperty: readOp ? getInstanceNameParameter(readOp.httpOperation) : undefined,
        };
      }

      const ownScopes = multipleTypes
        ? getResolvedScopes(resolvedMatches.filter((match) => typeKey(match) === typeKey(resolved)), httpResourceScopes)
        : undefined;
      const hasOwnScopes = ownScopes && (ownScopes.readableScopes !== ScopeType.None || ownScopes.writableScopes !== ScopeType.None);
      return {
        typeSegments,
        readableScopes: hasOwnScopes ? ownScopes.readableScopes : readableScopes,
        writableScopes: hasOwnScopes ? ownScopes.writableScopes : writableScopes,
        resolved,
      };
    });
  }

  if (routeMatches.length > 0) {
    return routeMatches.map((route) => {
      const httpScopes = httpResourceScopes.get(getHttpResourceKey(route.providerNamespace ?? armResource.armProviderNamespace, route.typeSegments));
      return {
        ...route,
        readableScopes: route.readableScopes | readableScopes,
        writableScopes: route.writableScopes | writableScopes | (httpScopes?.writableScopes ?? ScopeType.None),
      };
    });
  }

  // Default: derive the type from the singleton's lifecycle route or the parent/collection chain
  return [
    {
      typeSegments: getSingletonRouteTypeSegments(program, armResource)
        ?? getCollectionTypeSegments(program, armResource.typespecType, armResource.collectionName),
      readableScopes,
      writableScopes,
    },
  ];
}

/**
 * ARM resolution maps singletons to their parent's path, so derive their type
 * from the singleton's own lifecycle route (e.g. ".../locations/{location}/placementScores/spot"),
 * which also covers parents that are not ARM resources themselves.
 */
function getSingletonRouteTypeSegments(program: Program, armResource: ArmResourceDetails): string[] | undefined {
  if (!isSingletonResource(program, armResource.typespecType)) {
    return undefined;
  }

  const lifecycle = getPublicLifecycleOperations(program, armResource.typespecType);
  const operation = lifecycle.read ?? lifecycle.createOrUpdate;
  const path = operation && getArmOperationPath(program, operation);
  const typeSegments = path ? getTypeSegmentsFromPath(path) : undefined;
  const collectionName = armResource.collectionName?.toLowerCase();
  return typeSegments?.at(-1)?.toLowerCase() === collectionName && !typeSegments?.some((segment) => segment.startsWith("{"))
    ? typeSegments
    : undefined;
}

function getCollectionTypeSegments(program: Program, model: Model, collectionName: string | undefined, visited = new Set<Model>()): string[] {
  if (!collectionName || visited.has(model)) {
    return [];
  }
  visited.add(model);

  const parent = getParentResource(program, model);
  const parentResource = parent ? getArmResource(program, parent) : undefined;
  const parentSegments = parent && parentResource ? getCollectionTypeSegments(program, parent, parentResource.collectionName, visited) : [];
  return [...parentSegments, collectionName];
}

const armEnvelopeModelNames = new Set(["Resource", "ProxyResource", "TrackedResource", "ExtensionResource", "AzureEntityResource"]);

/** Whether a model derives from one of the ARM resource envelope base models. */
function isArmResourceEnvelope(model: Model): boolean {
  for (let current = model.baseModel; current; current = current.baseModel) {
    if (armEnvelopeModelNames.has(current.name) && current.namespace && getNamespaceFullName(current.namespace).startsWith("Azure.ResourceManager")) {
      return true;
    }
  }
  return false;
}

function getHttpResourceKey(providerNamespace: string | undefined, typeSegments: string[]): string {
  const segments = typeSegments.join("/").toLowerCase();
  return providerNamespace ? `${providerNamespace.toLowerCase()}/${segments}` : segments;
}

/**
 * Finds resource instance GET/PUT routes that are implemented as HTTP operations.
 */
function getHttpResourceMetadata(program: Program, operations: HttpOperation[]): {
  customResourceRoutes: Map<Model, ResourceRoute[]>;
  httpResourceScopes: Map<string, ResourceScopes>;
  httpResourcePutModels: Map<string, Model>;
  httpPutRoutes: HttpPutRoute[];
} {
  const customResourceRoutes = new Map<Model, ResourceRoute[]>();
  const httpResourceScopes = new Map<string, ResourceScopes>();
  const httpResourcePutModels = new Map<string, Model>();
  const httpPutRoutes: HttpPutRoute[] = [];

  for (const operation of operations) {
    if (!isResourceInstancePath(operation.path)) {
      continue;
    }

    const typeSegments = getTypeSegmentsFromPath(operation.path);
    if (!typeSegments || typeSegments.some((segment) => segment.startsWith("{"))) continue;

    const providerNamespace = getProviderNamespaceFromPath(operation.path);
    const key = getHttpResourceKey(providerNamespace, typeSegments);
    const scopes = httpResourceScopes.get(key) ?? {
      readableScopes: ScopeType.None,
      writableScopes: ScopeType.None,
    };
    const scope = getScopeFromPath(operation.path);

    if (operation.verb === "get") {
      scopes.readableScopes |= scope;

      for (const responseModel of getResponseBodyModels(operation)) {
        const existing = customResourceRoutes.get(responseModel) ?? [];
        if (!existing.some((route) => getHttpResourceKey(route.providerNamespace, route.typeSegments) === key)) {
          existing.push({
            typeSegments,
            readableScopes: scope,
            writableScopes: ScopeType.None,
            providerNamespace,
            armOperation: !!getArmResourceOperationData(program, operation.operation),
          });
          customResourceRoutes.set(responseModel, existing);
        }
      }
    } else if (operation.verb === "put") {
      scopes.writableScopes |= scope;
      const requestModel = getOperationRequestModel(operation);
      if (requestModel) {
        httpResourcePutModels.set(key, requestModel);
        if (providerNamespace && !getArmResource(program, requestModel) && !isCustomAzureResource(program, requestModel)) {
          httpPutRoutes.push({
            namespace: providerNamespace,
            typeSegments,
            writableScopes: scope,
            requestModel,
            nameProperty: getInstanceNameParameter(operation),
            operation,
          });
        }
      }
    }
    httpResourceScopes.set(key, scopes);
  }

  // A route is recorded from its GET response, so also apply any PUT on the same path.
  for (const routes of customResourceRoutes.values()) {
    for (const route of routes) {
      route.writableScopes |= httpResourceScopes.get(getHttpResourceKey(route.providerNamespace, route.typeSegments))?.writableScopes ?? ScopeType.None;
    }
  }

  return { customResourceRoutes, httpResourceScopes, httpResourcePutModels, httpPutRoutes };
}

function* getResponseBodyModels(operation: HttpOperation): IterableIterator<Model> {
  for (const response of operation.responses) {
    for (const content of response.responses) {
      if (content.body?.type.kind === "Model") {
        yield content.body.type;
      }
    }
  }
}

/** Scopes derived from the resolved ARM operations (and optionally matching custom HTTP routes). */
function getResolvedScopes(
  resolvedMatches: ResolvedResource[],
  httpResourceScopes: Map<string, ResourceScopes>,
  includeHttpScopes = true,
): ResourceScopes {
  let readableScopes = ScopeType.None;
  let writableScopes = ScopeType.None;

  // A resolved resource can group routes with different parent scopes (e.g. `/{scope}/...` reads alongside a
  // tenant-only PUT), so derive scopes from each lifecycle operation's own path.
  const getOperationScopes = (operations: ArmResourceOperation[] | undefined) =>
    (operations ?? [])
      .filter((operation) => !isClientScopedOperation(operation.operation))
      .reduce((scopes, operation) => scopes | getScopeFromPath(operation.path), ScopeType.None);

  for (const resolved of resolvedMatches) {
    const ops = resolved.operations.lifecycle;
    readableScopes |= getOperationScopes(ops?.read);
    writableScopes |= getOperationScopes(getWriteOperations(ops?.createOrUpdate));

    if (includeHttpScopes) {
      const httpScopes = httpResourceScopes.get(getHttpResourceKey(resolved.providerNamespace, resolved.resourceType.types));
      if (httpScopes) {
        readableScopes |= httpScopes.readableScopes;
        writableScopes |= httpScopes.writableScopes;
      }
    }
  }

  return { readableScopes, writableScopes };
}

/**
 * Determine readable and writable scopes for a resource by examining its
 * resolved operations and their HTTP paths.
 */
function getResourceScopesFromArm(
  _program: Program,
  armResource: ArmResourceDetails,
  resolvedMatches: ResolvedResource[],
  httpResourceScopes: Map<string, ResourceScopes>,
): { readableScopes: ScopeType; writableScopes: ScopeType } {
  const lifecycle = getPublicLifecycleOperations(_program, armResource.typespecType);
  const hasWrite = getWriteOperations(lifecycle.createOrUpdate).length > 0;

  if (resolvedMatches.length > 0) {
    let { readableScopes, writableScopes } = getResolvedScopes(resolvedMatches, httpResourceScopes);

    // Resolved metadata supplies path-specific scopes, while lifecycle presence
    // remains authoritative in the ARM resource metadata.
    const defaultScope = getDefaultScopeFromKind(armResource.kind);
    if (lifecycle.read && readableScopes === ScopeType.None) {
      readableScopes |= defaultScope;
    }
    if (hasWrite && writableScopes === ScopeType.None) {
      writableScopes |= defaultScope;
    }

    return { readableScopes, writableScopes };
  }

  // Fall back: use lifecycle operations from ArmResourceDetails
  const hasRead = !!lifecycle.read;

  // Determine scope from the resource kind and any available path
  let scope = getDefaultScopeFromKind(armResource.kind);

  // Refine scope from lifecycle operation path if available
  const firstLifecycleOperation = lifecycle.read ?? getWriteOperations(lifecycle.createOrUpdate)[0] ?? lifecycle.update;
  if (firstLifecycleOperation) {
    scope = getArmOperationScope(_program, firstLifecycleOperation);
  }

  return {
    readableScopes: hasRead ? scope : ScopeType.None,
    writableScopes: hasWrite ? scope : ScopeType.None,
  };
}

interface ArmLifecycleOperation {
  path?: string;
  operation: Operation;
  resourceKind?: "legacy" | "legacy-extension";
}

function getArmOperationScope(program: Program, operation: ArmLifecycleOperation): ScopeType {
  const path = getArmOperationPath(program, operation);
  return path ? getScopeFromPath(path) : getDefaultScopeFromKind(operation.resourceKind ?? "Proxy");
}

function getArmOperationPath(program: Program, operation: ArmLifecycleOperation): string | undefined {
  if (operation.path) {
    return operation.path;
  }

  const [httpOperation, diagnostics] = getHttpOperation(program, operation.operation);
  program.reportDiagnostics(diagnostics);
  return httpOperation.path || undefined;
}

/**
 * Get the @armProviderNamespace that is, or encloses, a namespace.
 */
function getEnclosingArmProviderNamespace(program: Program, ns: Namespace): Namespace | undefined {
  for (let current: Namespace | undefined = ns; current; current = current.namespace) {
    if (isArmProviderNamespace(program, current)) {
      return current;
    }
  }
  return undefined;
}

/**
 * Find resolved entries that only hold actions declared on `parent`'s model but routed
 * beneath a nested child path (e.g. "{parent}/offers/{offerId}/acknowledgeNotification").
 */
function getNestedActionResources(resolvedResources: ResolvedResource[], parent: ResolvedResource, model: Model, armResource: ArmResourceDetails): ResolvedResource[] {
  const parentPrefix = `${parent.resourceInstancePath.toLowerCase()}/`;
  return resolvedResources.filter((r) => r !== parent
    && (r.type === model || r.resourceName === armResource.name)
    && r.resourceInstancePath.toLowerCase().startsWith(parentPrefix)
    && Object.values(r.operations.lifecycle).every((operations) => !operations || operations.length === 0)
    && r.operations.actions.length > 0);
}

/**
 * Discover POST actions associated with a canonical resolved resource path.
 */
function discoverResourceActions(resolved: ResolvedResource, provider: ProviderDefinition, typeSegments: string[], baseInstancePath = resolved.resourceInstancePath): void {
  // Legacy specs can declare a POST action as createOrUpdate (e.g. `@post @action("reconcile")`).
  const postLifecycleOperations = (resolved.operations.lifecycle.createOrUpdate ?? []).filter((operation) => operation.httpOperation.verb === "post");
  const operations = [...resolved.operations.actions, ...resolved.operations.lists, ...postLifecycleOperations];

  for (const action of operations) {
    if (action.httpOperation.verb !== "post") continue;

    // Skip actions routed beneath a single segment that can't be a child resource
    // (e.g. "{instance}/deltaModels/getStatus"), which would otherwise shadow the resource's own action.
    const nestedTypeSegments = getNestedActionTypeSegments(baseInstancePath, action.path);
    const relativeSegments = action.path.toLowerCase().startsWith(`${baseInstancePath.toLowerCase()}/`)
      ? action.path.slice(baseInstancePath.length).split("/").filter(Boolean)
      : [];
    if (relativeSegments.length > 1 && relativeSegments.length % 2 === 0) {
      continue;
    }

    addResourceAction(action.httpOperation, provider, [...typeSegments, ...nestedTypeSegments]);
  }
}

/**
 * Record a POST action on a resource type, unless it is already recorded.
 */
function addResourceAction(httpOperation: HttpOperation, provider: ProviderDefinition, typeSegments: string[]): void {
  if (httpOperation.verb !== "post") return;

  const actionName = getActionNameFromPath(httpOperation.path);
  if (!actionName) return;

  const descriptor: ResourceDescriptor = {
    namespace: provider.namespace,
    typeSegments,
    apiVersion: provider.apiVersion,
    readableScopes: getScopeFromPath(httpOperation.path),
    writableScopes: getScopeFromPath(httpOperation.path),
  };
  if (hasAction(provider, getFullyQualifiedType(descriptor), actionName)) {
    return;
  }

  provider.resourceActions.push({
    actionName,
    descriptor,
    requestType: getOperationRequestType(httpOperation),
    responseType: getOperationResponseType(httpOperation),
  });
}

/**
 * Get the API version from a provider namespace object.
 */
function getApiVersion(ns: Namespace | undefined): string | undefined {
  if (!ns) return undefined;

  // Look for a "Versions" enum in the namespace or parent namespaces
  let current: Namespace | undefined = ns;
  while (current) {
    const versionsEnum = current.enums.get("Versions");
    if (versionsEnum) {
      const members = [...versionsEnum.members.values()];
      if (members.length > 0) {
        const lastMember = members[members.length - 1];
        const value = lastMember.value ?? lastMember.name;
        return typeof value === "string" ? value : String(value);
      }
    }
    current = current.namespace;
  }

  return undefined;
}

/**
 * Get the response body type from the first successful ARM operation response.
 */
function getOperationResponseType(operation: HttpOperation): Type | undefined {
  for (const response of operation.responses) {
    const statusCodes = response.statusCodes;
    const isSuccess =
      typeof statusCodes === "number"
        ? statusCodes >= 200 && statusCodes < 300
        : statusCodes !== "*" && statusCodes.start < 300 && statusCodes.end >= 200;
    if (!isSuccess) {
      continue;
    }

    for (const content of response.responses) {
      if (content.body) {
        return content.body.type;
      }
    }
  }
  return undefined;
}

/**
 * Get the request body model from an ARM resource operation.
 */
function getOperationRequestModel(operation: HttpOperation | undefined): Model | undefined {
  const type = operation && getOperationRequestType(operation);
  return type?.kind === "Model" ? type : undefined;
}

/**
 * Get the request body type of an action, including non-model bodies such as `unknown`.
 */
function getOperationRequestType(operation: HttpOperation): Type | undefined {
  const type = operation.parameters.body?.type;
  if (!type || (type.kind === "Intrinsic" && (type.name === "void" || type.name === "never"))) {
    return undefined;
  }
  return type;
}
