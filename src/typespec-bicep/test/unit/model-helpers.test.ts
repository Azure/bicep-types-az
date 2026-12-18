// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { describe, expect, it } from "vitest";
import { Model, ModelProperty } from "@typespec/compiler";
import { ScopeType } from "@azure/bicep-types";
import { ResourceDefinition } from "../../src/definitions.js";
import { isMoreDerivedResource } from "../../src/model-helpers.js";

function makeModel(name: string, options?: { baseModel?: Model; properties?: Record<string, Model> }): Model {
  const propMap = new Map<string, ModelProperty>();
  for (const [propName, propType] of Object.entries(options?.properties ?? {})) {
    propMap.set(propName, { kind: "ModelProperty", name: propName, type: propType } as unknown as ModelProperty);
  }
  return {
    kind: "Model",
    name,
    baseModel: options?.baseModel,
    properties: propMap,
  } as unknown as Model;
}

function makeResourceDef(getModel: Model): ResourceDefinition {
  return {
    descriptor: {
      namespace: "Microsoft.Test",
      typeSegments: ["widgets"],
      apiVersion: "2024-01-01",
      readableScopes: ScopeType.ResourceGroup,
      writableScopes: ScopeType.ResourceGroup,
    },
    getModel,
  };
}

describe("isMoreDerivedResource", () => {
  it("returns true when candidate properties model extends other properties model directly", () => {
    const baseProps = makeModel("BaseProps");
    const derivedProps = makeModel("DerivedProps", { baseModel: baseProps });

    const baseResource = makeResourceDef(makeModel("BaseWidget", { properties: { properties: baseProps } }));
    const derivedResource = makeResourceDef(makeModel("DerivedWidget", { properties: { properties: derivedProps } }));

    expect(isMoreDerivedResource(derivedResource, baseResource)).toBe(true);
    expect(isMoreDerivedResource(baseResource, derivedResource)).toBe(false);
  });

  it("walks resource baseModel inheritance when finding the properties field", () => {
    const baseProps = makeModel("BaseProps");
    const derivedProps = makeModel("DerivedProps", { baseModel: baseProps });

    const baseEnvelope = makeModel("BaseEnvelope", { properties: { properties: baseProps } });
    const baseResource = makeResourceDef(makeModel("BaseWidget", { baseModel: baseEnvelope }));

    const derivedEnvelope = makeModel("DerivedEnvelope", { properties: { properties: derivedProps } });
    const derivedResource = makeResourceDef(makeModel("DerivedWidget", { baseModel: derivedEnvelope }));

    expect(isMoreDerivedResource(derivedResource, baseResource)).toBe(true);
    expect(isMoreDerivedResource(baseResource, derivedResource)).toBe(false);
  });
});
