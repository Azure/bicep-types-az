// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { Model, ModelProperty, Type } from "@typespec/compiler";
import { ScopeType } from "@azure/bicep-types";

/**
 * Describes an ARM resource type discovered from TypeSpec.
 */
export interface ResourceDescriptor {
  namespace: string;
  typeSegments: string[];
  apiVersion: string;
  readableScopes: ScopeType;
  writableScopes: ScopeType;
  constantName?: string;
}

/**
 * Pairs a ResourceDescriptor with the TypeSpec models for its body.
 */
export interface ResourceDefinition {
  descriptor: ResourceDescriptor;
  putModel?: Model;
  getModel?: Model;
  nameProperty?: ModelProperty;
  /** Whether the resolved route at this path has read/create/update operations (not just actions). */
  hasPathLifecycle?: boolean;
}

/**
 * Describes a POST resource action (e.g. `listKeys`, `start`, `restart`).
 */
export interface ResourceActionDefinition {
  actionName: string;
  descriptor: ResourceDescriptor;
  requestType?: Type;
  responseType?: Type;
}

/**
 * Describes a provider-level POST operation (e.g. checkNameAvailability).
 */
export interface ProviderOperationDefinition {
  operationName: string;
  namespace: string;
  resourceType: string;
  apiVersion: string;
  requestType?: Type;
  responseType?: Type;
}

/**
 * All resource definitions grouped by provider namespace and API version.
 */
export interface ProviderDefinition {
  namespace: string;
  apiVersion: string;
  resourcesByType: Record<string, ResourceDefinition[]>;
  resourceActions: ResourceActionDefinition[];
  providerOperations: ProviderOperationDefinition[];
}
