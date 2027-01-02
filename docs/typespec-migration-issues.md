# TypeSpec Migration Issues & Fix Status

Tracking document for generator, semantic diff, TypeSpec emitter (`typespec-bicep`), and per-service issues encountered while migrating Azure resource providers from AutoRest/Swagger to TypeSpec (sample PR #2929, batch PRs #2931–#2941, and consolidated fixes PR #2942).

## Summary

- **Batch migration coverage (#2931–#2941):** 156 of 215 base paths migrated; 59 skipped.
- **Partial coverage pilot:** `applicationinsights`, `authorization` and `containerregistry` now use TypeSpec with 23 legacy resources and 9 legacy functions across four overlapping versions. [Index generation](../src/generator/src/index/readTypesForIndex.ts) automatically prefers matching TypeSpec entries and preserves legacy reference indices for gaps. The batch counts above are historical.
- **Batch 9 overlaps (#2941):** `recoveryservices`, `resourcegraph` and `resources` retain 17 resources and 11 functions across 14 overlapping versions. Vaults use their own PUT request model rather than the child certificate request.
- **Consolidated fixes PR (#2942):** Resolves the multi-project output collision bug, data-plane project filtering, semantic diff discriminated-element comparison, and all emitter fixes discovered across #2929 and #2931–#2941.
- **Expected impact of #2942 on skipped services:** Many of the 59 skipped base paths were blocked by bugs fixed in #2942 (12 by multi-project output overwrites alone, plus additional services blocked by emitter fixes that lived in other batch branches) and should be re-tested once rebased on #2942.

---

## Retest after #2943 and #2948

Retested 14 base paths against `302b9de78` with specs `a843ac875b`. These results supersede the historical batch entries below. Counts are indexed resources/functions, not files. Older AutoRest-only versions remain in `_legacy`.

| Base path | TypeSpec versions | TypeSpec resources/functions | Legacy fallbacks within those versions |
|---|---|---|---|
| `datadog` | 2025-06-11, 2025-11-03-preview, 2025-12-26-preview | 15/34 | none; `agreements` is emitted since the `web` migration |
| `privatedns` | 2024-06-01, 2026-06-01-preview | 4/1 | 16 record sets; the emitter still skips `RecordSet`, so both versions retain all eight writable types |
| `workloads` | 2023-10-01-preview, 2023-12-01-preview, 2024-02-01-preview, 2024-09-01 | 15/13 | 9 resources and 12 functions at 2023-10-01-preview (connectors, monitors and SAP) |

The only semantic changes are nullable user-assigned identity map values on two monitor versions and one SAP virtual instance version, as declared by the ARM managed identity model.

| Still on AutoRest | Reason |
|---|---|
| `apimanagement` | Group membership PUTs with void requests expose writable user properties from the response. |
| `app` | `logicApps` properties narrow from `any` to object at 2025-10-02-preview. |
| `automation` | Four write-only flags disappear, including node configuration source hash. |
| `confluent` | Read-only flags disappear, including offer status. |
| `containerservice` | Fleet members lose `etag` and require `clusterResourceId` at 2022-09-02-preview. |
| `cost-management` | Price sheet download output loses `properties` and `status`. |
| `network` | DDoS rule and ExpressRoute link IDs become read-only. |
| `policyinsights` | `checkPolicyRestrictions` requires `resourceDetails`. |
| `sql` | Job version names change from integer to string. |
| `trafficmanager` | Heat map names widen from the literal `default` to arbitrary strings in both versions. |

## Fixes Status

### Generator & Semantic Diff (`src/generator`)

| Issue | Fix | Status |
| --- | --- | --- |
| Multiple TypeSpec projects under one `basePath` overwrote each other's output (`replaceRecursive` wiped `_tsp/<basePath>` per project) and collided when emitting the same `<provider>/<api-version>/types.json` (e.g. `applicationinsights`, `alertsmanagement`, `awsconnector`) | Clear each shared `outputDir` once up-front and merge outputs via `mergeTypeSpecOutput` / `mergeTypeFiles` (rebasing `TypeReference` indices, regenerating `types.md`, appending `log.out`) | Fixed in #2942 |
| Data-plane TypeSpec projects under mixed service folders were picked up for ARM generation | Skip projects under `data-plane` paths or with `azure-resource-provider-folder: "data-plane"` in `tspconfig.yaml` (preserving `<Service>.Management` projects) | Fixed in #2942 |
| Semantic diff reported false-positive missing base properties on discriminated elements after subtype deduplication | Merge inherited base properties into each discriminated element before comparing (`compareElement`) | Fixed in #2942 |

### TypeSpec Emitter — Path, Scope & Action Helpers (`src/typespec-bicep/src/resource-helpers.ts`)

| Issue | Fix | Status |
| --- | --- | --- |
| Unconstrained `{scope}/providers/...` and `{resourceUri}/providers/...` routes narrowed to `Extension` instead of all scopes | Unified `getScopeFromPath` using parent-scope classification: unconstrained `{scope}`/`{resourceUri}` → `All`, management groups and direct children → `Tenant`, nested `/providers/` → `Extension`, `/subscriptions/{id}/resourceGroups/{name}` → `Subscription` | Fixed in #2942 |
| Nested extension resources and actions extracted the first `/providers/` segment instead of the target provider | Use the last `/providers/` segment in `getTypeSegmentsFromPath`, `getActionTypeSegmentsFromPath`, and `getProviderNamespaceFromPath` | Fixed in #2942 |
| `/subscriptions/{id}/resourceGroups/{name}` routes not mapped to `Microsoft.Resources/resourceGroups` | Added `isResourceGroupPath` and `resourceGroups` handling in `getResolvedTypeSegments` | Fixed in #2942 |
| Location-scoped provider actions (e.g. `/subscriptions/{id}/providers/{ns}/locations/{loc}/...`) emitted against the provider root instead of `<ns>/locations` | Extract `locations` segment in `getActionTypeSegmentsFromPath` and attach `resourceType` on `ProviderOperationDefinition` | Fixed in #2942 |
| Parameterized provider namespaces (`{providerNamespace}`) and nested action paths (`.../action` under child routes) produced invalid or missing types | Added `hasParameterizedProviderNamespace`, `getActionNameFromPath`, `isProviderOrResourceActionPath`, and `getNestedActionTypeSegments` | Fixed in #2942 |

### TypeSpec Emitter — Resource & Action Discovery (`src/typespec-bicep/src/resources.ts`)

| Issue | Fix | Status |
| --- | --- | --- |
| Client-language-only operations (`@Azure.ClientGenerator.Core.scope("csharp")`) polluted resource/action discovery | Filter out client-language-only operations from `httpOperations`, `resolvedResources`, and `getResolvedScopes` | Fixed in #2942 |
| ARM resources defined in imported library namespaces (e.g. `PrivateEndpoints<>` / shared ARM templates) were missed | Discover library-namespace resources via `getUsedLibraryNamespaces` and `getRestResourceOperation`, defaulting `armProviderNamespace` to the service namespace | Fixed in #2942 |
| PATCH-only resources were marked writable; POST `createOrUpdate` operations were misclassified as writes | Require `verb === "put"` for write operations (`isWriteOperation`), making PATCH-only resources read-only and POST `createOrUpdate` an action | Fixed in #2942 |
| Constant-name child resources, multi-parent / alternate collection paths, singleton lifecycle routes, and `@parentResource` chains were missed or leaked across sibling types | Updated `resolvedRepresentsModel` and per-type `buildResourcePaths`, processing resources with resolved matches before fallbacks | Fixed in #2942 |
| A model exposed at several resource types took every type's name constraints from the model's own key (DevCenter `projects/images` got the gallery image `maxLength: 80` instead of 153) | Use each resolved path's instance name parameter in `buildResourcePaths` when a model resolves to multiple types | Fixed in #2953 |
| PUT-only alias sub-resources, `@customAzureResource` models, ARM envelope GET-only routes, and non-ARM-resource PUT routes (e.g. Key Vault `accessPolicies`) were dropped | Added explicit discovery passes for each pattern | Fixed in #2942 |
| Non-ARM-resource PUT routes for the same type at several scopes (e.g. `Microsoft.Advisor/configurations` at subscription and resource group) emitted only the first route's writable scope | Use the scopes aggregated across all routes for the type | Fixed in #2942 |
| Resources whose GET returns a separate read projection (e.g. CognitiveServices `2026-11-01` connections returning `ConnectionPropertiesV2BasicResourceRead` without credentials) lost `WriteOnly` on secrets, because the resource model was used as the GET model | Use the read operation's ARM resource response model as the GET model, so properties omitted from it are `WriteOnly` | Fixed in #2952 |
| Types whose instances all have fixed names, modeled as singletons and PUT actions on the parent (e.g. `Microsoft.Web/sites/config`), collapsed into one body | Register one definition per fixed name from the HTTP routes (`registerConstantNameRoutes`), so they become a discriminated type on `name` with the combined scopes | Fixed with the `web` migration |
| Singletons that ARM resolution leaves without lifecycle operations were skipped, or took the request body of another fixed name | Use the singleton's own constant-name route | Fixed with the `web` migration |
| A `@singleton` name was applied to routes that take a caller-supplied name (e.g. `hostingEnvironments/workerPools/{workerPoolName}`) | Use the route's name parameter when there is one | Fixed with the `web` migration |
| Parents with a fixed name were dropped from the resource type (`sites/workflows/runs` instead of `sites/hostruntime/webhooks/api/workflows/runs`) | Take the type from the lifecycle route in `buildResourcePaths` | Fixed with the `web` migration |
| Data-plane services (without `@armProviderNamespace`) emitted `Azure.Core` actions as ARM functions | Skip action discovery when `serviceProviderNamespace` is absent | Fixed in #2942 |
| Actions were emitted under TypeSpec operation names instead of route action names, or missed when namespace-level, nested, bare-routed, duplicated, or on non-deployable resources | Use route action names and provider namespaces; emit namespace-level, nested, non-deployable, and remaining unresolved POST actions while skipping collection actions, parameterized segments, and `microsoft.thiswillbereplaced` | Fixed in #2942 |

### TypeSpec Emitter — Type Generation (`src/typespec-bicep/src/type-generator.ts`)

| Issue | Fix | Status |
| --- | --- | --- |
| Non-string `@encode` wire types (e.g. `@encode("seconds", int32) duration`, `unixTimestamp`) were emitted as `string` | Added `parseEncodedWireType` for both properties and scalars | Fixed in #2942 |
| Named array models (`model Foo is Bar[]`) and model-level `@minItems`/`@maxItems` were emitted as objects or lost constraints | Use `isArrayModelType(model)` and read `getMinItems`/`getMaxItems` from both property and model | Fixed in #2942 |
| `@encodedName("application/json", ...)` wire names were ignored on properties and discriminators | Resolve JSON wire names with `resolveEncodedName` in `getAllProperties` and `getDiscriminatorProperty` | Fixed in #2942 |
| `@path` parameters on `@customAzureResource` models and `never` properties (e.g. `ProxyResource<never>`) appeared in resource bodies | Skip `isPathParam` properties in `processResourceBody` and `isNeverType` properties in `parseObjectProperty` | Fixed in #2942 |
| Non-deployable resources (`writableScopes === ScopeType.None`) emitted writable top-level properties | Mark top-level properties read-only when `descriptor.writableScopes === ScopeType.None` | Fixed in #2942 |
| Constraints (`@secret`, `@pattern`, length/numeric/array bounds, `@encode`) on nullable `T \| null` properties were dropped; float bounds were unrounded | Apply constraints to the non-null member in `parseConstrainedPropertyType`; round float bounds inward via `Math.ceil`/`Math.floor` | Fixed in #2942 |
| `UnionVariant` and `ModelProperty` type references fell back to `any` | Unwrap `type.type` in `parseType` | Fixed in #2942 |
| Inherited `Record` / indexer `additionalProperties` from `baseModel` were lost | Walk `baseModel` chain via `getInheritedIndexer` | Fixed in #2942 |
| Legacy `x-ms-secret` OpenAPI extension was not treated as `{sensitive}` | Check `getExtensions(program, prop).get("x-ms-secret") === true` | Fixed in #2942 |
| OpenAPI `@extension("readOnly", true)` on properties or scalars (Dynatrace `SecretIngestionKey`) was ignored, dropping `ReadOnly` | Check the extension on the property and its scalar base chain in `parsePropertyFlags` | Fixed in #2953 |
| Discriminated subtypes duplicated base-model properties; discriminated resources included the discriminator in base properties | Exclude ancestor properties in `variantDefinitions` / `excludedAncestors` and skip discriminator in resource base properties | Fixed in #2942 |
| Same-`(type, constantName)` multi-scope definitions or action-only duplicate definitions caused resources to be skipped | Collapse same-`(type, constantName)` definitions via `collapseDefinitionScopes` (keeping the more derived `properties` model) and prefer definitions with `hasPathLifecycle !== false` | Fixed in #2942 |
| A `@visibility(Read) @path @key` property overriding an inherited same-named property (e.g. Front Door `frontendEndpoints[].name`) replaced the writable inherited property, although OpenAPI omits `@path` properties from payloads | Skip own `isPathParam` properties in `getAllProperties` when a base model already provides the same wire name | Fixed in #2937 |
| Collapsing a read projection with a model only referenced by actions on the same route kept the action-only model's body (dataprotection `crossTenantVaultMappings/backupInstances` exposed `SecretStoreResource.value` instead of the value-less cross-tenant projection) | Prefer the definition with lifecycle operations at the path in `collapseDefinitionScopes` before falling back to the more derived model | Fixed in #2938 |

---

## Skipped Base Paths from Batch PRs (#2931–#2941)

### 1. Blocked by multi-project output overwrites (12 base paths)

All 12 should be re-tested after #2942 merges; some also noted secondary issues to verify on re-run.

| Base path | Batch PR | Original reason | Status |
| --- | --- | --- | --- |
| `containerregistry` | #2931 | RegistryTasks alone targets `2025-03-01-preview` | Migrated; retain 14 Registry resources and 9 functions from `containerregistry_0`. Bodyless archive version PUTs preserve read-only response properties. |
| `containerservice` | #2931 | Multiple TypeSpec projects overwrote each other (184 missing entries) | Unblocked by #2942 — needs re-test |
| `contosowidgetmanager` | #2931 | Second TypeSpec project overwrote ARM project output | Unblocked by #2942 — needs re-test |
| `cost-management` | #2931 | Price Estimation overwrote Cost Management ARM output | Unblocked by #2942 — needs re-test |
| `gcpconnector` | #2937 | 7 projects emitting the same provider/API version overwrote `_tsp/gcpconnector` | Migrated in #2937 after #2942 |
| `guestconfiguration` | #2937 | Multiple projects overwrote `_tsp/guestconfiguration` | Migrated in #2937 after #2942 |
| `kubernetesconfiguration` | #2935 | 7 ARM projects overwrote `_tsp/kubernetesconfiguration` | Unblocked by #2942 — needs re-test |
| `networksecurity` | #2933 | `agentFabric` and `neuroShield` overwrote output; `etag` wire-name casing also changed (also fixed in #2942) | Migrated in #2933 after rebasing on #2942 |
| `policyinsights` | #2933 | Final project emitted only actions, overwriting earlier 2018-07-01-preview remediations/functions | Re-tested on #2942: still blocked — `2018-07-01-preview` `remediations` (with `cancel`/`listDeployments`) and `policyEvents`/`policyStates` query functions are missing; `checkPolicyRestrictions` input `resourceDetails` becomes required |
| `portalservices` | #2933 | Extensions project overwrote copilot settings project output | Migrated in #2933 after rebasing on #2942 |
| `security` | #2934 | 35 ARM projects overwrote `_tsp/security` | Unblocked by #2942 — needs re-test |
| `workloads` | #2932 | 3 ARM projects overwrote output; remaining SAP Virtual Instance also lost metadata actions and added required inputs | Retested after #2942: project outputs merge, but 21 indexed entries are still missing, including connector and monitor resources and SAP metadata actions |

### 2. Blocked by emitter bugs fixed in #2942 from other batches (16 base paths)

These were skipped in batches that did not have another batch's emitter fix. Re-test after #2942 merges to see which are fully resolved vs. still have residual diffs.

| Base path | Batch PR | Original reason | Related #2942 fix | Status |
| --- | --- | --- | --- | --- |
| `advisor` | #2936 | Missing `configurations` resource and `generateRecommendations`/`predict` provider functions | Action discovery & resource discovery | Migrated in #2936 |
| `apimanagement` | #2936 | `aigateways`, `privateEndpointConnections`/`privateLinkResources` skipped (name type); 17 resources missing | Library-namespace discovery & multi-project merge | Re-tested in #2936: still missing `service/notifications/recipientEmails` and `recipientUsers` at `2025-09-01-preview` |
| `app` | #2936 | Missing `detectorProperties`, containerApps `start`/`stop`, provider functions, `privateLinkResources@2026-07-01` | Library-namespace discovery, actions & multi-project merge | Re-tested in #2936: still missing `containerApps/detectorProperties`, `containerApps/detectorProperties/revisions`, and `managedEnvironments/detectorProperties` at `2025-10-02-preview`, `2026-01-01`, `2026-03-02-preview`, and `2026-07-01` |
| `appcomplianceautomation` | #2936 | 6 provider-level functions missing | Provider action discovery | Migrated in #2936 |
| `appconfiguration` | #2936 | Missing `snapshots`, `locations` `checkNameAvailability`, NSP `reconcile` | Location-scoped & resource action discovery | Migrated in #2936 |
| `attestation` | #2936 | Missing `privateEndpointConnections@2021-06-01` (name type) | Library-namespace resource discovery | Migrated in #2936 |
| `authorization` | #2936 | Version coverage differs between ClassicAdmin, RoleAssignment and RoleDefinitions | Partial coverage | Migrated; retain role assignments and definitions at `2015-07-01` and role definitions at `2022-04-01` |
| `azure-native-integrations` | #2936 | Missing `activateSaaS` provider function | Provider action discovery | Migrated in #2936 |
| `confluent` | #2931 | Agreements and 74 organization access/validation functions missing | Action & resource discovery | Needs re-test after #2942 |
| `consumption` | #2931 | Budget, Credits, and Price Sheet scopes narrowed | Unified `getScopeFromPath` (`{scope}` → `All`) | Needs re-test after #2942 |
| `datadog` | #2931 | Agreements and `activateSaaS` provider function missing | Provider action discovery | Needs re-test after #2942 |
| `postgresql` | #2933 | Missing `flexibleServers/privateEndpointConnections` across 5 versions | Library-namespace (`PrivateEndpoints<>`) discovery | Migrated in #2933 after rebasing on #2942 |
| `postgresqlhsc` | #2933 | Missing `serverGroupsv2/coordinatorConfigurations` and `privateEndpointConnections` | Library-namespace resource discovery | Migrated in #2933 after rebasing on #2942 |
| `saas` | #2934 | Tenant resource marked writable despite exposing only PATCH/DELETE | `PUT`-only write detection | Needs re-test after #2942 |
| `scvmm` | #2934 | Extension scopes narrowed and wire-cased checkpoint/storage QoS fields dropped | Unified `getScopeFromPath` & `resolveEncodedName` | Needs re-test after #2942 |
| `subscription` | #2932 | Tenant-policy lost a scope; `acceptChangeTenant` and `changeTenantStatus` not preserved under indexed names | Unified `getScopeFromPath` & route action names | Retested after #2942: migrated with scopes and actions preserved |

### 3. No ARM resources emitted by TypeSpec (5 base paths)

These cannot be migrated until the upstream TypeSpec specs define ARM resources using standard ARM templates.

| Base path | Batch PR | Reason | Status |
| --- | --- | --- | --- |
| `ai` | #2936 | Data-plane TypeSpec projects only; no ARM resources | Upstream spec (stay on AutoRest) |
| `commerce` | #2940 | TypeSpec compiles with `no-arm-resources` (`main` also only has `log.out`) | Upstream spec (stay on AutoRest) |
| `frontdoor` | #2937 | Defines a local `model Resource` instead of ARM library templates; no ARM resources registered | Migrated in #2937 (resources emitted after #2942; also needs the `@path` key shadowing fix under Type Generation) |
| `purviewpolicy` | #2941 | TypeSpec compiles with `no-arm-resources` | Upstream spec (stay on AutoRest) |
| `solutions` | #2934 | TypeSpec completes without emitting ARM resource types | Upstream spec (stay on AutoRest) |

### 4. Open emitter gaps & spec coverage/contract regressions (28 base paths)

These need further investigation (either new emitter fixes or upstream TypeSpec spec fixes / conscious contract decisions).

| Base path | Batch PR | Issue | Category | Status |
| --- | --- | --- | --- | --- |
| `applicationinsights` | #2936 | Workbook revisions recovered; only some projects target `2015-05-01` | Partial coverage | Migrated; retain six resources at `2015-05-01` |
| `automation` | #2936 | Missing `python2Packages`, `python3Packages`, `runbooks/draft`, `sourceControlSyncJobs` at `2024-10-23`; after #2942, only `runbooks/draft` is still missing | Resource discovery / spec coverage | Open |
| `azure-kusto` | #2936 | Discriminated `clusters/databases` and `dataConnections` plus functions missing | Discriminated resource modeling | Migrated in #2936 (fixed by #2942) |
| `carbon` | #2940 | `2026-05-01-preview` has unscoped and `/{scope}` POST routes for `carbonEmissionReports` with different request bodies (`QueryFilter` vs. `BillingAccountQueryFilter`). Both map to one Bicep function key; TypeSpec picks the unscoped body, making `subscriptionList` (and ItemDetails sorting fields) required for billing-account callers | Function key collision across scopes | Open; excluded from #2940 |
| `cognitiveservices` | #2940 | From `2026-11-01`, connections return a separate read model (`ConnectionPropertiesV2Read`) without credentials. The emitter only uses the write model, so 48 credential secrets on `accounts/connections` and `accounts/projects/connections` lose `WriteOnly` | Write-only inference from read/write models | Open; excluded from #2940 pending emitter fix |
| `computebulkactions` | #2931 | Cannot determine name type for `launchBulkInstancesOperations`; no ARM resource indexed | Name-type resolution | Open |
| `containerinstance` | #2931 | Container groups, profile revisions, and container actions disappear (35 removed entries) | Resource/action discovery | Open |
| `databox` | #2931 | Missing `availableSkus`, newly required job properties, narrower `validateAddress` enum | Spec diff / action discovery | Open |
| `databoxedge` | #2931 | Operation status resource and security settings update function missing; addon `kind` becomes required | Resource/action discovery & schema | Open |
| `datafactory` | #2931 | Missing runtime/run actions, new required dataset fields, widespread narrowing of expression-capable inputs | Spec diff / schema narrowing | Open |
| `datamigration` | #2931 | Missing `databaseMigrations`, `serviceTasks`, and related actions (7 removed entries) | Resource/action discovery | Open |
| `horizondb` | #2935 | Discriminated singleton `clusters/authentications` sharing a segment with a list-only model is lost (bogus top-level `authentications` emitted); `privateEndpointConnections` & `logCaptureConfigurations` writeability addressed in #2942 | Discriminated singleton modeling | Open (partial fix in #2942) |
| `network` | #2939 | TypeSpec projects do not yet cover 100 indexed resources and 741 functions produced by AutoRest | Upstream TypeSpec coverage | Open |
| `networkcloud` | #2933 | LRO action responses (`OperationStatusResult`) fall back to `any` (`memorySizeGB` wire casing fixed in #2942) | LRO response unwrapping | Open (partial fix in #2942); still reproduces on #2942 |
| `operationalinsights` | #2933 | Missing `workspaces/dataSources` and workspace schema/intelligence-pack actions in both overlapping versions | Resource/action discovery | Resolved by #2942; migrated in #2933 |
| `platformvalidation` | #2933 | `cloudValidations.properties.managedOnBehalfOfConfiguration.moboBrokerResources` becomes read-only on a writable resource | Visibility / schema diff | Open; still reproduces on #2942 |
| `portal` | #2933 | Dashboard metadata and markdown-part inputs modeled as empty objects instead of open objects | Open-object (`unknown`/empty model) handling | Open; still reproduces on #2942 |
| `privatedns` | #2933 | 8 record-set types lose resource-group writable scope in both overlapping versions (on #2942 the parameterized `{recordType}` types are no longer emitted at all: `RecordSet` is skipped with `no-resource-scopes`) | Parameterized segment / write detection | Open; still reproduces on #2942 |
| `securityinsights` | #2934 | Drops indexed entries, narrows extension scopes (partially addressed in #2942), makes optional properties required | Resource discovery & schema | Open |
| `servicebus` | #2934 | Failover LRO action loses typed final result (PATCH-only DR authorization rules fixed in #2942) | LRO response unwrapping | Open (partial fix in #2942) |
| `servicefabricmanagedclusters` | #2934 | `partitionDescription` and `serviceTypeName` become required in service variants | Schema diff (TypeSpec vs. Swagger) | Open |
| `servicelinker` | #2934 | Drops indexed connector resources/actions, narrows scopes (partially addressed in #2942), changes discriminator contracts | Resource/action discovery & schema | Open |
| `sql` | #2934 | Drops 48 indexed resources/functions (SQL Agent, Automatic Tuning, etc.) and changes integer types to strings | Spec coverage & schema diff | Open |
| `storage` | #2934 | Narrows inventory and management policy names from arbitrary strings to singleton literals across 5 versions | Singleton literal vs. string name | Open |
| `storagemover` | #2932 | Credential discriminators narrowed from extensible strings to specific literals | Spec-level decision (TypeSpec vs. Swagger) | Retested after #2942: 11 union removals |
| `trafficmanager` | #2932 | TypeSpec now emits ARM resources, but geography hierarchies, endpoint child types, and other entries are still missing | Spec coverage / resource discovery | Retested after #2942: 10 indexed entries removed |
| `vmware` | #2932 | Location and service-component actions are preserved, but writable `scriptExecutions.properties.namedOutputs` values narrow from `any` to objects | Spec contract (TypeSpec vs. Swagger) | Retested after #2942: writable contract still narrows |
| `web` | #2932 | Overlapping `2025-03-01` version drops site/slot, config, and workflow resources/actions and changes scope/writeability | Spec coverage / resource discovery | Migrated with the constant-name fixes above; the AutoRest `2025-03-01` output is fully covered |
