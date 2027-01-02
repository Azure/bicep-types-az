// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { All, ScopeType } from "@azure/bicep-types";
import type { ResourceDescriptor } from "./definitions.js";
import type { Type } from "@typespec/compiler";
import type { HttpOperation } from "@typespec/http";
import type { ArmResourceDetails, ArmResourceKind } from "@azure-tools/typespec-azure-resource-manager";

/**
 * Get the fully qualified resource type string (e.g. "Microsoft.Storage/storageAccounts").
 */
export function getFullyQualifiedType(descriptor: ResourceDescriptor): string {
  return [descriptor.namespace, ...descriptor.typeSegments].join("/");
}

/**
 * Normalized lowercase key for a resource type, optionally scoped to a provider namespace.
 */
export function resourceTypeKey(providerNamespace: string | undefined, typeSegments: string[]): string {
  const segments = typeSegments.join("/").toLowerCase();
  return providerNamespace ? `${providerNamespace.toLowerCase()}/${segments}` : segments;
}

/** Whether any type segment is still an unresolved path parameter such as `{recordType}`. */
export function hasUnresolvedSegments(typeSegments: string[]): boolean {
  return typeSegments.some((segment) => segment.startsWith("{"));
}

export interface ParsedArmPath {
  segments: string[];
  lastProvidersIndex: number;
  providerToken: string | undefined;
  tail: string[];
}

/**
 * Split an HTTP route into non-empty segments and locate the last `providers` segment
 * (extension routes nest the target provider under the last `providers` segment).
 */
export function parseArmPath(path: string): ParsedArmPath {
  const segments = path.split("/").filter(Boolean);
  let lastProvidersIndex = -1;
  for (let i = segments.length - 1; i >= 0; i--) {
    if (segments[i].toLowerCase() === "providers") {
      lastProvidersIndex = i;
      break;
    }
  }
  const providerToken = lastProvidersIndex >= 0 ? segments[lastProvidersIndex + 1] : undefined;
  const tail = lastProvidersIndex >= 0 ? segments.slice(lastProvidersIndex + 2) : [];
  return { segments, lastProvidersIndex, providerToken, tail };
}

export function getResolvedTypeSegments(resolvedTypes: string[], collectionName: string | undefined, instancePath?: string): string[] {
  // Resource groups are not modeled as a provider API, but are deployable as Microsoft.Resources/resourceGroups.
  if (instancePath && isResourceGroupPath(instancePath)) {
    return ["resourceGroups"];
  }

  const typeSegments = [...resolvedTypes];
  if (collectionName && typeSegments.at(-1)?.toLowerCase() !== collectionName.toLowerCase()) {
    typeSegments.push(collectionName);
  }

  return typeSegments;
}

export function isResourceInstancePath(path: string): boolean {
  return path.split("/").filter(Boolean).at(-1)?.startsWith("{") === true;
}

/**
 * Whether the path is the resource group instance path (`/subscriptions/{subscriptionId}/resourceGroups/{name}`).
 */
export function isResourceGroupPath(path: string): boolean {
  return /^\/subscriptions\/\{[^/]+\}\/resourceGroups\/\{[^/]+\}$/i.test(path);
}

export function getProviderNamespaceFromPath(path: string): string | undefined {
  const { providerToken } = parseArmPath(path);
  return providerToken && !providerToken.startsWith("{") ? providerToken : undefined;
}

/**
 * Whether the route's last `/providers/` segment is followed by a caller-supplied namespace
 * (e.g. `/subscriptions/{subscriptionId}/providers/{resourceProviderNamespace}/register`).
 */
export function hasParameterizedProviderNamespace(path: string): boolean {
  return !!parseArmPath(path).providerToken?.startsWith("{");
}

/**
 * Whether the path addresses a resource instance with a fixed name
 * (e.g. ".../customers/{customerName}/policies/default").
 */
export function isConstantNameInstancePath(path: string): boolean {
  const { tail: resourcePath } = parseArmPath(path);
  return resourcePath.length > 0
    && resourcePath.length % 2 === 0
    && resourcePath.every((segment, index) => index % 2 === 1 || !segment.startsWith("{"))
    && !resourcePath[resourcePath.length - 1].startsWith("{");
}

export function getTypeSegmentsFromPath(path: string): string[] | undefined {
  const { tail } = parseArmPath(path);
  if (tail.length === 0) {
    return undefined;
  }

  const typeSegments = tail.filter((_, index) => index % 2 === 0);
  return typeSegments.length > 0 ? typeSegments : undefined;
}

export function getActionNameFromPath(path: string): string | undefined {
  const actionName = path.split("/").filter(Boolean).at(-1);
  return actionName && !actionName.startsWith("{") ? actionName : undefined;
}

export function getActionTypeSegmentsFromPath(path: string): string[] {
  const { tail } = parseArmPath(path);
  // Exclude the trailing action segment; remaining segments must form `{type}/{name}` pairs.
  if (tail.length < 3 || (tail.length - 1) % 2 !== 0) {
    return [];
  }

  return tail.slice(0, -1).filter((_, index) => index % 2 === 0);
}

/**
 * Whether a POST route is an action on the provider or on a resource instance, i.e. `/providers/{namespace}`
 * followed by `{type}/{name}` pairs and a literal action name. Actions on collections (e.g. `.../jobs/export`) are excluded.
 */
export function isProviderOrResourceActionPath(path: string): boolean {
  const { segments, providerToken, tail } = parseArmPath(path);
  if (!providerToken || providerToken.startsWith("{") || tail.length === 0) {
    return false;
  }
  if (segments.at(-1)?.startsWith("{")) {
    return false;
  }
  return (tail.length - 1) % 2 === 0;
}

