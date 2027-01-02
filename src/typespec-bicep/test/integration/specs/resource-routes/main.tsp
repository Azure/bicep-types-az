// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

// Integration test spec for resources and actions exposed through routes
// that don't map one-to-one onto an ARM resource model:
//   Actions declared on a second operations interface with a different key name
//   Actions on child routes and nested non-resource paths
//   Provider-level actions declared against a resource
//   Read-only nested instance routes (e.g. ".../versions/{version}")
//   PUT routes whose body isn't an ARM resource model
//   The same resource type exposed by two models at different scopes
//   Instance routes with the resource type as an enum path parameter, declared through LegacyOperations
//   Instance routes under a parent whose type is an enum path parameter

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
  title: "Test.ResourceRoutes",
})
@doc("Test.ResourceRoutes spec for integration testing resource route discovery")
namespace Test.ResourceRoutes;

/** API Versions */
enum Versions {
  @doc("2024-01-01")
  `2024-01-01`,
}

interface Operations extends Azure.ResourceManager.Operations {}

model ActionPayload {
  value?: string;
}

// ============================================================
// Hub with actions on alternative and nested routes
// ============================================================

model HubProperties {
  description?: string;
}

model Hub is TrackedResource<HubProperties> {
  ...ResourceNameParameter<Hub, KeyName = "hubName", SegmentName = "hubs">;
}

@armResourceOperations
interface Hubs {
  get is ArmResourceRead<Hub>;
  createOrUpdate is ArmResourceCreateOrReplaceAsync<Hub>;
  validate is ArmResourceActionSync<Hub, ActionPayload, ActionPayload>;
}

alias HubLegacyOps = Azure.ResourceManager.Legacy.LegacyOperations<
  {
    ...ApiVersionParameter;
    ...SubscriptionIdParameter;
    ...ResourceGroupParameter;
    ...Azure.ResourceManager.Legacy.Provider;
  },
  {
    @path
    @segment("hubs")
    @key
    resourceName: string;
  }
>;

alias HubKeyOps = Azure.ResourceManager.Legacy.LegacyOperations<
  {
    ...ApiVersionParameter;
    ...SubscriptionIdParameter;
    ...ResourceGroupParameter;
    ...Azure.ResourceManager.Legacy.Provider;

    @path
    @segment("hubs")
    @key
    resourceName: string;
  },
  {
    @path
    @segment("hubKeys")
    @key
    keyName: string;
  }
>;

@armResourceOperations
interface HubLegacyActions {
  exportData is HubLegacyOps.ActionSync<Hub, ActionPayload, ActionPayload>;
  listKeys is HubKeyOps.ActionSync<Hub, void, ActionPayload>;
}

#suppress "@azure-tools/typespec-azure-resource-manager/arm-resource-interface-requires-decorator" "Nested action route regression coverage"
#suppress "@azure-tools/typespec-azure-core/use-standard-operations" "Nested action route regression coverage"
interface HubRoutingOperations {
  @route("/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Test.ResourceRoutes/hubs/{hubName}/routing/routes/testAll")
  @post
  @armResourceAction(Hub)
  testAll(
    ...ApiVersionParameter,
    ...SubscriptionIdParameter,
    ...ResourceGroupParameter,
    @path hubName: string,
    @bodyRoot body: ActionPayload,
  ): ArmResponse<ActionPayload> | ErrorResponse;
}

// ============================================================
// Provider-level action declared against a resource
// ============================================================

alias SubscriptionProviderOps = Azure.ResourceManager.Legacy.ExtensionOperations<
  {
    ...ApiVersionParameter;
    ...SubscriptionIdParameter;
    ...Azure.ResourceManager.Legacy.Provider;
  },
  {},
  {}
>;

#suppress "@azure-tools/typespec-azure-resource-manager/arm-resource-interface-requires-decorator" "Provider action regression coverage"
interface HubProviderOperations {
  @autoRoute
  @action("validateHub")
  validateHub is SubscriptionProviderOps.ActionSync<Hub, Request = Hub, Response = ArmResponse<Hub>>;
}

// ============================================================
// Read-only nested instance route returning the parent's child model
// ============================================================

