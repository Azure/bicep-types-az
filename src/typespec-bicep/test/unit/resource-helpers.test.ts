// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { describe, expect, it } from "vitest";
import { All, ScopeType } from "@azure/bicep-types";
import type { Enum, Type } from "@typespec/compiler";
import type { HttpOperation } from "@typespec/http";
import type { ArmResourceDetails } from "@azure-tools/typespec-azure-resource-manager";
import type { ArmResourceKind } from "@azure-tools/typespec-azure-resource-manager";
import {
  getActionNameFromPath,
  getActionTypeSegmentsFromPath,
  getDefaultScopeFromKind,
  getFullyQualifiedType,
  getNestedActionTypeSegments,
  getProviderNamespaceFromPath,
  getResolvedTypeSegments,
  getScopeFromPath,
  getTypeSegmentsFromPath,
  isConstantNameInstancePath,
  isProviderOrResourceActionPath,
  isResourceGroupPath,
  isResourceInstancePath,
  expandParameterizedSegments,
  getExpandedTypeSegmentsFromPath,
  extractEnumValues,
} from "../../src/resource-helpers.js";

function createEnumType(members: Array<{ name: string; value?: string }>): Type {
  return {
    kind: "Enum",
    members: new Map(members.map((member) => [member.name, member])),
  } as unknown as Enum;
}

function createResourceWithParameter(parameterName: string, parameterType: Type): ArmResourceDetails {
  return {
    operations: {
      lifecycle: {
        read: {
          httpOperation: {
            parameters: {
              parameters: [{ param: { name: parameterName, type: parameterType } }],
            },
          },
        },
      },
      actions: {},
      lists: {},
    },
  } as unknown as ArmResourceDetails;
}

function createUnionType(variants: Type[]): Type {
  return {
    kind: "Union",
    variants: new Map(variants.map((type, index) => [String(index), { type }])),
  } as unknown as Type;
}

function createStringType(value: string): Type {
  return { kind: "String", value } as unknown as Type;
}

function createEnumMemberType(name: string, value?: string): Type {
  return { kind: "EnumMember", name, value } as unknown as Type;
}

describe("extractEnumValues", () => {
  it("extracts explicit and implicit enum values", () => {
    expect(
      extractEnumValues(
        createEnumType([
          { name: "Primary", value: "primary-value" },
          { name: "Secondary" },
        ]),
      ),
    ).toEqual(["primary-value", "Secondary"]);
  });

  it("extracts string and enum-member union values", () => {
    expect(
      extractEnumValues(
        createUnionType([createStringType("literal"), createEnumMemberType("Named", "named-value")]),
      ),
    ).toEqual(["literal", "named-value"]);
  });

  it("ignores unsupported union variants and returns undefined when none are supported", () => {
    expect(extractEnumValues(createUnionType([{ kind: "Number" } as unknown as Type]))).toBeUndefined();
    expect(extractEnumValues({ kind: "String" } as unknown as Type)).toBeUndefined();
  });
});

describe("expandParameterizedSegments", () => {
  it("expands enum path parameters", () => {
    const resource = createResourceWithParameter(
      "recordType",
      createEnumType([
        { name: "A", value: "A" },
        { name: "AAAA", value: "AAAA" },
      ]),
    );

    expect(expandParameterizedSegments(["dnsZones", "{recordType}"], resource)).toEqual([
      ["dnsZones", "A"],
      ["dnsZones", "AAAA"],
    ]);
  });

  it("expands multiple parameters as a cartesian product", () => {
    const resource = {
      operations: {
        lifecycle: {
          read: {
            httpOperation: {
              parameters: {
                parameters: [
                  { param: { name: "recordType", type: createUnionType([createStringType("A"), createStringType("AAAA")]) } },
                  { param: { name: "recordClass", type: createEnumType([{ name: "Internet", value: "IN" }, { name: "Chaos", value: "CH" }]) } },
                ],
              },
            },
          },
        },
        actions: {},
        lists: {},
      },
    } as unknown as ArmResourceDetails;

    expect(expandParameterizedSegments(["dnsZones", "{recordType}", "{recordClass}"], resource)).toEqual([
      ["dnsZones", "A", "IN"],
      ["dnsZones", "A", "CH"],
      ["dnsZones", "AAAA", "IN"],
      ["dnsZones", "AAAA", "CH"],
    ]);
  });

  it("preserves unresolved parameters and non-parameter segments", () => {
    const resource = createResourceWithParameter("recordType", { kind: "String" } as unknown as Type);

    expect(expandParameterizedSegments(["dnsZones", "{recordType}"], resource)).toEqual([["dnsZones", "{recordType}"]]);
    expect(expandParameterizedSegments(["dnsZones"], resource)).toEqual([["dnsZones"]]);
  });
});

