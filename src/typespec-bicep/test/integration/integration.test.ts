// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import path from "path";
import { tmpdir } from "os";
import { mkdtemp, readFile, readdir, rm } from "fs/promises";
import { describe, it, expect, beforeAll, afterAll } from "vitest";
import { BicepType, ObjectType, ObjectTypePropertyFlags, readTypesJson, ResourceType, ScopeType, TypeBaseKind, TypeReference } from "@azure/bicep-types";
import { defaultLogger, isBaselineRecordEnabled, runTypeSpecEmitter, compareDirectories } from "./utils";

const outputBaseDir = path.resolve(`${__dirname}/generated`);

// Add any new spec paths under ./specs to this list
const specs = ["basic", "firewalls", "edge-cases", "separate-bodies", "discovery", "legacy-actions", "resource-routes", "constant-names"];

describe("API versioning", () => {
  it("emits separate schemas for every version, applying versioned models and operations", async () => {
    const outputDir = await mkdtemp(path.join(tmpdir(), "typespec-bicep-versioning-"));
    try {
      await runTypeSpecEmitter(defaultLogger, path.join(__dirname, "specs/versioning/main.tsp"), outputDir);
      const providerDir = path.join(outputDir, "test.versioning");
      expect((await readdir(providerDir)).sort()).toEqual(["2026-04-01-preview", "2026-09-01-preview"]);

      for (const [version, isCurrent] of [["2026-04-01-preview", false], ["2026-09-01-preview", true]] as const) {
        const types = readTypesJson(await readFile(path.join(providerDir, version, "types.json"), "utf8"));
        const resource = types.find((type) => type.type === TypeBaseKind.ResourceType && type.name === `Test.Versioning/accounts@${version}`);
        if (!resource || resource.type !== TypeBaseKind.ResourceType) {
          throw new Error(`Missing account resource for ${version}`);
        }
        expect(resource.readableScopes).toBe(8);
        expect(resource.writableScopes).toBe(isCurrent ? 8 : 0);

        const markdown = await readFile(path.join(providerDir, version, "types.md"), "utf8");
        expect(markdown).toContain(`Test.Versioning/accounts@${version}`);
        expect(markdown).toContain(`Test.Versioning/${isCurrent ? "newAccounts" : "oldAccounts"}@${version}`);
        expect(markdown).not.toContain(`Test.Versioning/${isCurrent ? "oldAccounts" : "newAccounts"}@${version}`);
        expect(markdown).toContain(`**${isCurrent ? "newProperty" : "oldProperty"}**: string`);
        expect(markdown).not.toContain(`**${isCurrent ? "oldProperty" : "newProperty"}**`);
        expect(markdown).toContain(`**${isCurrent ? "newName" : "oldName"}**: string`);
        expect(markdown).not.toContain(`**${isCurrent ? "oldName" : "newName"}**`);
        expect(markdown).toContain(`**changedType**: ${isCurrent ? "int" : "string"}`);
        expect(markdown).toContain(`**optionalNow**: string${isCurrent ? "\n" : " (Required)"}`);
        expect(markdown).toContain(isCurrent ? "listKeys" : "listOldKeys");
        expect(markdown).not.toContain(isCurrent ? "listOldKeys" : "listKeys");
        expect(markdown).toContain(`**${isCurrent ? "newKey" : "oldKey"}**: string`);
        expect(markdown).not.toContain(`**${isCurrent ? "oldKey" : "newKey"}**`);
        expect(markdown.includes(`## Function checkNameAvailability (Test.Versioning@${version})`)).toBe(isCurrent);
        expect(markdown).not.toContain("checkNameAvailabilityForSubscription");
      }
    } finally {
      await rm(outputDir, { recursive: true, force: true });
    }
  });
});

describe("data-plane projects", () => {
  it("does not emit Azure.Core resource actions as ARM functions", async () => {
    const outputDir = await mkdtemp(path.join(tmpdir(), "typespec-bicep-data-plane-"));
    try {
      await runTypeSpecEmitter(defaultLogger, path.join(__dirname, "specs/data-plane/main.tsp"), outputDir);
      expect(await readdir(outputDir)).toEqual([]);
    } finally {
      await rm(outputDir, { recursive: true, force: true });
    }
  });
});