model CertificateProperties {
  thumbprint?: string;
}

@parentResource(Hub)
model Certificate is ProxyResource<CertificateProperties> {
  ...ResourceNameParameter<Certificate, KeyName = "certificateName", SegmentName = "certificates">;
}

@armResourceOperations
interface Certificates {
  get is ArmResourceRead<Certificate>;
  createOrUpdate is ArmResourceCreateOrReplaceSync<Certificate>;
}

@armResourceOperations
interface CertificateVersionOps
  extends Azure.ResourceManager.Legacy.LegacyOperations<
      {
        ...ApiVersionParameter,
        ...SubscriptionIdParameter,
        ...ResourceGroupParameter,
        ...Azure.ResourceManager.Legacy.Provider,

        @path
        @segment("hubs")
        @key
        hubName: string,

        @path
        @segment("certificates")
        @key
        certificateName: string,
      },
      {
        @path
        @segment("versions")
        @key
        @pattern("^[a-f0-9]{32}$")
        certificateVersion: string,
      }
    > {}

@armResourceOperations
interface CertificateVersions {
  getVersion is CertificateVersionOps.Read<Certificate>;
}

// ============================================================
// PUT route whose body isn't an ARM resource model
// ============================================================

union PolicyUpdateKind {
  string,
  Add: "add",
  Remove: "remove",
}

model PolicyParameters {
  @visibility(Lifecycle.Read)
  id?: string;

  @visibility(Lifecycle.Read)
  name?: string;

  @visibility(Lifecycle.Read)
  type?: string;

  properties: PolicyProperties;
}

model PolicyProperties {
  objectId: string;
}

alias PolicyOps = Azure.ResourceManager.Legacy.RoutedOperations<
  {
    ...ApiVersionParameter;
    ...SubscriptionIdParameter;
    ...ResourceGroupParameter;

    @path
    @segment("hubs")
    @key
    hubName: string;
  },
  {
    @path
    @segment("policies")
    operationKind: PolicyUpdateKind;
  },
  ResourceRoute = #{
    route: "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Test.ResourceRoutes/hubs/{hubName}/policies/{operationKind}",
  }
>;

