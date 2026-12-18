// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

// Integration test spec for a tenant singleton resource whose operations
// override the base parameters (e.g. Microsoft.Security/sensitivitySettings).

import "@typespec/http";
import "@typespec/rest";
import "@typespec/openapi";
import "@azure-tools/typespec-azure-core";
import "@azure-tools/typespec-azure-resource-manager";

using TypeSpec.Http;
using TypeSpec.Rest;
using Azure.Core;
using Azure.ResourceManager;

@armProviderNamespace
@service(#{
  title: "Test.TenantSingleton",
})
@doc("Test.TenantSingleton spec for integration testing tenant singleton scopes")
namespace Test.TenantSingleton;

/** API Versions */
enum Versions {
  @doc("2024-01-01")
  `2024-01-01`,
}

interface Operations extends Azure.ResourceManager.Operations {}

model SettingProperties {
  value?: string;
}

model SettingRequest {
  value?: string;
}

model SettingList {
  value?: Setting[];
}

/** A tenant singleton setting */
@singleton("current")
@tenantResource
model Setting is ProxyResource<SettingProperties> {
  ...ResourceNameParameter<
    Resource = Setting,
    KeyName = "setting",
    SegmentName = "settings",
    NamePattern = ""
  >;
}

@armResourceOperations(#{ omitTags: true })
interface Settings {
  get is ArmResourceRead<
    Setting,
    BaseParameters = Azure.ResourceManager.Foundations.TenantBaseParameters
  >;

  createOrUpdate is Azure.ResourceManager.Legacy.CreateOrUpdateSync<
    Setting,
    Request = SettingRequest,
    BaseParameters = Azure.ResourceManager.Foundations.TenantBaseParameters,
    Response = ArmResourceUpdatedResponse<Setting>
  >;

  list is Azure.ResourceManager.Legacy.ArmListSinglePageByParent<
    Setting,
    BaseParameters = Azure.ResourceManager.Foundations.TenantBaseParameters,
    Response = ArmResponse<SettingList>
  >;
}