describe("encoded scalars", () => {
  let outputDir: string;
  let markdown: string;

  beforeAll(async () => {
    outputDir = await mkdtemp(path.join(tmpdir(), "typespec-bicep-encoded-scalars-"));
    await runTypeSpecEmitter(defaultLogger, path.join(__dirname, "specs/encoded-scalars/main.tsp"), outputDir);
    markdown = await readFile(path.join(outputDir, "test.encodedscalars/2024-01-01/types.md"), "utf8");
  });

  afterAll(async () => {
    await rm(outputDir, { recursive: true, force: true });
  });

  it("uses the numeric wire type for durations encoded as seconds", () => {
    expect(markdown).toContain("**timeoutSeconds**: int\n");
    expect(markdown).toContain("**delaySeconds**: int\n");
    expect(markdown).toContain("**interval**: string\n");
  });

  it("uses string wire type for numeric and boolean values encoded as string", () => {
    expect(markdown).toContain("**stringEncodedId**: string\n");
    expect(markdown).toContain("**stringEncodedFlag**: string\n");
    expect(markdown).toContain("**scalarEncodedInt**: string\n");
    expect(markdown).toContain("**boundedScalarEncodedInt**: string\n");
    expect(markdown).toContain("**secretPropScalarEncodedInt**: string {sensitive}\n");
    expect(markdown).toContain("**secretScalarEncodedInt**: string {sensitive}\n");
  });
});

describe("tenant singleton resources", () => {
  it("uses the tenant scope from operations that override their base parameters", async () => {
    const outputDir = await mkdtemp(path.join(tmpdir(), "typespec-bicep-tenant-singleton-"));
    try {
      await runTypeSpecEmitter(defaultLogger, path.join(__dirname, "specs/tenant-singleton/main.tsp"), outputDir);
      const types = readTypesJson(await readFile(path.join(outputDir, "test.tenantsingleton/2024-01-01/types.json"), "utf8"));
      const resource = types.find((type) => type.type === TypeBaseKind.ResourceType && type.name === "Test.TenantSingleton/settings@2024-01-01");
      expect(resource).toMatchObject({ readableScopes: ScopeType.Tenant, writableScopes: ScopeType.Tenant });
    } finally {
      await rm(outputDir, { recursive: true, force: true });
    }
  });
});

