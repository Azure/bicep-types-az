// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import "@typespec/http";
import "@typespec/rest";
import "@azure-tools/typespec-azure-resource-manager";
import "../discovery/client-scope.tsp";

using TypeSpec.Http;
using TypeSpec.Rest;
using Azure.ResourceManager;

@armProviderNamespace
@service(#{ title: "Test.Regressions" })
namespace Test.Regressions;

enum Versions {
  `2024-01-01`,
}

// 1. Recursive inherited dictionary (`extends Record<T>` and `is Record<T>`) and recursive named arrays.
model RecursiveTree extends Record<RecursiveTree> {}

model RecursiveMap is Record<RecursiveMap>;

model RecursiveList is RecursiveList[];

model MutualA is MutualB[];

model MutualB is MutualA[];

model RecursiveConfiguration {
  classification?: string;
  configurations?: RecursiveConfiguration[];
}

// 7. Derived model matching multiple discriminator values.
@discriminator("kind")
model MultiBase {
  kind: string;
}

model MultiDerived extends MultiBase {
  kind: "One" | "Two";
  shared: string;
}

model Job is ProxyResource<JobProperties> {
  ...ResourceNameParameter<Job, KeyName = "jobName", SegmentName = "jobs">;
}

model JobProperties {
  tree?: RecursiveTree;
  map?: RecursiveMap;
  list?: RecursiveList;
  mutual?: MutualA;
  configurations?: RecursiveConfiguration[];
  multi?: MultiBase;
  readOnlyKey?: ReadOnlyKey;
}

// 10. Read-only scalar declared via the OpenAPI "readOnly" extension.
@TypeSpec.OpenAPI.extension("readOnly", true)
scalar ReadOnlyKey extends string;

// 11. One model exposed at two paths whose name parameters have different constraints.
model SharedImage is ProxyResource<SharedImageProperties> {
  ...ResourceNameParameter<SharedImage, KeyName = "imageName", SegmentName = "images">;
}

model SharedImageProperties {
  description?: string;
}

@armResourceOperations
interface GalleryImageOps
  extends Azure.ResourceManager.Legacy.LegacyOperations<
      {
        ...ApiVersionParameter,
        ...SubscriptionIdParameter,
        ...ResourceGroupParameter,
        ...Azure.ResourceManager.Legacy.Provider,
        @path @segment("galleries") @key galleryName: string,
      },
      {
        @path @segment("images") @key @maxLength(80) imageName: string,
      }
    > {}

@armResourceOperations
interface ProjectImageOps
  extends Azure.ResourceManager.Legacy.LegacyOperations<
      {
        ...ApiVersionParameter,
        ...SubscriptionIdParameter,
        ...ResourceGroupParameter,
        ...Azure.ResourceManager.Legacy.Provider,
        @path @segment("projects") @key projectName: string,
      },
      {
        @path @segment("images") @key @maxLength(153) imageName: string,
      }
    > {}

@armResourceOperations
interface GalleryImages {
  get is GalleryImageOps.Read<SharedImage>;
}

@armResourceOperations
interface ProjectImages {
  getByProject is ProjectImageOps.Read<SharedImage>;
}

// 8. Nullable property with distinct PUT and GET models.
model NullableIn {
  shared: string;
}

model NullableOut {
  shared: string;
  serverOnly: string;
}

model SeparateNullablePut {
  item?: NullableIn | null;
}

model SeparateNullableGet is ProxyResource<SeparateNullableGetProps> {
  ...ResourceNameParameter<SeparateNullableGet, KeyName = "nullableName", SegmentName = "nullables">;
}

model SeparateNullableGetProps {
  item?: NullableOut | null;
}

// 9. Non-ARM HTTP PUT paired with a distinct non-ARM GET response model.
model FallbackPutBody {
  clientValue: string;
}

model FallbackGetBody {
  clientValue: string;
  serverOnlyValue: string;
}

// 2. Mixed public GET + client-scoped PUT/POST action on the same resource.
model MixedScopeResource is ProxyResource<MixedScopeProperties> {
  ...ResourceNameParameter<MixedScopeResource, KeyName = "mixedName", SegmentName = "mixedResources">;
}

model MixedScopeProperties {
  displayName?: string;
}

// 3. Read-only discriminated resource (GET-only polymorphic resource).
@discriminator("kind")
model ReadOnlyPolymorphic is ProxyResource<ReadOnlyPolymorphicProperties> {
  ...ResourceNameParameter<ReadOnlyPolymorphic, KeyName = "polyName", SegmentName = "polymorphics">;
  kind: string;
}

model ReadOnlyPolymorphicProperties {
  baseValue?: string;
}

model AlphaPolymorphic extends ReadOnlyPolymorphic {
  kind: "Alpha";
  alphaSetting: string;
}

model BetaPolymorphic extends ReadOnlyPolymorphic {
  kind: "Beta";
  betaSetting?: int32;
}

// 4. Multi-scope PUT-only custom body (not an ARM resource model).
model AccessPolicyBody {
  policyValue: string;
}

// 5. Cross-provider HTTP PUT with the same collection name ("jobs") under another namespace.
model OtherProviderJobBody {
  otherOnlyField: string;
}

// 6. Error response declared before success response on a GET custom route.
@error
model CustomErrorModel {
  errorMessage: string;
}

@Azure.ResourceManager.Legacy.customAzureResource
model CustomAliasResource extends Azure.ResourceManager.Foundations.ProxyResource {
  ...ResourceNameParameter<CustomAliasResource, KeyName = "aliasName", SegmentName = "aliases">;
  aliasValue?: string;
}

interface Operations extends Azure.ResourceManager.Operations {}

model Vault is TrackedResource<VaultProperties> {
  ...ResourceNameParameter<Vault, KeyName = "vaultName", SegmentName = "vaults">;
}

model VaultProperties {
  enabled?: boolean;
}

model CertificateRequest {
  certificate: string;
}

@armResourceOperations
interface VaultOps extends Azure.ResourceManager.Legacy.LegacyOperations<
  {
    ...ApiVersionParameter,
    ...SubscriptionIdParameter,
    ...ResourceGroupParameter,
    ...Azure.ResourceManager.Legacy.Provider,
  },
  KeysOf<ResourceNameParameter<Vault, KeyName = "vaultName", SegmentName = "vaults">>
> {}

@armResourceOperations
interface Vaults {
  listBySubscription is ArmListBySubscription<Vault>;
  get is VaultOps.Read<Vault>;
  createOrUpdate is VaultOps.CreateOrUpdateAsync<Vault>;
  upload is Azure.ResourceManager.Legacy.CreateOrUpdateSync<
    Vault,
    CertificateRequest,
    Parameters = {
      @path @segment("certificates") certificateName: string;
    }
  >;
}

@armResourceOperations
interface Jobs {
  // Public GET-only on Test.Regressions/jobs; must NOT inherit writable scope or body from Test.OtherProvider/jobs.
  get is ArmResourceRead<Job>;
}

@armResourceOperations
interface MixedScopeResources {
  get is ArmResourceRead<MixedScopeResource>;
  createOrUpdate is ArmResourceCreateOrReplaceSync<MixedScopeResource>;
  runClientOnly is ArmResourceActionSync<MixedScopeResource, void, MixedScopeResource>;
}

@@Azure.ClientGenerator.Core.scope(MixedScopeResources.createOrUpdate, "csharp");
@@Azure.ClientGenerator.Core.scope(MixedScopeResources.runClientOnly, "csharp");

@armResourceOperations
interface ReadOnlyPolymorphics {
  get is ArmResourceRead<ReadOnlyPolymorphic>;
}

interface CustomHttpRoutes {
  // Error model declared before success model on a GET route; must not register CustomErrorModel as a resource.
  @get
  @route("/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Test.Regressions/aliases/{aliasName}")
  getAlias(
    ...Azure.ResourceManager.Foundations.BaseParameters<Job>,
    @path aliasName: string,
  ): CustomErrorModel | CustomAliasResource;
  // Cross-provider PUT for "jobs" under Test.OtherProvider.
  @put
  @route("/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Test.OtherProvider/jobs/{jobName}")
  putOtherProviderJob(
    ...Azure.ResourceManager.Foundations.BaseParameters<Job>,
    @path jobName: string,
    @body body: OtherProviderJobBody,
  ): OtherProviderJobBody;

  // PUT-only resource exposed at both Tenant and Subscription scopes.
  @put
  @route("/providers/Test.Regressions/accessPolicies/{policyName}")
  putTenantPolicy(
    @query("api-version") apiVersion: string,
    @path policyName: string,
    @body body: AccessPolicyBody,
  ): AccessPolicyBody;

  @put
  @route("/subscriptions/{subscriptionId}/providers/Test.Regressions/accessPolicies/{policyName}")
  putSubscriptionPolicy(
    @query("api-version") apiVersion: string,
    @path subscriptionId: string,
    @path policyName: string,
    @body body: AccessPolicyBody,
  ): AccessPolicyBody;

  // Non-ARM PUT paired with a distinct non-ARM GET response model.
  @put
  @route("/providers/Test.Regressions/fallbackPairs/{pairName}")
  putFallbackPair(
    @query("api-version") apiVersion: string,
    @path pairName: string,
    @body body: FallbackPutBody,
  ): FallbackGetBody;

  @get
  @route("/providers/Test.Regressions/fallbackPairs/{pairName}")
  getFallbackPair(
    @query("api-version") apiVersion: string,
    @path pairName: string,
  ): FallbackGetBody;

  // Separate PUT and GET models with a nullable property whose inner model differs.
  @put
  @route("/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Test.Regressions/nullables/{nullableName}")
  putNullable(
    ...Azure.ResourceManager.Foundations.BaseParameters<Job>,
    @path nullableName: string,
    @body body: { properties?: SeparateNullablePut },
  ): SeparateNullableGet;

  @get
  @route("/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Test.Regressions/nullables/{nullableName}")
  getNullable(
    ...Azure.ResourceManager.Foundations.BaseParameters<Job>,
    @path nullableName: string,
  ): SeparateNullableGet;
}
