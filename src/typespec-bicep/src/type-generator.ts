// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { NoTarget, Program, Type } from "@typespec/compiler";
import { BicepType, TypeFactory } from "@azure/bicep-types";
import { ProviderDefinition } from "./definitions.js";
import { getFullyQualifiedType } from "./resource-helpers.js";
import { $lib } from "./lib.js";
import { TypeParser } from "./type-parser.js";
import { processResource } from "./resource-types.js";

export function generateTypes(program: Program, definition: ProviderDefinition): BicepType[] {
  const factory = new TypeFactory();
  const logWarning = (message: string) => {
    program.reportDiagnostic($lib.createDiagnostic({ code: "emitter-warning", format: { message }, target: NoTarget }));
  };
  const parser = new TypeParser(program, factory, logWarning);

  function emitFunction(name: string, resourceType: string, apiVersion: string, requestType?: Type, responseType?: Type) {
    const request = requestType ? parser.parseType(requestType) : undefined;
    const response = responseType ? parser.parseType(responseType) : factory.addAnyType();
    factory.addResourceFunctionType(name, resourceType, apiVersion, response, request);
  }

  const { resourcesByType, resourceActions, providerOperations } = definition;

  for (const fullyQualifiedType in resourcesByType) {
    const output = processResource(program, parser, fullyQualifiedType, resourcesByType[fullyQualifiedType], logWarning);
    if (!output) {
      continue;
    }

    const { descriptor, bodyType } = output;
    factory.addResourceType(`${getFullyQualifiedType(descriptor)}@${descriptor.apiVersion}`, bodyType, descriptor.readableScopes, descriptor.writableScopes);
  }

  for (const action of resourceActions) {
    emitFunction(action.actionName, getFullyQualifiedType(action.descriptor), action.descriptor.apiVersion, action.requestType, action.responseType);
  }

  for (const operation of providerOperations) {
    emitFunction(operation.operationName, operation.resourceType, operation.apiVersion, operation.requestType, operation.responseType);
  }

  return factory.types;
}
