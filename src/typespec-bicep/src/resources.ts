// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { EmitContext, getProperty, Model, ModelProperty, Namespace, navigateTypesInNamespace, Program } from "@typespec/compiler";
import { ScopeType } from "@azure/bicep-types";
import { ArmResourceDetails, getArmProviderNamespace, getArmResource, getArmResourceOperationData, getPublicResourceKind,
  getResourceOperation, getSingletonResourceKey, getUsedLibraryNamespaces, isCustomAzureResource, isSingletonResource,
  resolveArmResourceOperations, ResolvedResource, resolveResourceOperations } from "@azure-tools/typespec-azure-resource-manager";
import { getHttpService, getRoutePath, HttpOperation } from "@typespec/http";
import { getActionDetails, getResourceOperation as getRestResourceOperation } from "@typespec/rest";
import { ProviderDefinition, ResourceDefinition } from "./definitions.js";
import { buildHttpResourceIndex, HttpResourceIndex } from "./http-resource-index.js";
import { BicepEmitterOptions, $lib } from "./lib.js";
import { filterClientScopedResolvedResource, getInstanceNameParameter, getOperationRequestModel, getOperationRequestType, getPublicLifecycleOperations,
  getResponseBodyModels, getWriteOperations, hasLifecycleOperations, isClientScopedOperation } from "./operation-helpers.js";
import { ProviderRegistry } from "./provider-registry.js";
import { discoverResourceActions, getNestedActionResources, processProviderOperation, registerResidualPostActions } from "./resource-actions.js";
import { expandParameterizedSegments, getResolvedTypeSegments, getTypeSegmentsFromPath, hasUnresolvedSegments, resourceTypeKey } from "./resource-helpers.js";
import { buildResourcePaths, getResourceScopesFromArm, isArmResourceEnvelope, resolvedRepresentsModel } from "./resource-paths.js";

export type { ProviderDefinition, ProviderOperationDefinition, ResourceActionDefinition, ResourceDefinition, ResourceDescriptor } from "./definitions.js";

interface ResolvedAliasRoute {
  provider: ProviderDefinition;
  typeSegments: string[];
  resolved: ResolvedResource;
  getModel?: Model;
  putModel?: Model;
  nameProperty?: ModelProperty;
}

/**
 * Extract all ARM provider definitions from a TypeSpec program.
 *
 * Uses the official @azure-tools/typespec-azure-resource-manager APIs
 * to discover ARM resources in a service snapshot, their operations,
 * and determine scopes from actual REST paths.
 *
 * Registration stages run in strict precedence order because later stages
 * skip resource types already claimed by earlier stages:
 *   1. Matched ARM resources (have resolved ARM routes)
 *   2. Inferred ARM resources (derived from HTTP routes or collection chains)
 *   3. Constant-name routes (types whose instances all have fixed names, one definition per name)
 *   4. Resolved alias routes (distinct sub-resources sharing another resource's operations)
 *   5. Custom (`@customAzureResource`) and ARM envelope HTTP resources
 *   6. PUT-only fallback routes whose bodies aren't ARM resource models
 *   7. Provider-level operations (e.g. `checkNameAvailability`)
 *   8. Residual POST actions not claimed by earlier stages
 */
