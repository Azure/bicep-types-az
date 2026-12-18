// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

// Integration test spec for actions declared through legacy / back-compat patterns:
//   Provider actions whose route segment differs from the operation name
//   Provider actions declared as standalone operations
//   Custom-route POST operations without ARM resource metadata
//   POST actions declared as createOrUpdate (should not make the resource writable)
//   Actions on resource sub-paths that are not resources themselves
//   Resources exposed at multiple tenant-rooted extension paths with path-specific actions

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
  title: "Test.LegacyActions",
})
namespace Test.LegacyActions;

/** API Versions */
enum Versions {
  `2024-01-01`,
}

model ClusterProperties {
  value?: string;
}

model Cluster is TrackedResource<ClusterProperties> {
  @key("clusterName")
  @segment("clusters")
  @path
  name: string;
}

model PerimeterConfigurationProperties {
  @visibility(Lifecycle.Read)
  state?: string;
}

@parentResource(Cluster)
model PerimeterConfiguration is ProxyResource<PerimeterConfigurationProperties> {
  @key("perimeterConfigurationName")
  @segment("perimeterConfigurations")
  @path
  name: string;
}

model LabProperties {
  displayName?: string;
}

model Lab is ProxyResource<LabProperties> {
  @key("labName")
  @segment("labs")
  @path
  @visibility(Lifecycle.Read)
  name: string;
}

model ActionRequest {
  value?: string;
}

model ActionResponse {
  result?: string;
}

enum RoleName {
  workernode,
}

interface Operations extends Azure.ResourceManager.Operations {}

#suppress "@azure-tools/typespec-azure-core/no-legacy-usage" "Legacy action regression coverage"
alias AccountLabOps = Azure.ResourceManager.Legacy.ExtensionOperations<
  {
    ...ApiVersionParameter;

    @path
    @segment("providers")
    @key
    billingProviderNamespace: "Test.Billing";

    @path
    @segment("accounts")
    @key
    accountName: string;

    ...Azure.ResourceManager.Legacy.Provider;
  },
  {},
  {
    @path
    @segment("labs")
    @key
    lab: "default";
  }
>;

#suppress "@azure-tools/typespec-azure-core/no-legacy-usage" "Legacy action regression coverage"
alias SectionLabOps = Azure.ResourceManager.Legacy.ExtensionOperations<
  {
    ...ApiVersionParameter;

    @path
    @segment("providers")
    @key
    billingProviderNamespace: "Test.Billing";

    @path
    @segment("accounts")
    @key
    accountName: string;

    @path
    @segment("sections")
    @key
    sectionName: string;

    ...Azure.ResourceManager.Legacy.Provider;
  },
  {},
  {
    @path
    @segment("labs")
    @key
    lab: "default";
  }
>;

@armResourceOperations
interface Labs {
  getByAccount is AccountLabOps.Read<Lab>;
  get is SectionLabOps.Read<Lab>;
  createOrUpdate is SectionLabOps.CreateOrUpdateSync<Lab>;

  @action("generateCode")
  generateCode is SectionLabOps.ActionSync<Lab, ActionRequest, ArmResponse<ActionResponse>>;
}

@armResourceOperations
interface Clusters {
  get is ArmResourceRead<Cluster>;
  createOrUpdate is ArmResourceCreateOrReplaceAsync<Cluster>;

  resize is ArmResourceActionAsyncBase<
    Cluster,
    ActionRequest,
    OkResponse | ArmAcceptedLroResponse,
    Azure.ResourceManager.Foundations.DefaultBaseParameters<Cluster>,
    Parameters = {
      @path
      @segment("roles")
      @key
      roleName: RoleName;
    }
  >;
}

@armResourceOperations
interface PerimeterConfigurations {
  get is ArmResourceRead<PerimeterConfiguration>;

  @post
  @action("reconcile")
  createOrUpdate is Azure.ResourceManager.Legacy.CreateOrReplaceAsync<PerimeterConfiguration, void, Response = OkResponse | ArmAcceptedLroResponse>;
}

interface ProviderActions {
  @autoRoute
  @action("getOrganizationKey")
  getKey is ArmProviderActionSync<
    Request = ActionRequest,
    Response = ActionResponse,
    Scope = SubscriptionActionScope
  >;
}

@autoRoute
op redeemCode is ArmProviderActionSync<Request = ActionRequest, Response = ActionResponse>;

interface CustomRouteActions {
  @route("/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Test.LegacyActions/clusters/{clusterName}/restore")
  @post
  restoreCluster(
    ...ApiVersionParameter,
    ...SubscriptionIdParameter,
    ...ResourceGroupParameter,
    @path clusterName: string,
    @bodyRoot body: ActionRequest,
  ): ArmResponse<ActionResponse> | ErrorResponse;
}