describe("getExpandedTypeSegmentsFromPath", () => {
  const createOperation = (path: string, type: Type) =>
    ({ path, parameters: { parameters: [{ param: { name: "recordType", type } }] } }) as unknown as HttpOperation;
  const recordType = createEnumType([{ name: "A", value: "A" }, { name: "TXT", value: "TXT" }]);
  const zonePath = "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/privateDnsZones/{zoneName}";

  it("expands a parameterized resource type from the route's own parameters", () => {
    expect(getExpandedTypeSegmentsFromPath(createOperation(`${zonePath}/{recordType}/{recordSetName}`, recordType))).toEqual([
      ["privateDnsZones", "A"],
      ["privateDnsZones", "TXT"],
    ]);
  });

  it("returns the literal type segments unchanged", () => {
    expect(getExpandedTypeSegmentsFromPath(createOperation(zonePath, recordType))).toEqual([["privateDnsZones"]]);
  });

  it("ignores list routes ending in the type parameter and types without known values", () => {
    expect(getExpandedTypeSegmentsFromPath(createOperation(`${zonePath}/{recordType}`, recordType))).toEqual([]);
    expect(getExpandedTypeSegmentsFromPath(createOperation(`${zonePath}/{recordType}/{recordSetName}`, { kind: "String" } as unknown as Type))).toEqual([]);
    expect(getExpandedTypeSegmentsFromPath(createOperation("/subscriptions/{subscriptionId}", recordType))).toEqual([]);
  });
});

describe("getScopeFromPath", () => {
  it.each([
    ["/providers/Microsoft.Management/managementGroups/{managementGroupId}/providers/Microsoft.Authorization/roleDefinitions/{roleDefinitionId}", ScopeType.ManagementGroup],
    ["/providers/Microsoft.Management/managementGroups/{managementGroupId}", ScopeType.Tenant],
    ["/providers/Microsoft.Management/managementGroups/{managementGroupId}/descendants/{name}", ScopeType.Tenant],
    ["/providers/Microsoft.Management/managementGroups/{managementGroupId}/providers/Microsoft.Foo/bars/{bar}/providers/Microsoft.Bar/baz/{baz}", ScopeType.Extension],
    ["/providers/Microsoft.Billing/billingAccounts/{name}/providers/Microsoft.BillingBenefits/catalogGroups/{group}", ScopeType.Extension],
    ["/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Storage/storageAccounts/{accountName}", ScopeType.ResourceGroup],
    [
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Storage/storageAccounts/{accountName}/providers/Microsoft.Security/assessments/{name}",
      ScopeType.Extension,
    ],
    ["/subscriptions/{subscriptionId}/providers/Microsoft.Authorization/roleDefinitions/{roleDefinitionId}", ScopeType.Subscription],
    ["/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}", ScopeType.Subscription],
    ["/providers/Microsoft.Authorization/roleDefinitions/{roleDefinitionId}", ScopeType.Tenant],
    ["{scope}/providers/Microsoft.Authorization/roleAssignments/{roleAssignmentId}", All],
    ["/{resourceUri}/providers/Microsoft.Authorization/roleAssignments/{roleAssignmentId}", All],
    ["/{scope}/providers/Microsoft.Foo/bars/{bar}/providers/Microsoft.Bar/baz/{baz}", ScopeType.Extension],
    ["/unexpected/path", ScopeType.ResourceGroup],
  ])("returns %s for %s", (path, expectedScope) => {
    expect(getScopeFromPath(path)).toBe(expectedScope);
  });
});

