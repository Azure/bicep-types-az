// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { Model, ModelProperty, Program } from "@typespec/compiler";
import { ScopeType } from "@azure/bicep-types";
import { getArmResource, getArmResourceOperationData, isCustomAzureResource, ResolvedResource } from "@azure-tools/typespec-azure-resource-manager";
import { HttpOperation } from "@typespec/http";
import { getInstanceNameParameter, getOperationRequestModel, getResponseBodyModels } from "./operation-helpers.js";
import { getProviderNamespaceFromPath, getScopeFromPath, getTypeSegmentsFromPath, hasUnresolvedSegments, isConstantNameInstancePath,
  isResourceInstancePath, resourceTypeKey } from "./resource-helpers.js";

export interface ResourceScopes {
  readableScopes: ScopeType;
  writableScopes: ScopeType;
}

export interface HttpResourceEntry extends ResourceScopes {
  putModel?: Model;
  getModel?: Model;
}

export interface ResourceRoute extends ResourceScopes {
  typeSegments: string[];
  resolved?: ResolvedResource;
  providerNamespace?: string;
  armOperation?: boolean;
  /** Only use the resolved entry's own lifecycle operations (not the model's). */
  ownLifecycleOnly?: boolean;
  /** Overrides the model's name property (e.g. the instance path parameter). */
  nameProperty?: ModelProperty;
}

export interface HttpPutRoute {
  namespace: string;
  typeSegments: string[];
  writableScopes: ScopeType;
  requestModel: Model;
  nameProperty?: ModelProperty;
  operation: HttpOperation;
}

export interface HttpResourceIndex {
  customResourceRoutes: Map<Model, ResourceRoute[]>;
  byKey: Map<string, HttpResourceEntry>;
  httpPutRoutes: HttpPutRoute[];
}

/**
 * Finds resource instance GET/PUT routes that are implemented as HTTP operations.
 */
export function buildHttpResourceIndex(program: Program, operations: HttpOperation[]): HttpResourceIndex {
  const customResourceRoutes = new Map<Model, ResourceRoute[]>();
  const byKey = new Map<string, HttpResourceEntry>();
  const httpPutRoutes: HttpPutRoute[] = [];

  for (const operation of operations) {
    // AutoRest treats a PUT action to a fixed instance name (e.g. "policies/default") as writing that resource type.
    // A singleton's own createOrUpdate is handled with its resource, and must not write sibling types sharing the segment.
    const isConstantNamePut = operation.verb === "put" && isConstantNameInstancePath(operation.path)
      && getArmResourceOperationData(program, operation.operation)?.kind !== "createOrUpdate";
    if (!isResourceInstancePath(operation.path) && !isConstantNamePut) {
      continue;
    }

    const typeSegments = getTypeSegmentsFromPath(operation.path);
    if (!typeSegments || hasUnresolvedSegments(typeSegments)) {
      continue;
    }

    const providerNamespace = getProviderNamespaceFromPath(operation.path);
    const key = resourceTypeKey(providerNamespace, typeSegments);
    const entry = byKey.get(key) ?? {
      readableScopes: ScopeType.None,
      writableScopes: ScopeType.None,
    };
    const scope = getScopeFromPath(operation.path);

    if (operation.verb === "get") {
      entry.readableScopes |= scope;

      for (const responseModel of getResponseBodyModels(operation)) {
        entry.getModel ??= responseModel;
        const existing = customResourceRoutes.get(responseModel) ?? [];
        if (!existing.some((route) => resourceTypeKey(route.providerNamespace, route.typeSegments) === key)) {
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
      entry.writableScopes |= scope;
      const requestModel = getOperationRequestModel(operation);
      if (requestModel) {
        entry.putModel = requestModel;
        if (providerNamespace && !isConstantNamePut && !getArmResource(program, requestModel) && !isCustomAzureResource(program, requestModel)) {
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
    byKey.set(key, entry);
  }

  // A route is recorded from its GET response, so also apply any PUT on the same path.
  for (const routes of customResourceRoutes.values()) {
    for (const route of routes) {
      route.writableScopes |= byKey.get(resourceTypeKey(route.providerNamespace, route.typeSegments))?.writableScopes ?? ScopeType.None;
    }
  }

  return { customResourceRoutes, byKey, httpPutRoutes };
}
