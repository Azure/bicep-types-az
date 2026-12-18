// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { getNamespaceFullName, Model, ModelProperty, Operation, Program, Type } from "@typespec/compiler";
import { ScopeType } from "@azure/bicep-types";
import { ArmResourceOperation, ResolvedResource, resolveResourceOperations } from "@azure-tools/typespec-azure-resource-manager";
import { getHttpOperation, HttpOperation } from "@typespec/http";
import { getDefaultScopeFromKind, getScopeFromPath } from "./resource-helpers.js";

export interface ArmLifecycleOperation {
  path?: string;
  operation: Operation;
  resourceKind?: "legacy" | "legacy-extension";
}

export type PublicLifecycleOperations = ReturnType<typeof getPublicLifecycleOperations>;

/**
 * Whether an operation is limited to specific client languages by `@Azure.ClientGenerator.Core.scope` (e.g.
 * `@@scope(op, "csharp")`). Such operations are not part of the REST API surface emitted to OpenAPI.
 */
export function isClientScopedOperation(operation: Operation): boolean {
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

export function filterClientScopedResolvedResource<T extends Pick<ResolvedResource, "operations">>(resolved: T): T | undefined {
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

export function getPublicLifecycleOperations(program: Program, model: Model) {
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

/** Whether a createOrUpdate operation is a PUT write rather than a POST action. */
export function getWriteOperations(operations: ArmResourceOperation[] | ArmResourceOperation | undefined): ArmResourceOperation[] {
  return (Array.isArray(operations) ? operations : operations ? [operations] : []).filter((operation) => operation.httpOperation.verb === "put");
}

export function hasLifecycleOperations(resolved: ResolvedResource): boolean {
  const lifecycle = resolved.operations.lifecycle;
  return !!(lifecycle.read?.length || getWriteOperations(lifecycle.createOrUpdate).length || lifecycle.update?.length);
}

/** Get the path parameter that names the instance addressed by an operation's route. */
export function getInstanceNameParameter(operation: HttpOperation): ModelProperty | undefined {
  const name = operation.path.split("/").filter(Boolean).at(-1)?.match(/^\{([^}]+)\}$/)?.[1];
  return operation.parameters.parameters.find((parameter) => parameter.type === "path" && parameter.name === name)?.param;
}

export function getArmOperationPath(program: Program, operation: ArmLifecycleOperation): string | undefined {
  if (operation.path) {
    return operation.path;
  }

  const [httpOperation, diagnostics] = getHttpOperation(program, operation.operation);
  program.reportDiagnostics(diagnostics);
  return httpOperation.path || undefined;
}

export function getArmOperationScope(program: Program, operation: ArmLifecycleOperation): ScopeType {
  const path = getArmOperationPath(program, operation);
  return path ? getScopeFromPath(path) : getDefaultScopeFromKind(operation.resourceKind ?? "Proxy");
}

function* iterateSuccessResponseBodies(operation: HttpOperation): IterableIterator<Type> {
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
        yield content.body.type;
      }
    }
  }
}

export function* getResponseBodyModels(operation: HttpOperation): IterableIterator<Model> {
  for (const bodyType of iterateSuccessResponseBodies(operation)) {
    if (bodyType.kind === "Model") {
      yield bodyType;
    }
  }
}

/** Get the response body type from the first successful ARM operation response. */
export function getOperationResponseType(operation: HttpOperation): Type | undefined {
  for (const bodyType of iterateSuccessResponseBodies(operation)) {
    return bodyType;
  }
  return undefined;
}

/** Get the request body type of an operation, including non-model bodies such as `unknown`. */
export function getOperationRequestType(operation: HttpOperation): Type | undefined {
  const type = operation.parameters.body?.type;
  if (!type || (type.kind === "Intrinsic" && (type.name === "void" || type.name === "never"))) {
    return undefined;
  }
  return type;
}

/** Get the request body model from an ARM resource operation. */
export function getOperationRequestModel(operation: HttpOperation | undefined): Model | undefined {
  const type = operation && getOperationRequestType(operation);
  return type?.kind === "Model" ? type : undefined;
}

export function getOperationBodies(operation: HttpOperation): { requestType?: Type; responseType?: Type } {
  return {
    requestType: getOperationRequestType(operation),
    responseType: getOperationResponseType(operation),
  };
}