@armResourceOperations(#{ allowStaticRoutes: true })
interface HubPolicies {
  #suppress "@azure-tools/typespec-azure-resource-manager/arm-resource-operation-response" "Non-resource PUT regression coverage"
  @put
  @route("/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Test.ResourceRoutes/hubs/{hubName}/policies/{operationKind}")
  updatePolicy is PolicyOps.ActionSync<
    Hub,
    Request = PolicyParameters,
    Response = ArmResponse<PolicyParameters>
  >;
}

// ============================================================
// Same resource type exposed by two models at different scopes
// ============================================================

model ExtensionVersionProperties {
  @visibility(Lifecycle.Read)
  version?: string;
}

model ExtensionVersionPropertiesV2 extends ExtensionVersionProperties {
  @visibility(Lifecycle.Read)
  architecture?: string;
}

@subscriptionResource
@parentResource(SubscriptionLocationResource)
model ExtensionVersion is ProxyResource<ExtensionVersionProperties> {
  ...ResourceNameParameter<ExtensionVersion, KeyName = "version", SegmentName = "versions", NamePattern = "">;
}

@tenantResource
@parentResource(TenantLocationResource)
model ExtensionVersionV2 is ProxyResource<ExtensionVersionPropertiesV2> {
  ...ResourceNameParameter<ExtensionVersionV2, KeyName = "version", SegmentName = "versions", NamePattern = "">;
}

alias ExtensionVersionOps = Azure.ResourceManager.Legacy.ExtensionOperations<
  {
    ...ApiVersionParameter;
    ...SubscriptionIdParameter;
    ...Azure.ResourceManager.Legacy.Provider;

    @path
    @segment("locations")
    @key("location")
    location: Azure.Core.azureLocation;
  },
  {},
  {
    @path
    @segment("versions")
    @key
    version: string;
  }
>;

alias ExtensionVersionV2Ops = Azure.ResourceManager.Legacy.ExtensionOperations<
  {
    ...ApiVersionParameter;
    ...Azure.ResourceManager.Legacy.Provider;

    @path
    @segment("locations")
    @key("location")
    location: Azure.Core.azureLocation;
  },
  {},
  {
    @path
    @segment("versions")
    @key
    version: string;
  }
>;

@armResourceOperations
interface ExtensionVersions {
  get is ExtensionVersionOps.Read<ExtensionVersion>;
}

@armResourceOperations
interface ExtensionVersionV2s {
  get is ExtensionVersionV2Ops.Read<ExtensionVersionV2>;
}

// A child resource read through its own route but written by a PUT action on its parent
// whose path ends in a constant resource name (e.g. ".../customers/{name}/policies/default").
@doc("Policy owner.")
model PolicyOwner is TrackedResource<ActionPayload> {
  ...ResourceNameParameter<PolicyOwner, KeyName = "ownerName", SegmentName = "policyOwners", NamePattern = "">;
}

@doc("Owner policy.")
@parentResource(PolicyOwner)
model OwnerPolicy is ProxyResource<ActionPayload> {
  ...ResourceNameParameter<OwnerPolicy, KeyName = "policyName", SegmentName = "policies", NamePattern = "">;
}

@armResourceOperations
interface PolicyOwners {
  get is ArmResourceRead<PolicyOwner>;
  createOrUpdate is ArmResourceCreateOrReplaceSync<PolicyOwner>;

  @put
  @action("policies/default")
  setPolicy is ArmResourceActionSync<PolicyOwner, OwnerPolicy, ArmResponse<OwnerPolicy>>;
}

@armResourceOperations
interface OwnerPolicies {
  get is ArmResourceRead<OwnerPolicy>;
}

// ============================================================
// Read projection on an alternate route whose actions reference the original model
// ============================================================

model GadgetProperties {
  displayName?: string;

  @secret
  @visibility(Lifecycle.Create, Lifecycle.Update)
  secretValue?: string;
}

model GadgetProjectionProperties {
  ...OmitProperties<GadgetProperties, "secretValue">;
}

@parentResource(Hub)
model Gadget is ProxyResource<GadgetProperties> {
  ...ResourceNameParameter<Gadget, KeyName = "gadgetName", SegmentName = "gadgets", NamePattern = "">;
}

@parentResource(Hub)
model GadgetProjection is ProxyResource<GadgetProjectionProperties> {
  ...ResourceNameParameter<GadgetProjection, KeyName = "gadgetName", SegmentName = "gadgets", NamePattern = "">;
}

@armResourceOperations
interface Gadgets {
  get is ArmResourceRead<Gadget>;
  createOrUpdate is ArmResourceCreateOrReplaceSync<Gadget>;
}

@armResourceOperations
interface MirroredGadgetOps
  extends Azure.ResourceManager.Legacy.LegacyOperations<
      {
        ...ApiVersionParameter,
        ...SubscriptionIdParameter,
        ...ResourceGroupParameter,
        ...Azure.ResourceManager.Legacy.Provider,

        @path
        @segment("hubs")
        @key
        hubName: string,

        @path
        @segment("mirrors")
        @key
        mirrorName: string,
      },
      {
        @path
        @segment("gadgets")
        @key
        gadgetName: string,
      }
    > {}

@armResourceOperations
interface MirroredGadgetActions {
  restore is MirroredGadgetOps.ActionSync<Gadget, ActionPayload, ActionPayload>;
}

@armResourceOperations
interface MirroredGadgets {
  get is MirroredGadgetOps.Read<GadgetProjection>;
}

// ============================================================
// Resource type as an enum path parameter, through LegacyOperations
// (ARM resolution attaches these operations to the parent)
// ============================================================

union RecordType {
  string,
  A: "A",
  TXT: "TXT",
}

model RecordSetProperties {
  ttl?: int32;

  @visibility(Lifecycle.Read)
  fqdn?: string;
}

@parentResource(Hub)
model RecordSet is ProxyResource<RecordSetProperties> {
  ...ResourceNameParameter<RecordSet, KeyName = "recordSetName", SegmentName = "{recordType}", NamePattern = "">;
}

alias RecordSetListOps = Azure.ResourceManager.Legacy.LegacyOperations<
  {
    ...ApiVersionParameter;
    ...SubscriptionIdParameter;
    ...ResourceGroupParameter;
    ...Azure.ResourceManager.Legacy.Provider;

    @path
    @segment("hubs")
    hubName: string;
  },
  {
    @path
    recordType: RecordType;
  }
>;

alias RecordSetOps = Azure.ResourceManager.Legacy.LegacyOperations<
  {
    ...ApiVersionParameter;
    ...SubscriptionIdParameter;
    ...ResourceGroupParameter;
    ...Azure.ResourceManager.Legacy.Provider;

    @path
    @segment("hubs")
    hubName: string;
  },
  {
    @path
    recordType: RecordType;

    @path
    recordSetName: string;
  }
>;

#suppress "@azure-tools/typespec-azure-resource-manager/arm-resource-interface-requires-decorator" "Parameterized resource type regression coverage"
interface RecordSets {
  @list
  listByType is RecordSetListOps.Read<RecordSet, Response = ArmResponse<ResourceListResult<RecordSet>>>;
  get is RecordSetOps.Read<RecordSet>;
  createOrUpdate is RecordSetOps.CreateOrUpdateSync<RecordSet>;
}

// ============================================================
// Parent type as an enum path parameter (the parent is dropped and
// the GET and PUT are reported as actions by ARM resolution)
// ============================================================

union ConnectionParentType {
  string,
  hubs: "hubs",
  spokes: "spokes",
}

model ConnectionProperties {
  status?: string;
}

model Connection is ProxyResource<ConnectionProperties> {
  ...ResourceNameParameter<Connection, KeyName = "connectionName", SegmentName = "connections", NamePattern = "">;
}

@singleton("{perimeterId}.{associationName}")
model PerimeterConfiguration is ProxyResource<ConnectionProperties> {
  ...ResourceNameParameter<
    PerimeterConfiguration,
    KeyName = "configurationName",
    SegmentName = "perimeterConfigurations",
    NamePattern = ""
  >;
}

@armResourceOperations
interface ConnectionOps
  extends Azure.ResourceManager.Legacy.RoutedOperations<
      {
        ...ApiVersionParameter,
        ...SubscriptionIdParameter,
        ...ResourceGroupParameter,

        @path
        parentType: ConnectionParentType,

        @path
        parentName: string,
      },
      {},
      ResourceRoute = #{
        route: "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Test.ResourceRoutes/{parentType}/{parentName}",
      }
    > {}

