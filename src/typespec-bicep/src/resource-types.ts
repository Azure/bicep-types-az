// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { Program } from "@typespec/compiler";
import { isPathParam } from "@typespec/http";
import { DiscriminatedObjectType, ObjectTypeProperty, ObjectTypePropertyFlags, ScopeType, TypeReference } from "@azure/bicep-types";
import { ResourceDefinition, ResourceDescriptor } from "./definitions.js";
import { createObjectTypeProperty, getDiscriminatorProperty, getObjectProperties, isMoreDerivedResource } from "./model-helpers.js";
import { getFullyQualifiedType } from "./resource-helpers.js";
import { TypeParser } from "./type-parser.js";

/**
 * Merge definitions that share a type and constant name (e.g. the same type
 * exposed at tenant and subscription scope by different models), combining
 * their scopes. Mirrors AutoRest's handling; the first definition's body wins
 * unless a later one has lifecycle operations at this path and the first only
 * exposes actions there, or its `properties` model extends the first's.
 */
export function collapseDefinitionScopes(definitions: ResourceDefinition[]): ResourceDefinition[] {
  const definitionsByName = new Map<string, ResourceDefinition>();
  for (const definition of definitions) {
    const name = definition.descriptor.constantName ?? "";
    const existing = definitionsByName.get(name);
    if (!existing) {
      definitionsByName.set(name, definition);
      continue;
    }

    const existingIsActionOnly = existing.hasPathLifecycle === false;
    const definitionIsActionOnly = definition.hasPathLifecycle === false;
    const preferDefinition = existingIsActionOnly !== definitionIsActionOnly
      ? existingIsActionOnly
      : isMoreDerivedResource(definition, existing);

    definitionsByName.set(name, {
      ...(preferDefinition ? definition : existing),
      descriptor: {
        ...existing.descriptor,
        readableScopes: existing.descriptor.readableScopes | definition.descriptor.readableScopes,
        writableScopes: existing.descriptor.writableScopes | definition.descriptor.writableScopes,
      },
    });
  }

  return [...definitionsByName.values()];
}

export function processResource(
  program: Program,
  parser: TypeParser,
  fullyQualifiedType: string,
  allDefinitions: ResourceDefinition[],
  logWarning: (message: string) => void,
): { descriptor: ResourceDescriptor; bodyType: TypeReference } | null {
  let definitions = collapseDefinitionScopes(allDefinitions);
  if (definitions.some((def) => !def.descriptor.constantName)) {
    // Prefer models with lifecycle operations at this path over models that only expose actions here.
    const lifecycleDefinitions = definitions.filter((def) => def.hasPathLifecycle !== false);
    if (lifecycleDefinitions.length === 1) {
      definitions = lifecycleDefinitions;
    }
  }

  if (definitions.length === 1) {
    const definition = definitions[0];
    const bodyType = processResourceBody(program, parser, fullyQualifiedType, definition, logWarning);
    return bodyType ? { descriptor: definition.descriptor, bodyType } : null;
  }

  // Multiple definitions for the same type — create discriminated type keyed by constant name
  for (const def of definitions) {
    if (!def.descriptor.constantName) {
      logWarning(`Skipping resource type ${fullyQualifiedType}: found multiple definitions for the same type`);
      return null;
    }
  }

  const polymorphicBodies: Record<string, TypeReference> = {};
  for (const def of definitions) {
    const bodyType = processResourceBody(program, parser, fullyQualifiedType, def, logWarning);
    if (!bodyType || !def.descriptor.constantName) {
      return null;
    }
    polymorphicBodies[def.descriptor.constantName] = bodyType;
  }

  const discriminatedBodyType = parser.factory.addDiscriminatedObjectType(fullyQualifiedType, "name", {}, polymorphicBodies);
  return {
    descriptor: {
      ...definitions[0].descriptor,
      // The type is readable or writable wherever any of its instances is.
      readableScopes: definitions.reduce((scopes, def) => scopes | def.descriptor.readableScopes, ScopeType.None),
      writableScopes: definitions.reduce((scopes, def) => scopes | def.descriptor.writableScopes, ScopeType.None),
      constantName: undefined,
    },
    bodyType: discriminatedBodyType,
  };
}

