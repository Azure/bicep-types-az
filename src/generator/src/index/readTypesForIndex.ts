// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.
import { BicepType, TypeBaseKind } from '@azure/bicep-types';

const nonIndexedPlaceholder = { type: TypeBaseKind.AnyType } as BicepType;

/**
 * Lightweight parser for `types.json` files used solely by `buildIndex`.
 *
 * Avoids `readTypesJson`'s `JSON.parse` reviver and full-graph object retention:
 * `buildIndex` only inspects top-level ResourceType, ResourceFunctionType, and
 * NamespaceFunctionType entries and their array indices.
 */
export function readTypesJsonForIndex(content: string): BicepType[] {
  const raw = JSON.parse(content) as Array<Record<string, unknown>>;
  const types = new Array<BicepType>(raw.length).fill(nonIndexedPlaceholder);

  for (let i = 0; i < raw.length; i++) {
    const entry = raw[i];
    const kind = entry['$type'];
    if (kind === TypeBaseKind.ResourceType) {
      types[i] = { type: TypeBaseKind.ResourceType, name: entry['name'] } as BicepType;
    } else if (kind === TypeBaseKind.ResourceFunctionType) {
      types[i] = {
        type: TypeBaseKind.ResourceFunctionType,
        name: entry['name'],
        resourceType: entry['resourceType'],
        apiVersion: entry['apiVersion'],
      } as BicepType;
    } else if (kind === TypeBaseKind.NamespaceFunctionType) {
      types[i] = { type: TypeBaseKind.NamespaceFunctionType, name: entry['name'] } as BicepType;
    }
  }

  return types;
}