describe("regression fixes", () => {
  let outputDir: string;
  let types: BicepType[];

  function getResource(name: string): ResourceType {
    const resource = types.find((type) => type.type === TypeBaseKind.ResourceType && type.name === name);
    expect(resource?.type).toBe(TypeBaseKind.ResourceType);
    if (!resource || resource.type !== TypeBaseKind.ResourceType) {
      throw new Error(`Missing resource ${name}`);
    }
    return resource;
  }

  function getObject(ref: TypeReference, label: string): ObjectType {
    const type = types[ref.index];
    expect(type.type).toBe(TypeBaseKind.ObjectType);
    if (type.type !== TypeBaseKind.ObjectType) {
      throw new Error(`Expected ${label} ObjectType`);
    }
    return type;
  }

  function getJobProperties(): ObjectType {
    const jobs = getResource("Test.Regressions/jobs@2024-01-01");
    const jobsBody = getObject(jobs.body, "jobs body");
    return getObject(jobsBody.properties.properties.type, "JobProperties");
  }

  beforeAll(async () => {
    outputDir = await mkdtemp(path.join(tmpdir(), "typespec-bicep-regressions-"));
    await runTypeSpecEmitter(defaultLogger, path.join(__dirname, "specs/regressions/main.tsp"), outputDir);
    types = readTypesJson(await readFile(path.join(outputDir, "test.regressions/2024-01-01/types.json"), "utf8"));
  });

  afterAll(async () => {
    await rm(outputDir, { recursive: true, force: true });
  });

  it("does not use a child PUT as the parent request model on a subscription list route", () => {
    const vault = getResource("Test.Regressions/vaults@2024-01-01");
    const body = getObject(vault.body, "vault body");
    expect(body.properties.location.flags).toBe(ObjectTypePropertyFlags.Required);
    expect(body.properties.certificate).toBeUndefined();
  });

  it("isolates cross-provider HTTP resource metadata with matching collection names", () => {
    const jobs = getResource("Test.Regressions/jobs@2024-01-01");
    expect(jobs.readableScopes).toBe(ScopeType.ResourceGroup);
    expect(jobs.writableScopes).toBe(ScopeType.None);
    const jobsBody = getObject(jobs.body, "jobs body");
    expect(jobsBody.properties.otherOnlyField).toBeUndefined();
  });

  it("compiles recursive Record models without stack overflow", () => {
    const jobProps = getJobProperties();
    const treeRef = jobProps.properties.tree.type;
    const tree = getObject(treeRef, "RecursiveTree");
    expect(tree.additionalProperties?.index).toBe(treeRef.index);

    const mapRef = jobProps.properties.map.type;
    const map = getObject(mapRef, "RecursiveMap");
    expect(map.additionalProperties?.index).toBe(mapRef.index);
  });

  it("breaks direct and mutual array-only recursive cycles with any", () => {
    const jobProps = getJobProperties();
    const list = types[jobProps.properties.list.type.index];
    expect(list.type).toBe(TypeBaseKind.ArrayType);
    if (list.type === TypeBaseKind.ArrayType) {
      expect(types[list.itemType.index].type).toBe(TypeBaseKind.AnyType);
    }

    const mutualA = types[jobProps.properties.mutual.type.index];
    expect(mutualA.type).toBe(TypeBaseKind.ArrayType);
    if (mutualA.type === TypeBaseKind.ArrayType) {
      const mutualB = types[mutualA.itemType.index];
      expect(mutualB.type).toBe(TypeBaseKind.ArrayType);
      if (mutualB.type === TypeBaseKind.ArrayType) {
        expect(types[mutualB.itemType.index].type).toBe(TypeBaseKind.AnyType);
      }
    }
  });

  it("preserves element types for object-mediated recursive arrays", () => {
    const jobProps = getJobProperties();
    const configurationsArray = types[jobProps.properties.configurations.type.index];
    expect(configurationsArray.type).toBe(TypeBaseKind.ArrayType);
    if (configurationsArray.type !== TypeBaseKind.ArrayType) throw new Error("Expected configurations ArrayType");

    const configurationObj = getObject(configurationsArray.itemType, "RecursiveConfiguration");
    const nestedConfigurations = types[configurationObj.properties.configurations.type.index];
    expect(nestedConfigurations.type).toBe(TypeBaseKind.ArrayType);
    if (nestedConfigurations.type !== TypeBaseKind.ArrayType) throw new Error("Expected nested configurations ArrayType");
    expect(nestedConfigurations.itemType.index).toBe(configurationsArray.itemType.index);
  });

  it("emits distinct variants for derived models matching multiple discriminator values", () => {
    const jobProps = getJobProperties();
    const multi = types[jobProps.properties.multi.type.index];
    expect(multi.type).toBe(TypeBaseKind.DiscriminatedObjectType);
    if (multi.type !== TypeBaseKind.DiscriminatedObjectType) throw new Error("Expected MultiBase DiscriminatedObjectType");

    expect(multi.elements.One.index).not.toBe(multi.elements.Two.index);
    const multiOne = getObject(multi.elements.One, "MultiDerived One");
    const multiTwo = getObject(multi.elements.Two, "MultiDerived Two");
    expect(types[multiOne.properties.kind.type.index]).toEqual({ type: TypeBaseKind.StringLiteralType, value: "One" });
    expect(types[multiTwo.properties.kind.type.index]).toEqual({ type: TypeBaseKind.StringLiteralType, value: "Two" });
  });

  it("excludes client-language-only operations from scopes and actions", () => {
    const mixed = getResource("Test.Regressions/mixedResources@2024-01-01");
    expect(mixed.readableScopes).toBe(ScopeType.ResourceGroup);
    expect(mixed.writableScopes).toBe(ScopeType.None);
    const clientOnlyAction = types.find((type) => type.type === TypeBaseKind.ResourceFunctionType && type.name === "runClientOnly");
    expect(clientOnlyAction).toBeUndefined();
  });

  it("merges scopes across multi-scope PUT-only custom routes", () => {
    const accessPolicies = getResource("Test.Regressions/accessPolicies@2024-01-01");
    expect(accessPolicies.readableScopes).toBe(ScopeType.None);
    expect(accessPolicies.writableScopes).toBe(ScopeType.Tenant | ScopeType.Subscription);
  });

  it("marks discriminated variant properties read-only on non-deployable resources", () => {
    const poly = getResource("Test.Regressions/polymorphics@2024-01-01");
    expect(poly.writableScopes).toBe(ScopeType.None);
    const polyBody = types[poly.body.index];
    expect(polyBody.type).toBe(TypeBaseKind.DiscriminatedObjectType);
    if (polyBody.type !== TypeBaseKind.DiscriminatedObjectType) throw new Error("Expected DiscriminatedObjectType");

    expect(polyBody.baseProperties.properties.flags).toBe(ObjectTypePropertyFlags.ReadOnly);
    const alpha = getObject(polyBody.elements.Alpha, "Alpha variant");
    expect(alpha.properties.alphaSetting.flags).toBe(ObjectTypePropertyFlags.ReadOnly);
    const beta = getObject(polyBody.elements.Beta, "Beta variant");
    expect(beta.properties.betaSetting.flags).toBe(ObjectTypePropertyFlags.ReadOnly);
  });

  it("ignores error response models declared before 2xx success responses", () => {
    const aliases = getResource("Test.Regressions/aliases@2024-01-01");
    const aliasBody = getObject(aliases.body, "aliases body");
    expect(aliasBody.properties.errorMessage).toBeUndefined();
    expect(aliasBody.properties.aliasValue).toBeDefined();
  });

  it("preserves read-only GET properties on non-ARM HTTP PUT fallback routes", () => {
    const fallbackPairs = getResource("Test.Regressions/fallbackPairs@2024-01-01");
    expect(fallbackPairs.readableScopes).toBe(ScopeType.Tenant);
    expect(fallbackPairs.writableScopes).toBe(ScopeType.Tenant);
    const fallbackBody = getObject(fallbackPairs.body, "fallbackPairs body");
    expect(fallbackBody.properties.clientValue).toBeDefined();
    expect(fallbackBody.properties.serverOnlyValue?.flags).toBe(ObjectTypePropertyFlags.ReadOnly);
  });

  it("marks properties typed as read-only extension scalars as read-only", () => {
    const jobProps = getJobProperties();
    expect(jobProps.properties.readOnlyKey.flags).toBe(ObjectTypePropertyFlags.ReadOnly);
  });

  it("uses each path's own name parameter constraints for a model exposed at multiple paths", () => {
    const getNameMaxLength = (resourceType: string) => {
      const body = getObject(getResource(resourceType).body, `${resourceType} body`);
      const name = types[body.properties.name.type.index];
      return name.type === TypeBaseKind.StringType ? name.maxLength : undefined;
    };
    expect(getNameMaxLength("Test.Regressions/galleries/images@2024-01-01")).toBe(80);
    expect(getNameMaxLength("Test.Regressions/projects/images@2024-01-01")).toBe(153);
  });

  it("merges separate PUT and GET models on nullable properties while keeping null", () => {
    const nullables = getResource("Test.Regressions/nullables@2024-01-01");
    const nullablesBody = getObject(nullables.body, "nullables body");
    const nullablesProps = getObject(nullablesBody.properties.properties.type, "SeparateNullable props");
    const itemUnion = types[nullablesProps.properties.item.type.index];
    expect(itemUnion.type).toBe(TypeBaseKind.UnionType);
    if (itemUnion.type !== TypeBaseKind.UnionType) throw new Error("Expected UnionType for nullable item");

    const itemMembers = itemUnion.elements.map((ref) => types[ref.index]);
    expect(itemMembers.some((member) => member.type === TypeBaseKind.NullType)).toBe(true);
    const mergedItem = itemMembers.find((member) => member.type === TypeBaseKind.ObjectType);
    expect(mergedItem?.type).toBe(TypeBaseKind.ObjectType);
    if (mergedItem && mergedItem.type === TypeBaseKind.ObjectType) {
      expect(mergedItem.properties.shared).toBeDefined();
      expect(mergedItem.properties.serverOnly?.flags).toBe(ObjectTypePropertyFlags.ReadOnly);
    }
  });
});

