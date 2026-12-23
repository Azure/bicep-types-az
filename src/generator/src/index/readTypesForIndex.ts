// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.
import { BicepType, TypeBaseKind, TypeFile } from '@azure/bicep-types';
import { legacyOutputFolder, typeSpecOutputFolder } from '../pathData';

const nonIndexedPlaceholder = { type: TypeBaseKind.AnyType } as BicepType;

// Match buildIndex's case-insensitive identities, independently of the source directory.
function indexKey(type: BicepType) {
  switch (type.type) {
    case TypeBaseKind.ResourceType:
      return `resource:${type.name}`.toLowerCase();
    case TypeBaseKind.ResourceFunctionType:
      return `action:${type.resourceType}@${type.apiVersion}:${type.name}`.toLowerCase();
    case TypeBaseKind.NamespaceFunctionType:
      return `function:${type.name}`.toLowerCase();
    default:
      return undefined;
  }
}

export function selectLegacyFallbacks(files: TypeFile[]): TypeFile[] {
  const emitted = new Set<string>();
  for (const file of files) {
    if (!file.relativePath.startsWith(`${typeSpecOutputFolder}/`)) continue;
    for (const type of file.types) {
      const key = indexKey(type);
      if (key) emitted.add(key);
    }
  }

  // buildIndex sorts _legacy before _tsp. Mask duplicates without shifting references into the original file.
  return files.map(file => {
    if (!file.relativePath.startsWith(`${legacyOutputFolder}/`)) return file;
    const types = file.types.map(type => {
      const key = indexKey(type);
      return key && emitted.has(key) ? nonIndexedPlaceholder : type;
    });
    return { ...file, types };
  });
}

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
