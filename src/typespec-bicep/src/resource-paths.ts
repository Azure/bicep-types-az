// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { getNamespaceFullName, Model, Program } from "@typespec/compiler";
import { ScopeType } from "@azure/bicep-types";
import { ArmResourceDetails, ArmResourceOperation, getArmResource, isSingletonResource, ResolvedResource } from "@azure-tools/typespec-azure-resource-manager";
import { getParentResource } from "@typespec/rest";
import { HttpResourceEntry, ResourceRoute, ResourceScopes } from "./http-resource-index.js";
import { getArmOperationPath, getArmOperationScope, getInstanceNameParameter, getResponseBodyModels, getWriteOperations,
  isClientScopedOperation, PublicLifecycleOperations } from "./operation-helpers.js";
import { getDefaultScopeFromKind, getResolvedTypeSegments, getScopeFromPath, getTypeSegmentsFromPath, hasUnresolvedSegments,
  isResourceInstancePath, parseArmPath, resourceTypeKey } from "./resource-helpers.js";

const armEnvelopeModelNames = new Set(["Resource", "ProxyResource", "TrackedResource", "ExtensionResource", "AzureEntityResource"]);

/** Whether a model derives from one of the ARM resource envelope base models. */
export function isArmResourceEnvelope(model: Model): boolean {
  for (let current = model.baseModel; current; current = current.baseModel) {
    if (armEnvelopeModelNames.has(current.name) && current.namespace && getNamespaceFullName(current.namespace).startsWith("Azure.ResourceManager")) {
      return true;
    }
  }
  return false;
}

/** Whether a resolved resource's path ends in the resource model's own collection segment. */
export function isCollectionPath(resolved: ResolvedResource, armResource: ArmResourceDetails): boolean {
  const collectionName = armResource.collectionName;
  return collectionName !== undefined && resolved.resourceType.types.at(-1)?.toLowerCase() === collectionName.toLowerCase();
}

/** Whether a resolved resource is a constant-name child resource resolved to its parent's instance path. */
export function isConstantNameChild(resolved: ResolvedResource, armResource: ArmResourceDetails): boolean {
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
export function resolvedRepresentsModel(resolved: ResolvedResource, armResource: ArmResourceDetails): boolean {
  return isCollectionPath(resolved, armResource)
    || isConstantNameChild(resolved, armResource)
    || isAlternateCollectionPath(resolved, armResource);
}

/** Scopes derived from the resolved ARM operations (and optionally matching custom HTTP routes). */
export function getResolvedScopes(
  resolvedMatches: ResolvedResource[],
  httpResourcesByKey: Map<string, HttpResourceEntry>,
  includeHttpScopes = true,
  armResource?: ArmResourceDetails,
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

    // Constant-name children resolve to their parent's type, whose HTTP scopes don't apply to the child.
    if (includeHttpScopes && !(armResource && isConstantNameChild(resolved, armResource))) {
      const httpEntry = httpResourcesByKey.get(resourceTypeKey(resolved.providerNamespace, resolved.resourceType.types));
      if (httpEntry) {
        readableScopes |= httpEntry.readableScopes;
        writableScopes |= httpEntry.writableScopes;
      }
    }
  }

  return { readableScopes, writableScopes };
}

/**
 * Determine readable and writable scopes for a resource by examining its
 * resolved operations and their HTTP paths.
 */
export function getResourceScopesFromArm(
  program: Program,
  armResource: ArmResourceDetails,
  lifecycle: PublicLifecycleOperations,
  resolvedMatches: ResolvedResource[],
  httpResourcesByKey: Map<string, HttpResourceEntry>,
): ResourceScopes {
  const hasWrite = getWriteOperations(lifecycle.createOrUpdate).length > 0;
  const hasRead = !!lifecycle.read;

  // Prefer the scope of a lifecycle operation's path over the resource kind default.
  const firstLifecycleOperation = lifecycle.read ?? getWriteOperations(lifecycle.createOrUpdate)[0] ?? lifecycle.update;
  const lifecycleScope = firstLifecycleOperation
    ? getArmOperationScope(program, firstLifecycleOperation)
    : getDefaultScopeFromKind(armResource.kind);

  if (resolvedMatches.length > 0) {
    let { readableScopes, writableScopes } = getResolvedScopes(resolvedMatches, httpResourcesByKey, true, armResource);

    // Resolved metadata supplies path-specific scopes, while lifecycle presence
    // remains authoritative in the ARM resource metadata.
    if (hasRead && readableScopes === ScopeType.None) {
      readableScopes |= lifecycleScope;
    }
    if (hasWrite && writableScopes === ScopeType.None) {
      writableScopes |= lifecycleScope;
    }

    return { readableScopes, writableScopes };
  }

  return {
    readableScopes: hasRead ? lifecycleScope : ScopeType.None,
    writableScopes: hasWrite ? lifecycleScope : ScopeType.None,
  };
}

/**
 * ARM resolution omits parents with a fixed name (e.g. "hostruntime/runtime" in ".../hostruntime/runtime/workflows/{name}")
 * from the instance path and resource type, so take the type from the lifecycle route that only differs by such parents.
 */