describe("integration tests (bicep types)", () => {
  for (const spec of specs) {
    it(spec, async () => {
      const tspMainFile = path.join(__dirname, `specs/${spec}/main.tsp`);
      const outputDir = `${outputBaseDir}/bicep/${spec}`;

      if (isBaselineRecordEnabled()) {
        await rm(outputDir, { recursive: true, force: true });
        await runTypeSpecEmitter(defaultLogger, tspMainFile, outputDir);
      } else {
        const stagingOutputDir = await mkdtemp(path.join(tmpdir(), `typespec-bicep-${spec}-`));

        try {
          await runTypeSpecEmitter(defaultLogger, tspMainFile, stagingOutputDir);

          const compareResult = await compareDirectories(stagingOutputDir, outputDir);

          // Assert that the generated files match the baseline files which have been checked in.
          // Set BASELINE_RECORD=true to run the tests in record mode and overwrite baselines.
          if (compareResult.differences > 0) {
            console.error("Differences found:");
            for (const detail of compareResult.details) {
              console.error(`  ${detail}`);
            }
          }
          expect(compareResult.differences).toBe(0);
        } finally {
          await rm(stagingOutputDir, { recursive: true, force: true });
        }
      }
    });
  }
});

describe("separate request and response models", () => {
  it("uses PUT requiredness and visibility while preserving response-only properties", async () => {
    const types = readTypesJson(await readFile(path.join(outputBaseDir, "bicep/separate-bodies/test.separatebodies/2024-01-01/types.json"), "utf8"));
    const resource = types.find((type) => type.type === TypeBaseKind.ResourceType);
    if (!resource || resource.type !== TypeBaseKind.ResourceType) {
      throw new Error("Expected an account resource");
    }

    function getObject(reference: TypeReference) {
      const type = types[reference.index];
      if (type.type !== TypeBaseKind.ObjectType) {
        throw new Error(`Expected an object at index ${reference.index}`);
      }
      return type;
    }

    const body = getObject(resource.body);
    expect(body.properties.properties.flags).toBe(ObjectTypePropertyFlags.Required);
    expect(body.properties.properties.description).toBe("Required account settings.");
    expect(body.properties.systemData.flags).toBe(ObjectTypePropertyFlags.ReadOnly);

    const properties = getObject(body.properties.properties.type).properties;
    expect(types[properties.locations.type.index]).toMatchObject({ minLength: 1, maxLength: 3 });
    expect(properties.databaseAccountOfferType.flags).toBe(ObjectTypePropertyFlags.Required);
    expect(properties.locations.flags).toBe(ObjectTypePropertyFlags.Required);
    expect(properties.status.flags).toBe(ObjectTypePropertyFlags.ReadOnly);
    expect(properties.password.flags).toBe(ObjectTypePropertyFlags.Required | ObjectTypePropertyFlags.WriteOnly);
    expect(types[properties.password.type.index]).toMatchObject({ type: TypeBaseKind.StringType, sensitive: true });

    const locations = types[properties.locations.type.index];
    if (locations.type !== TypeBaseKind.ArrayType) {
      throw new Error("Expected an array of locations");
    }
    const location = getObject(locations.itemType).properties;
    expect(location.locationName.flags).toBe(ObjectTypePropertyFlags.Required);
    expect(location.failoverPriority.flags).toBe(ObjectTypePropertyFlags.Required);
    expect(types[location.failoverPriority.type.index]).toMatchObject({ type: TypeBaseKind.IntegerType, minValue: 0 });
    expect(location.isZoneRedundant.flags).toBe(ObjectTypePropertyFlags.None);
    expect(location.endpoint.flags).toBe(ObjectTypePropertyFlags.ReadOnly);

    const nested = getObject(properties.nested.type);
    expect(nested.properties.value.flags).toBe(ObjectTypePropertyFlags.Required);
    expect(types[nested.properties.value.type.index]).toMatchObject({ type: TypeBaseKind.StringType, maxLength: 30 });
    expect(nested.properties.result.flags).toBe(ObjectTypePropertyFlags.ReadOnly);
    expect(nested.properties.next.type).toEqual(properties.nested.type);
    expect(getObject(properties.entries.type).additionalProperties).toEqual(properties.nested.type);
    const otherNested = getObject(properties.otherNested.type);
    expect(otherNested.properties.otherResult.flags).toBe(ObjectTypePropertyFlags.ReadOnly);
    expect(otherNested.properties.result).toBeUndefined();
    expect(nested.properties.otherResult).toBeUndefined();

    const polymorphic = types[properties.polymorphic.type.index];
    if (polymorphic.type !== TypeBaseKind.DiscriminatedObjectType) {
      throw new Error("Expected a discriminated object");
    }
    const variant = getObject(polymorphic.elements.shared).properties;
    expect(variant.value.flags).toBe(ObjectTypePropertyFlags.Required);
    expect(variant.result.flags).toBe(ObjectTypePropertyFlags.ReadOnly);
    expect(polymorphic.elements["response-only"]).toBeDefined();

    const registered = types.find((type) => type.type === TypeBaseKind.ResourceType && type.name.includes("/registeredAccounts@"));
    if (!registered || registered.type !== TypeBaseKind.ResourceType) {
      throw new Error("Expected a registered account resource");
    }
    expect(getObject(registered.body).properties.properties).toEqual(body.properties.properties);

    const shared = getObject(properties.shared.type).properties;
    expect(shared.value.flags).toBe(ObjectTypePropertyFlags.None);
    expect(shared.status.flags).toBe(ObjectTypePropertyFlags.ReadOnly);
  });

  it("marks properties omitted from a separate GET response model as write-only", async () => {
    const types = readTypesJson(await readFile(path.join(outputBaseDir, "bicep/separate-bodies/test.separatebodies/2024-01-01/types.json"), "utf8"));
    const resource = types.find((type) => type.type === TypeBaseKind.ResourceType && type.name === "Test.SeparateBodies/connections@2024-01-01");
    if (!resource || resource.type !== TypeBaseKind.ResourceType) {
      throw new Error("Expected a connection resource");
    }
    const body = types[resource.body.index];
    if (body.type !== TypeBaseKind.ObjectType) {
      throw new Error("Expected a connection body");
    }
    const properties = types[body.properties.properties.type.index];
    if (properties.type !== TypeBaseKind.DiscriminatedObjectType) {
      throw new Error("Expected discriminated connection properties");
    }
    expect(properties.baseProperties.target.flags).toBe(ObjectTypePropertyFlags.None);
    const apiKey = types[properties.elements.ApiKey.index];
    if (apiKey.type !== TypeBaseKind.ObjectType) {
      throw new Error("Expected an ApiKey connection variant");
    }
    expect(apiKey.properties.credentials.flags).toBe(ObjectTypePropertyFlags.WriteOnly);
  });
});

