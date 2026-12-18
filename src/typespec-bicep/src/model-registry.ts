// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { getNamespaceFullName, Model } from "@typespec/compiler";
import { TypeReference } from "@azure/bicep-types";

export type ModelCacheSlot = "normal" | "variant" | "readOnlyVariant";

/**
 * Tracks emitted Bicep model definitions (for normal, variant, and read-only variant slots)
 * and allocates unique names for merged and anonymous models.
 */
export class ModelRegistry {
  private readonly caches: Record<ModelCacheSlot, Map<Model, Map<Model, TypeReference>>> = {
    normal: new Map(),
    variant: new Map(),
    readOnlyVariant: new Map(),
  };
  private readonly mergedModelNames = new Map<Model, Map<Model, string>>();
  private readonly modelNames = new Map<Model, string>();
  private readonly usedModelNames = new Set<string>();
  private anonymousModelCount = 0;

  lookup(model: Model, getModel: Model, slot: ModelCacheSlot = "normal"): TypeReference | undefined {
    return this.caches[slot].get(model)?.get(getModel);
  }

  register(model: Model, getModel: Model, definition: TypeReference, slot: ModelCacheSlot = "normal"): void {
    const cache = this.caches[slot];
    let definitions = cache.get(model);
    if (!definitions) {
      definitions = new Map();
      cache.set(model, definitions);
    }
    definitions.set(getModel, definition);
  }

  getMergedModelName(model: Model, getModel: Model): string {
    if (model === getModel) {
      return this.getModelName(model);
    }
    let names = this.mergedModelNames.get(model);
    if (!names) {
      names = new Map();
      this.mergedModelNames.set(model, names);
    }
    const existing = names.get(getModel);
    if (existing) {
      return existing;
    }
    const baseName = `${this.getModelName(model)}Or${this.getModelName(getModel)}`;
    let name = baseName;
    let suffix = 2;
    while (this.usedModelNames.has(name)) {
      name = `${baseName}${suffix++}`;
    }
    this.usedModelNames.add(name);
    names.set(getModel, name);
    return name;
  }

  private getModelName(model: Model): string {
    const existing = this.modelNames.get(model);
    if (existing) {
      return existing;
    }

    let name = model.name || `AnonymousModel${++this.anonymousModelCount}`;
    if (this.usedModelNames.has(name) && model.namespace) {
      name = `${getNamespaceFullName(model.namespace)}.${name}`;
    }

    let suffix = 2;
    const baseName = name;
    while (this.usedModelNames.has(name)) {
      name = `${baseName}${suffix++}`;
    }

    this.modelNames.set(model, name);
    this.usedModelNames.add(name);
    return name;
  }
}