export function getProviderDefinitions(context: EmitContext<BicepEmitterOptions>, serviceNamespace: Namespace, version?: string): ProviderDefinition[] {
  const program = context.program;
  const registry = new ProviderRegistry(serviceNamespace, version);
  const serviceProviderNamespace = getArmProviderNamespace(program, serviceNamespace);

  // Global ARM discovery caches contain the original, unversioned models.
  // Discover resources and operations from this service snapshot instead.
  // Resources may also be declared in ARM library namespaces brought in with @useLibraryNamespace
  // or referenced as template instances through the service's HTTP operations.
  const { armResources, armResourceModels, httpOperations } = collectServiceResourcesAndOperations(program, serviceNamespace, serviceProviderNamespace);
  const resolvedResources = resolveAllArmResources(program, armResources);
  const httpIndex = buildHttpResourceIndex(program, httpOperations);
  const resolvedAliasRoutes: ResolvedAliasRoute[] = [];

  // Stages 1 & 2: Matched ARM resources first, then inferred ARM resources.
  const hasResolvedMatches = (resource: ArmResourceDetails) =>
    resolvedResources.some((r) => (r.type === resource.typespecType || r.resourceName === resource.name) && resolvedRepresentsModel(r, resource));
  const orderedArmResources = [
    ...armResources.filter(hasResolvedMatches),
    ...armResources.filter((resource) => !hasResolvedMatches(resource)),
  ];

  for (const armResource of orderedArmResources) {
    processArmResource(program, registry, armResource, resolvedResources, httpIndex, resolvedAliasRoutes);
  }

  // Stage 3: Resource types addressed only by fixed instance names.
  if (serviceProviderNamespace) {
    registerConstantNameRoutes(registry, httpIndex);
  }

  // Stage 4: Resolved alias routes queued while processing ARM resources.
  for (const alias of resolvedAliasRoutes) {
    processResolvedAliasRoute(registry, alias, httpIndex);
  }

  // Stage 5: Legacy @customAzureResource models and GET-only ARM resource envelopes.
  registerCustomAndEnvelopeResources(program, registry, armResourceModels, httpIndex, serviceProviderNamespace);

  // Stage 6: PUT-only fallback routes whose bodies aren't ARM resource models.
  if (serviceProviderNamespace) {
    registerHttpPutFallbackRoutes(registry, httpIndex);
  }

  // Stage 7: Top-level provider operations (data-plane services have no ARM provider namespace).
  if (serviceProviderNamespace) {
    for (const operation of httpOperations) {
      if (isProviderOperationCandidate(program, operation)) {
        processProviderOperation(program, registry, operation, serviceProviderNamespace);
      }
    }
  }

  // Stage 8: Remaining ARM POST actions not already associated with a resource or provider operation.
  if (serviceProviderNamespace) {
    registerResidualPostActions(registry, httpOperations);
  }

  return registry.values();
}

function collectServiceResourcesAndOperations(
  program: Program,
  serviceNamespace: Namespace,
  serviceProviderNamespace: string | undefined,
): { armResources: ArmResourceDetails[]; armResourceModels: Set<Model>; httpOperations: HttpOperation[] } {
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

  return { armResources, armResourceModels, httpOperations };
}

function resolveAllArmResources(program: Program, armResources: ArmResourceDetails[]): ResolvedResource[] {
  return armResources.flatMap((resource) =>
    resolveArmResourceOperations(program, resource.typespecType).flatMap((resolved) => {
      const filtered = filterClientScopedResolvedResource(resolved);
      return filtered
        ? [{
            ...filtered,
            type: resource.typespecType,
            kind: getPublicResourceKind(resource.typespecType) ?? "Other",
            providerNamespace: resource.armProviderNamespace,
          }]
        : [];
    }),
  );
}

function isProviderOperationCandidate(program: Program, operation: HttpOperation): boolean {
  return !getArmResourceOperationData(program, operation.operation) && (
    !!getResourceOperation(program, operation.operation)
    || !!operation.operation.interface
    || !!getActionDetails(program, operation.operation)
    || !!getRoutePath(program, operation.operation)
    || /\/providers\//i.test(operation.path)
  );
}