@armResourceOperations(#{ allowStaticRoutes: true })
interface Connections {
  @get
  @route("/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Test.ResourceRoutes/{parentType}/{parentName}/connections/{connectionName}")
  get is ConnectionOps.ActionSync<
    Connection,
    Request = void,
    Response = ArmResponse<Connection>,
    Parameters = {
      @path connectionName: string;
    }
  >;

  @put
  @route("/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Test.ResourceRoutes/{parentType}/{parentName}/connections/{connectionName}")
  update is ConnectionOps.ActionSync<
    Connection,
    Request = Connection,
    Response = ArmResponse<Connection>,
    Parameters = {
      @path connectionName: string;
    }
  >;
}

@armResourceOperations(#{ allowStaticRoutes: true })
interface PerimeterConfigurations {
  @get
  @route("/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Test.ResourceRoutes/{parentType}/{parentName}/perimeterConfigurations/{perimeterId}.{associationName}")
  get is ConnectionOps.ActionSync<
    PerimeterConfiguration,
    Request = void,
    Response = ArmResponse<PerimeterConfiguration>,
    Parameters = {
      @path perimeterId: string;
      @path associationName: string;
    }
  >;

  @post
  @route("/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Test.ResourceRoutes/{parentType}/{parentName}/perimeterConfigurations/{perimeterId}.{associationName}/reconcile")
  reconcile is ConnectionOps.ActionSync<
    PerimeterConfiguration,
    Request = void,
    Response = ArmResponse<PerimeterConfiguration>,
    Parameters = {
      @path perimeterId: string;
      @path associationName: string;
    }
  >;
}
