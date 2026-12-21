// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { getDiscriminator, getProperty, isArrayModelType, Model, ModelProperty, Program, resolveEncodedName } from "@typespec/compiler";
import { isPathParam } from "@typespec/http";
import { ObjectTypeProperty, ObjectTypePropertyFlags, TypeReference } from "@azure/bicep-types";
import { ResourceDefinition } from "./definitions.js";

export function isArrayModel(model: Model): boolean {
  // Also matches named arrays, e.g. `model Certificates is bytes[]`.
  return model.indexer !== undefined && isArrayModelType(model);
}

export function isRecordModel(model: Model): boolean {
  return model.name === "Record" && model.indexer !== undefined;
}

export function* getModelAncestry(model: Model): IterableIterator<Model> {
  for (let current: Model | undefined = model; current; current = current.baseModel) {
    yield current;
  }
}

export function getInheritedIndexer(model: Model): Model["indexer"] {
  for (const current of getModelAncestry(model)) {
    if (current.indexer) {
      return current.indexer;
    }
  }
  return undefined;
}

export function* getAllProperties(program: Program, model: Model, excludedAncestors?: Set<Model>): IterableIterator<[string, ModelProperty]> {
  // Include inherited properties from base models, except those of excluded ancestors
  const inheritedNames = new Set<string>();
  if (model.baseModel && !excludedAncestors?.has(model.baseModel)) {
    for (const inherited of getAllProperties(program, model.baseModel, excludedAncestors)) {
      inheritedNames.add(inherited[0]);
      yield inherited;
    }
  }

  // Include own properties, keyed by their JSON wire name
  for (const prop of model.properties.values()) {
    const name = resolveEncodedName(program, prop, "application/json");
    if (inheritedNames.has(name) && isPathParam(program, prop)) {
      // Like the OpenAPI emitter, `@path` keys are not part of the payload, so the inherited property defines the wire shape.
      continue;
    }
    yield [name, prop];
  }
}

export function* getObjectProperties(program: Program, model: Model, getModel: Model, excludedAncestors?: Set<Model>) {
  const putProperties = new Map(getAllProperties(program, model, excludedAncestors));
  if (model === getModel) {
    for (const [propName, prop] of putProperties) {
      yield { propName, putProp: prop, getProp: prop };
    }
    return;
  }

  const getProperties = new Map(getAllProperties(program, getModel, excludedAncestors));
  for (const propName of new Set([...putProperties.keys(), ...getProperties.keys()])) {
    yield { propName, putProp: putProperties.get(propName), getProp: getProperties.get(propName) };
  }
}

export function getDiscriminatorProperty(program: Program, model: Model): string | undefined {
  const discriminator = getDiscriminator(program, model);
  if (!discriminator) {
    return undefined;
  }
  const property = getProperty(model, discriminator.propertyName);
  return property ? resolveEncodedName(program, property, "application/json") : discriminator.propertyName;
}

export function createObjectTypeProperty(type: TypeReference, flags: ObjectTypePropertyFlags, description?: string): ObjectTypeProperty {
  const normalizedDescription = description?.replaceAll('\\"', '"').trim();

  return {
    type,
    flags,
    description: normalizedDescription || undefined,
  };
}

/** Whether `candidate`'s `properties` model extends (directly or indirectly) `other`'s. */
export function isMoreDerivedResource(candidate: ResourceDefinition, other: ResourceDefinition): boolean {
  const candidateProperties = candidate.getModel && getProperty(candidate.getModel, "properties")?.type;
  const otherProperties = other.getModel && getProperty(other.getModel, "properties")?.type;
  if (candidateProperties?.kind !== "Model" || otherProperties?.kind !== "Model") {
    return false;
  }

  for (const base of getModelAncestry(candidateProperties)) {
    if (base !== candidateProperties && base === otherProperties) {
      return true;
    }
  }
  return false;
}