/** Discover a single ARM resource's type(s) and record them on its provider. */
function processArmResource(
  program: Program,
  registry: ProviderRegistry,
  armResource: ArmResourceDetails,
  resolvedResources: ResolvedResource[],
  httpIndex: HttpResourceIndex,
  resolvedAliasRoutes: ResolvedAliasRoute[],
): void {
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
  const apiVersion = registry.versionFor(model.namespace);
  if (!apiVersion) {
    $lib.reportDiagnostic(program, {
      code: "missing-api-version",
      target: model,
      format: { resource: armResource.name },
    });
    return;
  }

  const provider = registry.getOrCreate(namespace, apiVersion);

  // A single resource model can be exposed at multiple paths. Preserve every
  // resolved instance instead of selecting only the first one. Exclude
  // instances that merely share a route with the resource but whose actual
  // lifecycle operation returns a different model (e.g. a "backups" or
  // "commands" sub-path read that returns an unrelated response type).
  const resolvedCandidates = resolvedResources.filter((r) => r.type === model || r.resourceName === armResource.name);
  const resolvedMatches = resolvedCandidates.filter((r) => resolvedRepresentsModel(r, armResource));
  for (const resolved of resolvedCandidates) {
    if (!resolvedMatches.includes(resolved)) {
      queueResolvedAliasRoute(provider, model, resolved, resolvedAliasRoutes);
    }
  }

  const scopes = getResourceScopesFromArm(program, armResource, lifecycle, resolvedMatches, httpIndex.byKey);
  const routeMatches = httpIndex.customResourceRoutes.get(model) ?? [];
  if (scopes.readableScopes === ScopeType.None && scopes.writableScopes === ScopeType.None && routeMatches.length === 0) {
    // Singletons without resolved lifecycle operations are registered from their constant-name routes instead.
    if (!httpIndex.constantNameRoutes.some((route) => route.getModel === model)) {
      $lib.reportDiagnostic(program, {
        code: "no-resource-scopes",
        target: model,
        format: { resource: armResource.name },
      });
    }
    // The resource itself has no deployable scopes here, but its actions are still callable functions.
    for (const resolved of resolvedMatches) {
      const typeSegments = getResolvedTypeSegments(resolved.resourceType.types, armResource.collectionName, resolved.resourceInstancePath);
      for (const segments of expandParameterizedSegments(typeSegments, armResource)) {
        if (!hasUnresolvedSegments(segments)) {
          discoverResourceActions(registry, resolved, provider, segments);
        }
      }
    }
    return;
  }

  const singletonKey = isSingletonResource(program, model) ? getSingletonResourceKey(program, model) : undefined;
  const resourcePaths = buildResourcePaths(program, resolvedMatches, routeMatches, armResource, lifecycle, scopes, httpIndex.byKey);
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

    for (const segments of expandParameterizedSegments(resourcePath.typeSegments, armResource)) {
      if (hasUnresolvedSegments(segments)) {
        continue;
      }

      const fullyQualifiedType = resourceTypeKey(namespace, segments);
      if (seenResourcePaths.has(fullyQualifiedType)) {
        // Another resolved route for the same type (e.g. a subscription-level
        // list) may carry the actions, so collect them before skipping.
        if (resourcePath.resolved) {
          discoverResourceActions(registry, resourcePath.resolved, provider, segments);
        }
        continue;
      }
      seenResourcePaths.add(fullyQualifiedType);

      // Resources without resolved ARM routes are inferred from HTTP routes or
      // collection names, so they must not collide with a resolved definition
      // (e.g. a read-only response projection of another resource). Singletons
      // with distinct fixed names share a type without colliding.
      if (resolvedMatches.length === 0 && provider.resourcesByType[fullyQualifiedType]?.some((existing) =>
        !singletonKey || !existing.descriptor.constantName || existing.descriptor.constantName === singletonKey)) {
        continue;
      }

      // A model-wide PUT can target a child (e.g. vaults/certificates), not the parent.
      const createOperation = getWriteOperations(resourcePath.resolved?.operations.lifecycle.createOrUpdate)[0]
        ?? (resourcePath.ownLifecycleOnly ? undefined : getWriteOperations(lifecycle.createOrUpdate).find(operation => {
          const target = getTypeSegmentsFromPath(operation.httpOperation.path);
          return !target || target.length <= segments.length;
        }));
      // A singleton's fixed name doesn't apply to routes that take a caller-supplied name, such as a child type
      // returning the same model.
      const nameParameter = singletonKey ? httpIndex.byKey.get(fullyQualifiedType)?.nameParameter : undefined;
      const constantNameRoute = singletonKey
        ? httpIndex.constantNameRoutes.find((route) => resourceTypeKey(route.namespace, route.typeSegments) === fullyQualifiedType
          && route.constantName.toLowerCase() === singletonKey.toLowerCase())
        : undefined;
      const definition: ResourceDefinition = {
        descriptor: {
          namespace,
          typeSegments: segments,
          apiVersion,
          readableScopes: resourcePath.readableScopes,
          writableScopes: resourcePath.writableScopes,
          constantName: nameParameter ? undefined : singletonKey,
        },
        putModel: getOperationRequestModel(createOperation?.httpOperation)
          // Other fixed names of the same type have their own bodies.
          ?? (constantNameRoute ?? httpIndex.byKey.get(fullyQualifiedType))?.putModel
          // A bodyless PUT (e.g. one that triggers a backup) doesn't accept any resource properties.
          ?? (resourcePath.writableScopes !== ScopeType.None && !(createOperation && !getOperationRequestType(createOperation.httpOperation)) ? model : undefined),
        getModel: getReadResponseModel(program, model, resourcePath.resolved?.operations.lifecycle.read?.[0] ?? lifecycle.read),
        nameProperty: resourcePath.nameProperty ?? nameParameter ?? getProperty(model, "name"),
        hasPathLifecycle: resourcePath.resolved ? hasLifecycleOperations(resourcePath.resolved) : undefined,
      };
      (provider.resourcesByType[fullyQualifiedType] ??= []).push(definition);

      if (resourcePath.resolved) {
        discoverResourceActions(registry, resourcePath.resolved, provider, segments);
        for (const nested of getNestedActionResources(resolvedResources, resourcePath.resolved, model, armResource)) {
          discoverResourceActions(registry, nested, provider, segments, resourcePath.resolved.resourceInstancePath);
        }
      }
    }
  }
}