/**
 * Get the type segments of child resources between a resource instance path and an action on it,
 * e.g. ["offers"] for "{instance}/offers/{offerId}/acknowledgeNotification".
 */
export function getNestedActionTypeSegments(resourceInstancePath: string, actionPath: string): string[] {
  if (!actionPath.toLowerCase().startsWith(`${resourceInstancePath.toLowerCase()}/`)) {
    return [];
  }

  const nestedSegments = actionPath.slice(resourceInstancePath.length).split("/").filter(Boolean).slice(0, -1);
  if (nestedSegments.length === 0 || nestedSegments.length % 2 !== 0
    || nestedSegments.some((segment, index) => segment.startsWith("{") !== (index % 2 === 1))) {
    return [];
  }

  return nestedSegments.filter((_, index) => index % 2 === 0);
}

/**
 * Get the scope of a resource path from its parent scope (the prefix before the last `/providers/` segment),
 * using the same rules as autorest.bicep. A parent scope that is a single parameter (e.g. `/{scope}`) is ambiguous
 * and maps to every scope.
 */
export function getScopeFromPath(path: string): ScopeType {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const providersIndex = normalizedPath.toLowerCase().lastIndexOf("/providers/");
  if (providersIndex < 0) {
    return isResourceGroupPath(normalizedPath) ? ScopeType.Subscription : ScopeType.ResourceGroup;
  }

  const parentScope = normalizedPath.substring(0, providersIndex + 1);
  if (parentScope === "/") {
    return ScopeType.Tenant;
  }
  if (/^\/providers\/Microsoft\.Management\/managementGroups\/[^/]+\/$/i.test(parentScope)) {
    return ScopeType.ManagementGroup;
  }
  if (/^\/subscriptions\/[^/]+\/resourceGroups\/[^/]+\/$/i.test(parentScope)) {
    return ScopeType.ResourceGroup;
  }
  if (/^\/subscriptions\/[^/]+\/$/i.test(parentScope)) {
    return ScopeType.Subscription;
  }
  if (/\/providers\//i.test(parentScope)) {
    return ScopeType.Extension;
  }

  return All;
}

/**
 * Get default scope based on ARM resource kind.
 */
export function getDefaultScopeFromKind(kind: ArmResourceKind | "legacy" | "legacy-extension"): ScopeType {
  return kind === "Extension" ? ScopeType.Extension : ScopeType.ResourceGroup;
}

/**
 * Expand parameterized type segments into concrete values.
 *
 * When a segment is a path parameter reference like "{recordType}", this
 * finds the corresponding enum (or union of string literals) from the
 * resource's operations and expands it into separate segment arrays.
 */
export function expandParameterizedSegments(typeSegments: string[], armResource: ArmResourceDetails): string[][] {
  const ops = armResource.operations;
  const allOps = [
    ops.lifecycle.read,
    ops.lifecycle.createOrUpdate,
    ops.lifecycle.update,
    ops.lifecycle.delete,
    ...Object.values(ops.actions),
    ...Object.values(ops.lists),
  ].filter((op): op is NonNullable<typeof op> => op !== undefined);

  return expandSegments(typeSegments, allOps.map((op) => op.httpOperation));
}

/**
 * Get the resource types addressed by an instance route, expanding parameterized type segments with the
 * route's own path parameters. Returns an empty list if a segment can't be resolved to concrete values.
 */
export function getExpandedTypeSegmentsFromPath(operation: HttpOperation): string[][] {
  const typeSegments = getTypeSegmentsFromPath(operation.path);
  if (!typeSegments) {
    return [];
  }
  if (!hasUnresolvedSegments(typeSegments)) {
    return [typeSegments];
  }
  // A trailing type parameter without a name (e.g. ".../{recordType}") lists instances instead of addressing one.
  if (parseArmPath(operation.path).tail.length % 2 !== 0) {
    return [];
  }
  return expandSegments(typeSegments, [operation]).filter((segments) => !hasUnresolvedSegments(segments));
}

function expandSegments(typeSegments: string[], operations: HttpOperation[]): string[][] {
  let expandedSegments: string[][] = [[]];

  for (const segment of typeSegments) {
    const isParameter = segment.startsWith("{") && segment.endsWith("}");
    const values = isParameter ? (resolvePathParameterEnum(segment.slice(1, -1), operations) ?? [segment]) : [segment];

    expandedSegments = expandedSegments.flatMap((prefix) => values.map((value) => [...prefix, value]));
  }

  return expandedSegments;
}

function resolvePathParameterEnum(paramName: string, operations: HttpOperation[]): string[] | undefined {
  for (const operation of operations) {
    for (const httpParam of operation.parameters.parameters) {
      if (httpParam.param.name === paramName) {
        return extractEnumValues(httpParam.param.type);
      }
    }
  }

  return undefined;
}

/**
 * Extract string values from an Enum or Union type.
 */
export function extractEnumValues(type: Type): string[] | undefined {
  if (type.kind === "Enum") {
    const values: string[] = [];
    for (const member of type.members.values()) {
      const value = typeof member.value === "string" ? member.value : member.name;
      values.push(value);
    }
    return values.length > 0 ? values : undefined;
  }

  if (type.kind === "Union") {
    const values: string[] = [];
    for (const variant of type.variants.values()) {
      if (variant.type.kind === "String") {
        values.push(variant.type.value);
      } else if (variant.type.kind === "EnumMember") {
        const value = typeof variant.type.value === "string" ? variant.type.value : variant.type.name;
        values.push(value);
      }
    }
    return values.length > 0 ? values : undefined;
  }

  return undefined;
}