function getInstancePathTypeSegments(resolved: ResolvedResource): string[] | undefined {
  const { read, createOrUpdate } = resolved.operations.lifecycle;
  const instanceTail = parseArmPath(resolved.resourceInstancePath).tail.join("/").toLowerCase();
  for (const { path } of [...(read ?? []), ...getWriteOperations(createOrUpdate)]) {
    const typeSegments = isResourceInstancePath(path) ? getTypeSegmentsFromPath(path) : undefined;
    if (!typeSegments || typeSegments.length <= resolved.resourceType.types.length || hasUnresolvedSegments(typeSegments)) {
      continue;
    }

    const { tail } = parseArmPath(path);
    const isNamed = (index: number) => tail[index - (index % 2) + 1]?.startsWith("{");
    if (tail.filter((_, index) => isNamed(index)).join("/").toLowerCase() === instanceTail) {
      return typeSegments;
    }
  }
  return undefined;
}

/**
 * Build the list of resource paths with fallback priority:
 * 1. If resolved matches exist from ARM library, use those
 * 2. Else if custom HTTP routes exist, use those
 * 3. Else derive from singleton route or parent/collection chain
 */
export function buildResourcePaths(
  program: Program,
  resolvedMatches: ResolvedResource[],
  routeMatches: ResourceRoute[],
  armResource: ArmResourceDetails,
  lifecycle: PublicLifecycleOperations,
  scopes: ResourceScopes,
  httpResourcesByKey: Map<string, HttpResourceEntry>,
): ResourceRoute[] {
  const { readableScopes, writableScopes } = scopes;

  if (resolvedMatches.length > 0) {
    const getSegments = (resolved: ResolvedResource) => getInstancePathTypeSegments(resolved) ?? (
      !isCollectionPath(resolved, armResource) && !isConstantNameChild(resolved, armResource)
        ? [...resolved.resourceType.types]
        : getResolvedTypeSegments(resolved.resourceType.types, armResource.collectionName, resolved.resourceInstancePath));
    const typeKey = (resolved: ResolvedResource) => getSegments(resolved).join("/").toLowerCase();
    const multipleTypes = new Set(resolvedMatches.map(typeKey)).size > 1;

    return resolvedMatches.map((resolved) => {
      const isAlternate = !isCollectionPath(resolved, armResource) && !isConstantNameChild(resolved, armResource);
      const typeSegments = getSegments(resolved);
      if (isAlternate) {
        const ownScopes = getResolvedScopes([resolved], httpResourcesByKey, false);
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
        ? getResolvedScopes(resolvedMatches.filter((match) => typeKey(match) === typeKey(resolved)), httpResourcesByKey, true, armResource)
        : undefined;
      const hasOwnScopes = ownScopes && (ownScopes.readableScopes !== ScopeType.None || ownScopes.writableScopes !== ScopeType.None);
      // A model exposed at several resource types may constrain each path's name differently
      // (e.g. gallery images vs. project images), so prefer the path's own name parameter.
      const instanceOp = multipleTypes ? getInstanceOperation(resolved) : undefined;
      return {
        typeSegments,
        readableScopes: hasOwnScopes ? ownScopes.readableScopes : readableScopes,
        writableScopes: hasOwnScopes ? ownScopes.writableScopes : writableScopes,
        resolved,
        nameProperty: instanceOp ? getInstanceNameParameter(instanceOp.httpOperation) : undefined,
      };
    });
  }

  if (routeMatches.length > 0) {
    return routeMatches.map((route) => {
      const httpEntry = httpResourcesByKey.get(resourceTypeKey(route.providerNamespace ?? armResource.armProviderNamespace, route.typeSegments));
      return {
        ...route,
        readableScopes: route.readableScopes | readableScopes,
        writableScopes: route.writableScopes | writableScopes | (httpEntry?.writableScopes ?? ScopeType.None),
      };
    });
  }

  return [
    {
      typeSegments: getSingletonRouteTypeSegments(program, armResource, lifecycle)
        ?? getCollectionTypeSegments(program, armResource.typespecType, armResource.collectionName),
      readableScopes,
      writableScopes,
    },
  ];
}

/** The read (or PUT) operation addressing a resolved resource's own instance path. */
function getInstanceOperation(resolved: ResolvedResource) {
  const { read, createOrUpdate } = resolved.operations.lifecycle;
  const instancePath = resolved.resourceInstancePath.toLowerCase();
  return [...(read ?? []), ...getWriteOperations(createOrUpdate)].find((operation) => operation.path.toLowerCase() === instancePath);
}

/**
 * ARM resolution maps singletons to their parent's path, so derive their type
 * from the singleton's own lifecycle route (e.g. ".../locations/{location}/placementScores/spot"),
 * which also covers parents that are not ARM resources themselves.
 */
function getSingletonRouteTypeSegments(
  program: Program,
  armResource: ArmResourceDetails,
  lifecycle: PublicLifecycleOperations,
): string[] | undefined {
  if (!isSingletonResource(program, armResource.typespecType)) {
    return undefined;
  }

  const operation = lifecycle.read ?? lifecycle.createOrUpdate;
  const path = operation && getArmOperationPath(program, operation);
  const typeSegments = path ? getTypeSegmentsFromPath(path) : undefined;
  const collectionName = armResource.collectionName?.toLowerCase();
  return typeSegments && typeSegments.at(-1)?.toLowerCase() === collectionName && !hasUnresolvedSegments(typeSegments)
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