/**
 * The model a resource's GET returns. Some specs return a separate read projection (e.g. one omitting
 * stored credentials), so properties missing from it are write-only, as AutoRest infers from Swagger.
 */
function getReadResponseModel(program: Program, model: Model, readOperation: { httpOperation: HttpOperation } | undefined): Model {
  if (!readOperation) {
    return model;
  }
  for (const responseModel of getResponseBodyModels(readOperation.httpOperation)) {
    if (responseModel === model) {
      return model;
    }
    if (isArmResourceEnvelope(responseModel) || getArmResource(program, responseModel)) {
      return responseModel;
    }
  }
  return model;
}

/**
 * Queue a resolved route that shares a resource's operations but is a
 * distinct resource type (e.g. a PUT-only sub-resource with its own request
 * and response models).
 */
function queueResolvedAliasRoute(
  provider: ProviderDefinition,
  model: Model,
  resolved: ResolvedResource,
  resolvedAliasRoutes: ResolvedAliasRoute[],
): void {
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
  if (!typeSegments || hasUnresolvedSegments(typeSegments)) {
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

function processResolvedAliasRoute(registry: ProviderRegistry, alias: ResolvedAliasRoute, httpIndex: HttpResourceIndex): void {
  const { provider, typeSegments } = alias;
  const fullyQualifiedType = resourceTypeKey(provider.namespace, typeSegments);
  if (provider.resourcesByType[fullyQualifiedType]?.length) {
    return;
  }

  const httpEntry = httpIndex.byKey.get(fullyQualifiedType);
  if (!httpEntry || (httpEntry.readableScopes === ScopeType.None && httpEntry.writableScopes === ScopeType.None)) {
    return;
  }

  provider.resourcesByType[fullyQualifiedType] = [{
    descriptor: {
      namespace: provider.namespace,
      typeSegments,
      apiVersion: provider.apiVersion,
      readableScopes: httpEntry.readableScopes,
      writableScopes: httpEntry.writableScopes,
    },
    putModel: httpEntry.writableScopes !== ScopeType.None ? alias.putModel : undefined,
    getModel: alias.getModel,
    nameProperty: alias.nameProperty,
  }];
  discoverResourceActions(registry, alias.resolved, provider, typeSegments);
}

/**
 * Legacy `@customAzureResource` models and GET-only routes returning ARM resource
 * envelopes (e.g. a model extending `Foundations.ProxyResource` read via `LegacyOperations`)
 * are not reported as ARM resources, so derive them from their HTTP instance routes.
 */
function registerCustomAndEnvelopeResources(
  program: Program,
  registry: ProviderRegistry,
  armResourceModels: Set<Model>,
  httpIndex: HttpResourceIndex,
  serviceProviderNamespace: string | undefined,
): void {
  for (const [model, routes] of httpIndex.customResourceRoutes) {
    if (armResourceModels.has(model)) {
      continue;
    }
    const isCustom = isCustomAzureResource(program, model);
    const isEnvelope = !isCustom && isArmResourceEnvelope(model);
    if (!isCustom && !isEnvelope) {
      continue;
    }

    const apiVersion = registry.versionFor(model.namespace);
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

      const provider = registry.getOrCreate(routeNamespace, apiVersion);
      const fullyQualifiedType = resourceTypeKey(routeNamespace, route.typeSegments);
      if (provider.resourcesByType[fullyQualifiedType]) {
        continue;
      }

      const httpEntry = httpIndex.byKey.get(fullyQualifiedType);
      const scopes = httpEntry ?? route;
      provider.resourcesByType[fullyQualifiedType] = [{
        descriptor: {
          namespace: routeNamespace,
          typeSegments: route.typeSegments,
          apiVersion,
          readableScopes: scopes.readableScopes,
          writableScopes: scopes.writableScopes,
        },
        putModel: scopes.writableScopes !== ScopeType.None ? (httpEntry?.putModel ?? model) : undefined,
        getModel: model,
        nameProperty: getProperty(model, "name"),
      }];
    }
  }
}

/**
 * Add a definition for every fixed instance name (e.g. "sites/{name}/config/appsettings"), so types that mix
 * singletons and PUT actions on their parent keep one body per name. Types that also accept a caller-supplied name are
 * already described by their parameterized definition.
 */
function registerConstantNameRoutes(registry: ProviderRegistry, httpIndex: HttpResourceIndex): void {
  for (const route of httpIndex.constantNameRoutes) {
    const { namespace, typeSegments, constantName, readableScopes, writableScopes, putModel, getModel } = route;
    const apiVersion = registry.versionFor(route.operation.operation.namespace);
    const fullyQualifiedType = resourceTypeKey(namespace, typeSegments);
    if (!apiVersion || httpIndex.httpPutRoutes.some((put) => resourceTypeKey(put.namespace, put.typeSegments) === fullyQualifiedType)) {
      continue;
    }

    const provider = registry.getOrCreate(namespace, apiVersion);
    const definitions = (provider.resourcesByType[fullyQualifiedType] ??= []);
    if (definitions.some(({ descriptor }) => !descriptor.constantName || descriptor.constantName.toLowerCase() === constantName.toLowerCase())) {
      continue;
    }

    definitions.push({
      descriptor: { namespace, typeSegments, apiVersion, readableScopes, writableScopes, constantName },
      putModel,
      getModel,
    });
  }
}

/**
 * PUT instance routes whose bodies aren't ARM resource models (e.g. Key Vault's
 * "vaults/{vaultName}/accessPolicies/{operationKind}") are still deployable.
 */
function registerHttpPutFallbackRoutes(registry: ProviderRegistry, httpIndex: HttpResourceIndex): void {
  for (const route of httpIndex.httpPutRoutes) {
    const apiVersion = registry.versionFor(route.operation.operation.namespace);
    if (!apiVersion) continue;

    const provider = registry.getOrCreate(route.namespace, apiVersion);
    const fullyQualifiedType = resourceTypeKey(route.namespace, route.typeSegments);
    if (provider.resourcesByType[fullyQualifiedType]) continue;

    const httpEntry = httpIndex.byKey.get(fullyQualifiedType);
    provider.resourcesByType[fullyQualifiedType] = [{
      descriptor: {
        namespace: route.namespace,
        typeSegments: route.typeSegments,
        apiVersion,
        readableScopes: httpEntry?.readableScopes ?? ScopeType.None,
        writableScopes: httpEntry?.writableScopes ?? route.writableScopes,
      },
      putModel: route.requestModel,
      getModel: httpEntry?.getModel ?? route.requestModel,
      nameProperty: route.nameProperty,
    }];
  }
}
