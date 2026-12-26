// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { Model, ModelProperty, Program } from "@typespec/compiler";
import { ScopeType } from "@azure/bicep-types";
import { getArmResource, getArmResourceOperationData, isCustomAzureResource, ResolvedResource } from "@azure-tools/typespec-azure-resource-manager";
import { HttpOperation } from "@typespec/http";
import { getInstanceNameParameter, getOperationRequestModel, getResponseBodyModels } from "./operation-helpers.js";
import { getProviderNamespaceFromPath, getScopeFromPath, getTypeSegmentsFromPath, hasUnresolvedSegments, isConstantNameInstancePath,
  isResourceInstancePath, parseArmPath, resourceTypeKey } from "./resource-helpers.js";

export interface ResourceScopes {
  readableScopes: ScopeType;
  writableScopes: ScopeType;
}

export interface HttpResourceEntry extends ResourceScopes {
  /** The path parameter naming the instance, when any route accepts a caller-supplied name. */
  nameParameter?: ModelProperty;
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

/** A resource instance with a fixed name (e.g. ".../sites/{name}/config/appsettings"). */
export interface ConstantNameRoute extends HttpResourceEntry {
  namespace: string;
  typeSegments: string[];
  constantName: string;
  operation: HttpOperation;
}

export interface HttpResourceIndex {
  customResourceRoutes: Map<Model, ResourceRoute[]>;
  byKey: Map<string, HttpResourceEntry>;
  httpPutRoutes: HttpPutRoute[];
  constantNameRoutes: ConstantNameRoute[];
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
    if (operation.verb === "get" || operation.verb === "put") {
      entry.nameParameter ??= getInstanceNameParameter(operation);
    }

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

  return { customResourceRoutes, byKey, httpPutRoutes, constantNameRoutes: getConstantNameRoutes(program, operations) };
}

/**
 * Collects the routes addressing a fixed instance name: every PUT, and GETs on the same name or returning an ARM resource.
 */
function getConstantNameRoutes(program: Program, operations: HttpOperation[]): ConstantNameRoute[] {
  const routes = new Map<string, ConstantNameRoute>();

  // A GET alone may be a utility endpoint, so find the names with a PUT first.
  for (const verb of ["put", "get"]) {
    for (const operation of operations) {
      if (operation.verb !== verb || !isConstantNameInstancePath(operation.path)) {
        continue;
      }

      const namespace = getProviderNamespaceFromPath(operation.path);
      const typeSegments = getTypeSegmentsFromPath(operation.path);
      const constantName = parseArmPath(operation.path).tail.at(-1);
      if (!namespace || !typeSegments || !constantName) {
        continue;
      }

      const key = `${resourceTypeKey(namespace, typeSegments)}/${constantName.toLowerCase()}`;
      const scope = getScopeFromPath(operation.path);
      const [responseModel] = getResponseBodyModels(operation);
      const existing = routes.get(key);
      if (existing) {
        if (verb === "get") {
          existing.readableScopes |= scope;
          existing.getModel = responseModel ?? existing.getModel;
        } else {
          existing.writableScopes |= scope;
        }
      } else if (verb === "put" || (responseModel && getArmResource(program, responseModel))) {
        const putModel = verb === "put" ? getOperationRequestModel(operation) : undefined;
        routes.set(key, {
          namespace,
          typeSegments,
          constantName,
          operation,
          readableScopes: verb === "get" ? scope : ScopeType.None,
          writableScopes: verb === "put" ? scope : ScopeType.None,
          putModel,
          getModel: responseModel ?? putModel,
        });
      }
    }
  }

  return [...routes.values()];
}
