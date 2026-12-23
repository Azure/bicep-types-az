// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import "@typespec/http";
import "@typespec/rest";
import "@typespec/versioning";
import "@azure-tools/typespec-azure-core";
import "@azure-tools/typespec-azure-resource-manager";
import "./library.tsp";
import "./client-scope.tsp";

using TypeSpec.Http;
using TypeSpec.Rest;
using TypeSpec.Versioning;
using Azure.ResourceManager;

@armProviderNamespace
@service(#{ title: "Test.Discovery" })
@versioned(Versions)
namespace Test.Discovery;

enum Versions {
  v2024_01_01: "2024-01-01",
}

model VaultProperties {
  value?: string;
}

model Vault is TrackedResource<VaultProperties> {
  ...ResourceNameParameter<Vault, KeyName = "vaultName", SegmentName = "vaults">;
}

@armResourceOperations
interface Vaults {
  get is ArmResourceRead<Vault>;
  createOrUpdate is ArmResourceCreateOrReplaceSync<Vault>;
}

// A singleton whose key name differs from the singleton key and whose parent comes from @parentResource.
model VaultSettingsProperties {
  setting?: string;
}

@singleton("vaultSettings")
@parentResource(Vault)
model VaultSettings is ProxyResource<VaultSettingsProperties> {
  ...ResourceNameParameter<VaultSettings, KeyName = "settings", SegmentName = "settings", NamePattern = "">;
}

@armResourceOperations
interface VaultSettingsOperations {
  get is ArmResourceRead<VaultSettings>;
  createOrUpdate is ArmResourceCreateOrReplaceSync<VaultSettings>;
}

// Two singletons with distinct fixed names sharing a resource type.
model KeyCredentialProperties {
  keyValue?: string;
}

@singleton("key")
@parentResource(Vault)
model KeyCredential is ProxyResource<KeyCredentialProperties> {
  ...ResourceNameParameter<KeyCredential, KeyName = "credentialName", SegmentName = "credentials">;
}

@armResourceOperations
interface KeyCredentials {
  get is ArmResourceRead<KeyCredential>;
  createOrUpdate is ArmResourceCreateOrReplaceSync<KeyCredential>;
}

model PasswordCredentialProperties {
  password?: string;
}

@singleton("password")
@parentResource(Vault)
model PasswordCredential is ProxyResource<PasswordCredentialProperties> {
  ...ResourceNameParameter<PasswordCredential, KeyName = "credentialName", SegmentName = "credentials">;
}

@armResourceOperations
interface PasswordCredentials {
  get is ArmResourceRead<PasswordCredential>;
  createOrUpdate is ArmResourceCreateOrReplaceSync<PasswordCredential>;
}

// A list-only collection over the same segment, naming either singleton.
union CredentialName {
  string,
  Key: "key",
  Password: "password",
}

model CredentialProperties {
  @visibility(Lifecycle.Read)
  state?: string;
}

@parentResource(Vault)
model Credential is ProxyResource<CredentialProperties> {
  ...ResourceNameParameter<Credential, KeyName = "credentialName", SegmentName = "credentials", Type = CredentialName>;
}

@armResourceOperations
interface Credentials {
  list is ArmResourceListByParent<Credential>;
}

// The name property is inherited from a template base model.
@parentResource(Vault)
model PrivateEndpointConnection is PrivateEndpointConnectionResource;
alias PrivateEndpointOperations = PrivateEndpoints<PrivateEndpointConnection>;

@armResourceOperations
interface PrivateEndpointConnections {
  get is PrivateEndpointOperations.Read<Vault>;
  put is PrivateEndpointOperations.CreateOrReplaceSync<Vault>;
}

// A resource that is a template instance declared in another top-level namespace.
model WidgetProperties {
  size?: int32;
}

alias Widget = TestLibrary.Widget<WidgetProperties>;

@armResourceOperations
interface Widgets extends TestLibrary.Widgets<Widget> {}

// An action on legacy operations that the ARM library does not resolve to a resource.
model TransferProperties {
  amount?: int32;
}

@parentResource(SubscriptionLocationResource)
model Transfer is ProxyResource<TransferProperties> {
  ...ResourceNameParameter<Transfer, KeyName = "transferName", SegmentName = "transfers">;
}

model ApproveRequest {
  comment?: string;
}

alias TransferOps = Azure.ResourceManager.Legacy.LegacyOperations<
  {
    ...ApiVersionParameter;
    ...SubscriptionIdParameter;
    ...Azure.ResourceManager.Legacy.Provider;
    ...LocationParameter;
  },
  {
    @path
    @segment("transfers")
    @key
    transferName: string;
  }
>;

@armResourceOperations
interface Transfers {
  get is TransferOps.Read<Transfer>;
  @action("approve")
  approve is TransferOps.ActionSync<Transfer, ApproveRequest, Transfer>;
}

// A provider action declared outside of any interface.
#suppress "@azure-tools/typespec-azure-resource-manager/arm-resource-interface-requires-decorator" "Test"
@autoRoute
op checkName is ArmProviderActionSync<Request = ApproveRequest, Response = ApproveRequest, OptionalRequestBody = true>;

// Actions on a collection or on a caller-supplied provider namespace are not functions of this provider.
#suppress "@azure-tools/typespec-azure-resource-manager/arm-resource-interface-requires-decorator" "Test"
#suppress "@azure-tools/typespec-azure-core/no-openapi" "Test"
@route("/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Test.Discovery/vaults/{vaultName}/jobs/export")
@post
op exportJobs(...ApiVersionParameter, ...SubscriptionIdParameter, ...ResourceGroupParameter, @path vaultName: string): OkResponse;

@armResourceOperations
interface VaultJobs {
  @autoRoute
  @action("jobs/cancelAll")
  cancelAll is ArmProviderActionSync<
    Request = ApproveRequest,
    Response = ApproveRequest,
    Scope = Extension.ResourceGroup,
    Parameters = {
      @path
      @segment("vaults")
      vaultName: string;
    }
  >;
}

#suppress "@azure-tools/typespec-azure-resource-manager/arm-resource-interface-requires-decorator" "Test"
@route("/subscriptions/{subscriptionId}/providers/{resourceProviderNamespace}/register")
@post
op registerProvider(...ApiVersionParameter, ...SubscriptionIdParameter, @path resourceProviderNamespace: string): OkResponse;

// A resource addressed by caller-supplied resource type segments.
alias GenericOps = Azure.ResourceManager.Legacy.LegacyOperations<
  {
    ...ApiVersionParameter;
    ...SubscriptionIdParameter;
    ...ResourceGroupParameter;

    @path
    @segment("providers")
    resourceProviderNamespace: string;

    @path(#{ allowReserved: true })
    parentResourcePath: string;

    @path(#{ allowReserved: true })
    resourceType: string;
  },
  {
    @path
    @key
    resourceName: string;
  }
>;

model GenericResource is Azure.ResourceManager.Legacy.GenericResource<unknown, true>;

@armResourceOperations
interface GenericResources {
  get is GenericOps.Read<GenericResource>;
  createOrUpdate is GenericOps.CreateOrUpdateSync<GenericResource>;
}

// Operations restricted to specific client languages (TCGC `@scope("csharp")`) are not part of the REST API surface.
model StackProperties {
  value?: string;
}

model Stack is ExtensionResource<StackProperties> {
  ...ResourceNameParameter<Stack, KeyName = "stackName", SegmentName = "stacks">;
}

@armResourceOperations
interface StacksAtResourceGroup {
  get is Extension.Read<Extension.ResourceGroup, Stack>;
  createOrUpdate is Extension.CreateOrReplaceSync<Extension.ResourceGroup, Stack>;
}

@armResourceOperations
interface StacksAtScope {
  get is Extension.Read<Extension.ScopeParameter, Stack>;
  createOrUpdate is Extension.CreateOrReplaceSync<Extension.ScopeParameter, Stack>;
}

@@Azure.ClientGenerator.Core.scope(StacksAtResourceGroup.get, "!csharp");
@@Azure.ClientGenerator.Core.scope(StacksAtResourceGroup.createOrUpdate, "!csharp");
@@Azure.ClientGenerator.Core.scope(StacksAtScope.get, "csharp");
@@Azure.ClientGenerator.Core.scope(StacksAtScope.createOrUpdate, "csharp");

// A discriminated resource: variants only declare their own properties, and the discriminator is not a base property.
#suppress "@azure-tools/typespec-azure-core/no-private-usage" "Required for ARM resource registration"
@discriminator("kind")
@Azure.ResourceManager.Private.armResourceInternal({})
model Script extends Azure.ResourceManager.Foundations.TrackedResource {
  ...ResourceNameParameter<Script, KeyName = "scriptName", SegmentName = "scripts", NamePattern = "">;
  kind: string;
}

model BashScriptProperties {
  command?: string;

  // Legacy secret marker: must be emitted as sensitive like @secret.
  @TypeSpec.OpenAPI.extension("x-ms-secret", true)
  password?: string;
}

model BashScript extends Script {
  kind: "Bash";
  properties: BashScriptProperties;
}

@armResourceOperations
interface Scripts {
  get is ArmResourceRead<Script>;
  createOrUpdate is ArmResourceCreateOrReplaceSync<Script>;
}

// A provider action whose request body is not a model.
model HashResult {
  hash?: string;
}

interface HashOperations {
  @autoRoute
  calculateHash is ArmProviderActionSync<Request = unknown, Response = HashResult>;
}