function getNameType(parser: TypeParser, fullyQualifiedType: string, definition: ResourceDefinition, logWarning: (message: string) => void): TypeReference | undefined {
  if (definition.descriptor.constantName) {
    return parser.factory.addStringLiteralType(definition.descriptor.constantName);
  }

  const nameProperty = definition.nameProperty;
  if (!nameProperty) {
    logWarning(`Skipping resource type ${fullyQualifiedType}: could not determine name type`);
    return undefined;
  }

  // Use parsePropertyType so constraint decorators (@pattern, @minLength, @maxLength)
  // applied directly to the 'name' property are preserved.
  return parser.parsePropertyType(nameProperty);
}

function createStandardResourceProperties(parser: TypeParser, descriptor: ResourceDescriptor, resourceName: TypeReference): Record<string, ObjectTypeProperty> {
  const typeLiteral = parser.factory.addStringLiteralType(getFullyQualifiedType(descriptor));

  return {
    id: createObjectTypeProperty(parser.factory.addStringType(), ObjectTypePropertyFlags.ReadOnly | ObjectTypePropertyFlags.DeployTimeConstant, "The resource id"),
    name: createObjectTypeProperty(resourceName, ObjectTypePropertyFlags.Required | ObjectTypePropertyFlags.DeployTimeConstant, "The resource name"),
    type: createObjectTypeProperty(typeLiteral, ObjectTypePropertyFlags.ReadOnly | ObjectTypePropertyFlags.DeployTimeConstant, "The resource type"),
    apiVersion: createObjectTypeProperty(
      parser.factory.addStringLiteralType(descriptor.apiVersion),
      ObjectTypePropertyFlags.ReadOnly | ObjectTypePropertyFlags.DeployTimeConstant,
      "The resource api version",
    ),
  };
}

function processResourceBody(
  program: Program,
  parser: TypeParser,
  fullyQualifiedType: string,
  definition: ResourceDefinition,
  logWarning: (message: string) => void,
): TypeReference | undefined {
  const { descriptor, putModel, getModel } = definition;
  const resourceName = getNameType(parser, fullyQualifiedType, definition, logWarning);
  if (!resourceName) {
    return undefined;
  }

  const resourceProperties = createStandardResourceProperties(parser, descriptor, resourceName);
  const bodyModel = putModel ?? getModel;

  if (!bodyModel) {
    return parser.factory.addObjectType(getFullyQualifiedType(descriptor), resourceProperties);
  }

  const discriminatorProp = getDiscriminatorProperty(program, bodyModel);
  const resourceDefinition = discriminatorProp
    ? parser.factory.addDiscriminatedObjectType(getFullyQualifiedType(descriptor), discriminatorProp, resourceProperties, {})
    : parser.factory.addObjectType(getFullyQualifiedType(descriptor), resourceProperties);

  const isReadOnlyResource = descriptor.writableScopes === ScopeType.None || !putModel;
  for (const { propName, putProp, getProp } of getObjectProperties(program, bodyModel, getModel ?? bodyModel)) {
    if (resourceProperties[propName] || propName === discriminatorProp) {
      continue; // Skip standard properties (id, name, type, apiVersion) and the discriminator, which variants declare
    }
    const bodyProp = putProp ?? getProp;
    if (bodyProp && isPathParam(program, bodyProp)) {
      continue; // Path keys are not part of the resource body
    }

    // Resources that cannot be deployed, or whose PUT has no body, are read-only, so none of their top-level properties are settable.
    const property = parser.parseObjectProperty(isReadOnlyResource ? undefined : putProp, getProp);
    if (property) {
      resourceProperties[propName] = property;
    }
  }

  if (discriminatorProp) {
    const discriminatedType = parser.factory.lookupType(resourceDefinition) as DiscriminatedObjectType;
    parser.handlePolymorphicType(discriminatedType, bodyModel, getModel ?? bodyModel, isReadOnlyResource);
  }

  return resourceDefinition;
}
