// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { Namespace, Program } from "@typespec/compiler";
import { isArmProviderNamespace } from "@azure-tools/typespec-azure-resource-manager";
import { HttpOperation } from "@typespec/http";
import { ProviderDefinition, ResourceDescriptor } from "./definitions.js";
import { getOperationBodies } from "./operation-helpers.js";
import { getActionNameFromPath, getFullyQualifiedType, getScopeFromPath } from "./resource-helpers.js";

/**
 * Stores discovered ProviderDefinitions keyed by `<namespace>/<apiVersion>` and
 * provides shared version lookup and deduplicated action/operation registration.
 */
export class ProviderRegistry {
  private readonly providers = new Map<string, ProviderDefinition>();

  constructor(
    private readonly serviceNamespace: Namespace,
    private readonly overrideVersion?: string,
  ) {}

  versionFor(namespace: Namespace | undefined): string | undefined {
    return this.overrideVersion ?? getApiVersion(namespace) ?? getApiVersion(this.serviceNamespace);
  }

  getOrCreate(namespace: string, apiVersion: string): ProviderDefinition {
    const key = `${namespace.toLowerCase()}/${apiVersion}`;
    let provider = this.providers.get(key);
    if (!provider) {
      provider = { namespace, apiVersion, resourcesByType: {}, resourceActions: [], providerOperations: [] };
      this.providers.set(key, provider);
    }
    return provider;
  }

  hasAction(provider: ProviderDefinition, resourceType: string, actionName: string): boolean {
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

  addResourceAction(provider: ProviderDefinition, typeSegments: string[], httpOperation: HttpOperation): void {
    if (httpOperation.verb !== "post") return;

    const actionName = getActionNameFromPath(httpOperation.path);
    if (!actionName) return;

    const scope = getScopeFromPath(httpOperation.path);
    const descriptor: ResourceDescriptor = {
      namespace: provider.namespace,
      typeSegments,
      apiVersion: provider.apiVersion,
      readableScopes: scope,
      writableScopes: scope,
    };
    if (this.hasAction(provider, getFullyQualifiedType(descriptor), actionName)) {
      return;
    }

    provider.resourceActions.push({
      actionName,
      descriptor,
      ...getOperationBodies(httpOperation),
    });
  }

  addProviderOperation(provider: ProviderDefinition, operationName: string, resourceType: string, httpOperation: HttpOperation): void {
    if (this.hasAction(provider, resourceType, operationName)) {
      return;
    }

    provider.providerOperations.push({
      operationName,
      namespace: provider.namespace,
      resourceType,
      apiVersion: provider.apiVersion,
      ...getOperationBodies(httpOperation),
    });
  }

  values(): ProviderDefinition[] {
    return [...this.providers.values()];
  }
}

/** Get the @armProviderNamespace that is, or encloses, a namespace. */
export function getEnclosingArmProviderNamespace(program: Program, ns: Namespace): Namespace | undefined {
  for (let current: Namespace | undefined = ns; current; current = current.namespace) {
    if (isArmProviderNamespace(program, current)) {
      return current;
    }
  }
  return undefined;
}

/** Get the API version from a provider namespace's `Versions` enum. */
function getApiVersion(ns: Namespace | undefined): string | undefined {
  for (let current = ns; current; current = current.namespace) {
    const versionsEnum = current.enums.get("Versions");
    if (versionsEnum) {
      const members = [...versionsEnum.members.values()];
      if (members.length > 0) {
        const lastMember = members[members.length - 1];
        const value = lastMember.value ?? lastMember.name;
        return typeof value === "string" ? value : String(value);
      }
    }
  }
  return undefined;
}