describe("scope validation tests", () => {
  it("emits singletons sharing a resource type as a discriminated union on name", async () => {
    const types = readTypesJson(await readFile(path.join(outputBaseDir, "bicep/discovery/test.discovery/2024-01-01/types.json"), "utf8"));
    const resource = types.find((type) => type.type === TypeBaseKind.ResourceType && type.name === "Test.Discovery/vaults/credentials@2024-01-01");
    if (!resource || resource.type !== TypeBaseKind.ResourceType) {
      throw new Error("Expected a credentials resource");
    }
    const body = types[resource.body.index];
    if (body.type !== TypeBaseKind.DiscriminatedObjectType) {
      throw new Error("Expected a discriminated object");
    }
    expect(body.discriminator).toBe("name");
    expect(Object.keys(body.elements).sort()).toEqual(["key", "password"]);
  });

  it("should generate modern scope properties (readableScopes/writableScopes)", async () => {
    // Find the generated types.json for Test.Rp1
    const typesJsonPath = path.join(outputBaseDir, "bicep/basic/test.rp1/2021-10-31/types.json");

    const typesContent = await readFile(typesJsonPath, "utf8");

    const typesData = JSON.parse(typesContent);
    const resourceTypes = typesData.filter(
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      (item: any) => item.$type === "ResourceType",
    );

    expect(resourceTypes.length).toBeGreaterThan(0);

    for (const resourceType of resourceTypes) {
      // Verify modern scope properties exist
      expect(resourceType).toHaveProperty("readableScopes");
      expect(resourceType).toHaveProperty("writableScopes");

      // Verify legacy properties are not present
      expect(resourceType).not.toHaveProperty("scopeType");
      expect(resourceType).not.toHaveProperty("readOnlyScopes");
      expect(resourceType).not.toHaveProperty("flags");

      // Verify scope values are numeric (ScopeType enum values)
      expect(typeof resourceType.readableScopes).toBe("number");
      expect(typeof resourceType.writableScopes).toBe("number");

      // Verify scope values are valid (not negative)
      expect(resourceType.readableScopes).toBeGreaterThanOrEqual(0);
      expect(resourceType.writableScopes).toBeGreaterThanOrEqual(0);
    }
  });

  it("should handle specific scope scenarios correctly", async () => {
    const typesJsonPath = path.join(outputBaseDir, "bicep/basic/test.rp1/2021-10-31/types.json");

    const typesContent = await readFile(typesJsonPath, "utf8");

    const typesData = JSON.parse(typesContent);
    const resourceTypes = typesData.filter(
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      (item: any) => item.$type === "ResourceType",
    );

    // GET + PUT (Read Write) Resource at ResourceGroup scope
    const testType1 = resourceTypes.find(
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      (rt: any) => rt.name === "Test.Rp1/testType1@2021-10-31",
    );
    expect(testType1).toBeDefined();
    expect(testType1.readableScopes).toBe(8); // ScopeType.ResourceGroup
    expect(testType1.writableScopes).toBe(8); // ScopeType.ResourceGroup

    // GET Only (Read Only) Resource
    const readOnlyType = resourceTypes.find(
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      (rt: any) => rt.name === "Test.Rp1/readOnlyTestType@2021-10-31",
    );
    expect(readOnlyType).toBeDefined();
    expect(readOnlyType.readableScopes).toBe(8); // ScopeType.ResourceGroup
    expect(readOnlyType.writableScopes).toBe(0); // ScopeType.None

    // PUT Only (Write Only) Resource
    const writeOnlyType = resourceTypes.find(
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      (rt: any) => rt.name === "Test.Rp1/writeOnlyTestType@2021-10-31",
    );
    expect(writeOnlyType).toBeDefined();
    expect(writeOnlyType.readableScopes).toBe(0); // ScopeType.None
    expect(writeOnlyType.writableScopes).toBe(8); // ScopeType.ResourceGroup

    // Tenant Scope Resource
    const tenantScopeType = resourceTypes.find(
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      (rt: any) => rt.name === "Test.Rp1/tenantScopeType@2021-10-31",
    );
    expect(tenantScopeType).toBeDefined();
    expect(tenantScopeType.readableScopes).toBe(1); // ScopeType.Tenant
    expect(tenantScopeType.writableScopes).toBe(1); // ScopeType.Tenant

    // Subscription Scope Resource
    const subscriptionScopeType = resourceTypes.find(
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      (rt: any) => rt.name === "Test.Rp1/subscriptionScopeType@2021-10-31",
    );
    expect(subscriptionScopeType).toBeDefined();
    expect(subscriptionScopeType.readableScopes).toBe(4); // ScopeType.Subscription
    expect(subscriptionScopeType.writableScopes).toBe(4); // ScopeType.Subscription
  });

  it("should validate types.md contains modern scope documentation", async () => {
    const typesMdPath = path.join(outputBaseDir, "bicep/basic/test.rp1/2021-10-31/types.md");

    const typesContent = await readFile(typesMdPath, "utf8");

    // Verify modern scope format is used
    expect(typesContent).toMatch(/\* \*\*Readable Scope\(s\)\*\*:/);
    expect(typesContent).toMatch(/\* \*\*Writable Scope\(s\)\*\*:/);

    // Verify legacy scope format is not used
    expect(typesContent).not.toMatch(/\* \*\*Valid Scope\(s\)\*\*:/);
  });
});