describe("resource path helpers", () => {
  it.each([
    ["/subscriptions/{subscriptionId}/providers/Microsoft.Network/virtualNetworks/{virtualNetworkName}", true],
    ["/subscriptions/{subscriptionId}/providers/Microsoft.Network/virtualNetworks", false],
    ["/subscriptions/{subscriptionId}/providers/Microsoft.Network/virtualNetworks/{virtualNetworkName}/subnets/{subnetName}", true],
  ])("identifies resource instance paths: %s", (path, expected) => {
    expect(isResourceInstancePath(path)).toBe(expected);
  });

  it.each([
    ["/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/customers/{customerName}/policies/default", true],
    ["/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/customers/{customerName}/policies/{policyName}", false],
    ["/subscriptions/{subscriptionId}/providers/Microsoft.Foo/bars/{barName}/restart", false],
    ["/subscriptions/{subscriptionId}/providers/Microsoft.Foo/{barType}/default", false],
  ])("identifies constant-name instance paths: %s", (path, expected) => {
    expect(isConstantNameInstancePath(path)).toBe(expected);
  });

  it.each([
    ["/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}", true],
    ["/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Storage/storageAccounts/{name}", false],
  ])("identifies resource group paths: %s", (path, expected) => {
    expect(isResourceGroupPath(path)).toBe(expected);
  });

  it.each([
    ["/subscriptions/{subscriptionId}/providers/Microsoft.Network/virtualNetworks/{virtualNetworkName}", ["virtualNetworks"]],
    ["/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualNetworks/{virtualNetworkName}/subnets/{subnetName}", ["virtualNetworks", "subnets"]],
    ["/providers/Microsoft.Billing/billingAccounts/{name}/providers/Microsoft.BillingBenefits/catalogGroups/{group}", ["catalogGroups"]],
    ["/subscriptions/{subscriptionId}", undefined],
    ["/invalid/path", undefined],
  ])("extracts type segments from %s", (path, expectedSegments) => {
    expect(getTypeSegmentsFromPath(path)).toEqual(expectedSegments);
  });

  it.each([
    ["/subscriptions/{subscriptionId}/providers/Microsoft.Fabric/checkNameAvailability", []],
    ["/subscriptions/{subscriptionId}/providers/Microsoft.Fabric/locations/{location}/checkNameAvailability", ["locations"]],
    ["/providers/Microsoft.Management/managementGroups/{mgId}/providers/Microsoft.Fabric/locations/{location}/checkNameAvailability", ["locations"]],
    ["/invalid/path", []],
  ])("extracts action parent type segments from %s", (path, expectedSegments) => {
    expect(getActionTypeSegmentsFromPath(path)).toEqual(expectedSegments);
  });

  it.each([
    ["/subscriptions/{subscriptionId}/providers/Microsoft.Fabric/checkNameAvailability", "checkNameAvailability"],
    ["/subscriptions/{subscriptionId}/providers/Microsoft.Fabric/workspaces/{name}", undefined],
  ])("extracts action name from %s", (path, expected) => {
    expect(getActionNameFromPath(path)).toBe(expected);
  });

  it.each([
    ["/subscriptions/{subscriptionId}/providers/Microsoft.Capacity/checkNameAvailability", "Microsoft.Capacity"],
    ["/providers/Microsoft.Billing/billingAccounts/{name}/providers/Microsoft.BillingBenefits/catalogGroups/{group}", "Microsoft.BillingBenefits"],
    ["/subscriptions/{subscriptionId}/providers/{resourceProviderNamespace}/register", undefined],
  ])("extracts provider namespace from %s", (path, expected) => {
    expect(getProviderNamespaceFromPath(path)).toBe(expected);
  });

  it.each([
    ["/subscriptions/{subscriptionId}/providers/Microsoft.Test/checkNameAvailability", true],
    ["/subscriptions/{subscriptionId}/providers/Microsoft.Test/accounts/{name}/listKeys", true],
    ["/subscriptions/{subscriptionId}/providers/Microsoft.Test/jobs/export", false],
    ["/subscriptions/{subscriptionId}/providers/{namespace}/register", false],
  ])("identifies provider or resource action paths: %s", (path, expected) => {
    expect(isProviderOrResourceActionPath(path)).toBe(expected);
  });

  it("extracts nested action type segments", () => {
    expect(
      getNestedActionTypeSegments(
        "/providers/Microsoft.Marketplace/privateStores/{privateStoreId}",
        "/providers/Microsoft.Marketplace/privateStores/{privateStoreId}/offers/{offerId}/acknowledgeNotification",
      ),
    ).toEqual(["offers"]);
    expect(
      getNestedActionTypeSegments(
        "/providers/Microsoft.Marketplace/privateStores/{privateStoreId}",
        "/providers/Microsoft.Marketplace/privateStores/{privateStoreId}/deltaModels/getStatus",
      ),
    ).toEqual([]);
  });

  it.each([
    [["virtualNetworks"], "virtualNetworks", undefined, ["virtualNetworks"]],
    [["virtualNetworks"], "VirtualNetworks", undefined, ["virtualNetworks"]],
    [["virtualNetworks", "subnets"], undefined, undefined, ["virtualNetworks", "subnets"]],
    [[], undefined, "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}", ["resourceGroups"]],
  ])("normalizes resolved segments %j with collection %s", (resolvedTypes, collectionName, instancePath, expectedSegments) => {
    expect(getResolvedTypeSegments(resolvedTypes, collectionName, instancePath)).toEqual(expectedSegments);
  });
});

describe("resource descriptor helpers", () => {
  it("builds a fully qualified resource type", () => {
    expect(
      getFullyQualifiedType({
        namespace: "Microsoft.Network",
        typeSegments: ["virtualNetworks", "subnets"],
        apiVersion: "2024-01-01",
        readableScopes: ScopeType.ResourceGroup,
        writableScopes: ScopeType.ResourceGroup,
      }),
    ).toBe("Microsoft.Network/virtualNetworks/subnets");
  });

  it.each<[ArmResourceKind | "legacy" | "legacy-extension", ScopeType]>([
    ["Extension", ScopeType.Extension],
    ["legacy-extension", ScopeType.ResourceGroup],
    ["Proxy", ScopeType.ResourceGroup],
  ])("gets the default scope for %s resources", (kind, expectedScope) => {
    expect(getDefaultScopeFromKind(kind)).toBe(expectedScope);
  });
});