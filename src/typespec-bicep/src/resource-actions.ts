// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { getNamespaceFullName, Model, Program } from "@typespec/compiler";
import { ArmResourceDetails, getArmProviderNamespace, ResolvedResource } from "@azure-tools/typespec-azure-resource-manager";
import { HttpOperation } from "@typespec/http";
import { getActionDetails } from "@typespec/rest";
import { ProviderDefinition } from "./definitions.js";
import { getEnclosingArmProviderNamespace, ProviderRegistry } from "./provider-registry.js";
import { getActionNameFromPath, getActionTypeSegmentsFromPath, getNestedActionTypeSegments, getProviderNamespaceFromPath,
  hasUnresolvedSegments, isProviderOrResourceActionPath } from "./resource-helpers.js";

const PLACEHOLDER_PROVIDER_NAMESPACE = "microsoft.thiswillbereplaced";

/**
 * Find resolved entries that only hold actions declared on `parent`'s model but routed
 * beneath a nested child path (e.g. "{parent}/offers/{offerId}/acknowledgeNotification").
 */
export function getNestedActionResources(
  resolvedResources: ResolvedResource[],
  parent: ResolvedResource,
  model: Model,
  armResource: ArmResourceDetails,
): ResolvedResource[] {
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
export function discoverResourceActions(
  registry: ProviderRegistry,
  resolved: ResolvedResource,
  provider: ProviderDefinition,
  typeSegments: string[],
  baseInstancePath = resolved.resourceInstancePath,
): void {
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

    registry.addResourceAction(provider, [...typeSegments, ...nestedTypeSegments], action.httpOperation);
  }
}

/** Record a top-level provider operation (e.g. checkNameAvailability) on its provider. */
export function processProviderOperation(
  program: Program,
  registry: ProviderRegistry,
  httpOperation: HttpOperation,
  serviceProviderNamespace: string | undefined,
): void {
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
  if (operationNamespace.toLowerCase() === PLACEHOLDER_PROVIDER_NAMESPACE) {
    return;
  }

  const apiVersion = registry.versionFor(operationNs);
  if (!apiVersion) {
    return;
  }

  const action = getActionDetails(program, operation);
  const operationName = getActionNameFromPath(operationPath)
    ?? (action?.kind === "specified" ? action.name : undefined)
    ?? operation.name;
  const typeSegments = getActionTypeSegmentsFromPath(operationPath);
  if (hasUnresolvedSegments(typeSegments)) {
    return;
  }

  const resourceType = [operationNamespace, ...typeSegments].join("/");
  const provider = registry.getOrCreate(operationNamespace, apiVersion);
  registry.addProviderOperation(provider, operationName, resourceType, httpOperation);
}

/**
 * The ARM library doesn't associate every POST action with a resource or provider operation
 * (e.g. singletons resolved to their parent's path, resources without lifecycle scopes,
 * actions on non-resource routes, or POST operations modeled as reads). Emit each remaining
 * ARM POST action on the resource type of its own route, matching AutoRest.
 */
export function registerResidualPostActions(registry: ProviderRegistry, httpOperations: HttpOperation[]): void {
  for (const httpOperation of httpOperations) {
    if (httpOperation.verb !== "post" || !isProviderOrResourceActionPath(httpOperation.path)) {
      continue;
    }

    const actionName = getActionNameFromPath(httpOperation.path);
    const namespace = getProviderNamespaceFromPath(httpOperation.path);
    const operationNs = httpOperation.operation.namespace ?? httpOperation.operation.interface?.namespace;
    const apiVersion = registry.versionFor(operationNs);
    const typeSegments = getActionTypeSegmentsFromPath(httpOperation.path);
    if (!actionName || !namespace || !apiVersion || hasUnresolvedSegments(typeSegments)) {
      continue;
    }
    if (namespace.toLowerCase() === PLACEHOLDER_PROVIDER_NAMESPACE) {
      continue;
    }

    const provider = registry.getOrCreate(namespace, apiVersion);
    const resourceType = [namespace, ...typeSegments].join("/");
    if (registry.hasAction(provider, resourceType, actionName)) {
      continue;
    }

    if (typeSegments.length > 0) {
      registry.addResourceAction(provider, typeSegments, httpOperation);
    } else {
      registry.addProviderOperation(provider, actionName, resourceType, httpOperation);
    }
  }
}