describe("output structure tests", () => {
  it("should generate expected basic output files", async () => {
    const baseDir = path.join(outputBaseDir, "bicep/basic/test.rp1/2021-10-31");

    // types.json should exist and be valid JSON
    const typesJson = await readFile(path.join(baseDir, "types.json"), "utf-8");
    const parsed = JSON.parse(typesJson);
    expect(Array.isArray(parsed)).toBe(true);
    expect(parsed.length).toBeGreaterThan(0);

    // types.md should exist and have content
    const typesMd = await readFile(path.join(baseDir, "types.md"), "utf-8");
    expect(typesMd.length).toBeGreaterThan(0);
    expect(typesMd).toContain("Test.Rp1");
  });

  it("should generate expected firewalls output files", async () => {
    const baseDir = path.join(outputBaseDir, "bicep/firewalls/microsoft.network/2021-08-01");

    // types.json should exist and be valid JSON
    const typesJson = await readFile(path.join(baseDir, "types.json"), "utf-8");
    const parsed = JSON.parse(typesJson);
    expect(Array.isArray(parsed)).toBe(true);
    expect(parsed.length).toBeGreaterThan(0);

    // types.md should exist and have content
    const typesMd = await readFile(path.join(baseDir, "types.md"), "utf-8");
    expect(typesMd.length).toBeGreaterThan(0);
    expect(typesMd).toContain("Microsoft.Network");

    // Should have firewall and firewall policy resource types
    const resourceTypes = parsed.filter(
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      (item: any) => item.$type === "ResourceType",
    );
    expect(resourceTypes.length).toBeGreaterThanOrEqual(2);
  });

  it("should preserve TypeSpec metadata and custom resource routes", async () => {
    const typesMdPath = path.join(outputBaseDir, "bicep/edge-cases/test.edgecases/2024-01-01/types.md");
    const typesMd = await readFile(typesMdPath, "utf-8");

    expect(typesMd).toContain("## Resource Test.EdgeCases/parents/customRouteResources@2024-01-01");
    expect(typesMd).toContain("## Resource Test.EdgeCases/alternateParents/customRouteResources@2024-01-01");
    const allScopes = "Tenant, ManagementGroup, Subscription, ResourceGroup, Extension";
    expect(typesMd).toContain(`## Resource Test.EdgeCases/extensionTestResources@2024-01-01\n* **Readable Scope(s)**: ${allScopes}\n* **Writable Scope(s)**: ${allScopes}`);
    expect(typesMd).toContain("**kind**: 'first-value' (Required)");
    expect(typesMd).toContain("**kind**: 'second-value' (Required)");
    expect(typesMd).toContain("**password**: string {sensitive}");
    expect(typesMd).toContain("**firstValue**: string");
    expect(typesMd).toContain("**secondValue**: string");
    expect(typesMd).toContain("## Shared");
    expect(typesMd).toContain("## Test.EdgeCases.SecondModels.Shared");
    expect(typesMd).toContain("**numericKind**: int");
    expect(typesMd).toContain("## NamespaceEndpoint\n### Properties\n* **hostName**: string: The endpoint host name.\n* **name**: string: Settable name.\n");
    expect(typesMd).toContain('A description containing an escaped "quoted value".');
    expect(typesMd).not.toContain('\\"quoted value\\"');
  });

  it("should treat properties of resources created with a bodyless PUT as read-only", async () => {
    const typesMdPath = path.join(outputBaseDir, "bicep/edge-cases/test.edgecases/2024-01-01/types.md");
    const typesMd = await readFile(typesMdPath, "utf-8");

    const snapshotsSection = typesMd.split("## Resource Test.EdgeCases/Namespaces/snapshots@2024-01-01")[1]?.split("\n## ")[0];
    expect(snapshotsSection).toContain("* **Writable Scope(s)**: ResourceGroup");
    expect(snapshotsSection).toContain("* **properties**: [SnapshotProperties](#snapshotproperties) (ReadOnly)");
  });

  it("should not apply a parent's PUT scopes to a constant-name child without a PUT", async () => {
    const typesMdPath = path.join(outputBaseDir, "bicep/edge-cases/test.edgecases/2024-01-01/types.md");
    const typesMd = await readFile(typesMdPath, "utf-8");

    const limitsSection = typesMd.split("## Resource Test.EdgeCases/Namespaces/limits@2024-01-01")[1]?.split("\n## ")[0];
    expect(limitsSection).toContain("* **Writable Scope(s)**: None");
    expect(limitsSection).toContain("* **properties**: [LimitProperties](#limitproperties) (ReadOnly)");
  });
});
