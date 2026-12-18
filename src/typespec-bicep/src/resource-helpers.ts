// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { All, ScopeType } from "@azure/bicep-types";
import type { ResourceDescriptor } from "./resources.js";
import type { Enum, Type } from "@typespec/compiler";
import type { ArmResourceDetails, ArmResourceKind } from "@azure-tools/typespec-azure-resource-manager";

/**
 * Get the fully qualified resource type string (e.g. "Microsoft.Storage/storageAccounts").
 */
export function getFullyQualifiedType(descriptor: ResourceDescriptor): string {
  return [descriptor.namespace, ...descriptor.typeSegments].join("/");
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

// Extension routes (e.g. ".../billingAccounts/{name}/providers/Microsoft.Foo/bars/{bar}")
// nest the resource provider under the last "providers" segment.
function getLastProvidersIndex(segments: string[]): number {
  for (let i = segments.length - 1; i >= 0; i--) {
    if (segments[i].toLowerCase() === "providers") {
      return i;
    }
  }
  return -1;
}

export function getProviderNamespaceFromPath(path: string): string | undefined {
  const segments = path.split("/").filter(Boolean);
  const providerIndex = getLastProvidersIndex(segments);
  const namespace = providerIndex >= 0 ? segments[providerIndex + 1] : undefined;
  return namespace && !namespace.startsWith("{") ? namespace : undefined;
}

/**
 * Whether the route's last `/providers/` segment is followed by a caller-supplied namespace
 * (e.g. `/subscriptions/{subscriptionId}/providers/{resourceProviderNamespace}/register`).
 */
export function hasParameterizedProviderNamespace(path: string): boolean {
  const segments = path.split("/").filter(Boolean);
  const providerIndex = getLastProvidersIndex(segments);
  return providerIndex >= 0 && !!segments[providerIndex + 1]?.startsWith("{");
}

export function getTypeSegmentsFromPath(path: string): string[] | undefined {
  const segments = path.split("/").filter(Boolean);
  const providerIndex = getLastProvidersIndex(segments);
  if (providerIndex < 0 || providerIndex + 2 >= segments.length) {
    return undefined;
  }

  const resourcePath = segments.slice(providerIndex + 2);
  const typeSegments = resourcePath.filter((_, index) => index % 2 === 0);
  return typeSegments.length > 0 ? typeSegments : undefined;
}

export function getActionNameFromPath(path: string): string | undefined {
  const actionName = path.split("/").filter(Boolean).at(-1);
  return actionName && !actionName.startsWith("{") ? actionName : undefined;
}

export function getActionTypeSegmentsFromPath(path: string): string[] {
  const segments = path.split("/").filter(Boolean);
  const providerIndex = getLastProvidersIndex(segments);
  if (providerIndex < 0 || providerIndex + 3 >= segments.length) {
    return [];
  }

  // Exclude the provider namespace (providerIndex + 1) and the trailing action segment.
  const parentPath = segments.slice(providerIndex + 2, -1);
  if (parentPath.length === 0 || parentPath.length % 2 !== 0) {
    return [];
  }

  return parentPath.filter((_, index) => index % 2 === 0);
}

/**
 * Whether a POST route is an action on the provider or on a resource instance, i.e. `/providers/{namespace}`
 * followed by `{type}/{name}` pairs and a literal action name. Actions on collections (e.g. `.../jobs/export`) are excluded.
 */
export function isProviderOrResourceActionPath(path: string): boolean {
  const segments = path.split("/").filter(Boolean);
  const providerIndex = getLastProvidersIndex(segments);
  if (providerIndex < 0 || providerIndex + 2 >= segments.length || hasParameterizedProviderNamespace(path)) {
    return false;
  }
  if (segments.at(-1)?.startsWith("{")) {
    return false;
  }
  return segments.slice(providerIndex + 2, -1).length % 2 === 0;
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
  let expandedSegments: string[][] = [[]];

  for (const segment of typeSegments) {
    const isParameter = segment.startsWith("{") && segment.endsWith("}");
    const values = isParameter ? (resolvePathParameterEnum(segment.slice(1, -1), armResource) ?? [segment]) : [segment];

    expandedSegments = expandedSegments.flatMap((prefix) => values.map((value) => [...prefix, value]));
  }

  return expandedSegments;
}

function resolvePathParameterEnum(paramName: string, armResource: ArmResourceDetails): string[] | undefined {
  const ops = armResource.operations;
  const allOps: { httpOperation: { parameters: { parameters: { param: { name: string; type: Type } }[] } } }[] = [];

  if (ops.lifecycle.read) allOps.push(ops.lifecycle.read);
  if (ops.lifecycle.createOrUpdate) allOps.push(ops.lifecycle.createOrUpdate);
  if (ops.lifecycle.update) allOps.push(ops.lifecycle.update);
  if (ops.lifecycle.delete) allOps.push(ops.lifecycle.delete);
  for (const action of Object.values(ops.actions)) {
    allOps.push(action);
  }
  for (const list of Object.values(ops.lists)) {
    allOps.push(list);
  }

  for (const op of allOps) {
    for (const httpParam of op.httpOperation.parameters.parameters) {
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
    const enumType = type as Enum;
    const values: string[] = [];
    for (const member of enumType.members.values()) {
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