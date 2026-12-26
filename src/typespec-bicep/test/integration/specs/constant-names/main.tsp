// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

// Integration test spec for resource types whose instances all have fixed names, modeled by a mix of
// singletons and PUT actions on the parent (e.g. Microsoft.Web "sites/{name}/config/appsettings").

import "@typespec/http";
import "@typespec/rest";
import "@typespec/versioning";
import "@azure-tools/typespec-azure-core";
import "@azure-tools/typespec-azure-resource-manager";

using TypeSpec.Http;
using TypeSpec.Rest;
using TypeSpec.Versioning;
using Azure.ResourceManager;

@armProviderNamespace
@service(#{ title: "Test.ConstantNames" })
@versioned(Versions)
namespace Test.ConstantNames;

enum Versions {
  v2024_01_01: "2024-01-01",
}

model AppProperties {
  value?: string;
}

model App is TrackedResource<AppProperties> {
  ...ResourceNameParameter<App, KeyName = "name", SegmentName = "apps", NamePattern = "">;
}

@armResourceOperations
interface AppOps
  extends Azure.ResourceManager.Legacy.LegacyOperations<
      {
        ...ApiVersionParameter,
        ...SubscriptionIdParameter,
        ...ResourceGroupParameter,
        ...Azure.ResourceManager.Legacy.Provider,
      },
      {
        @path
        @segment("apps")
        @key
        name: string,
      }
    > {}

@armResourceOperations
interface AppSlotOps
  extends Azure.ResourceManager.Legacy.LegacyOperations<
      {
        ...ApiVersionParameter,
        ...SubscriptionIdParameter,
        ...ResourceGroupParameter,
        ...Azure.ResourceManager.Legacy.Provider,

        @path
        @segment("apps")
        @key
        name: string,
      },
      {
        @path
        @segment("slots")
        @key
        slot: string,
      }
    > {}

// Bodies that are not ARM resource models.
model ProxyOnlyResource {
  @visibility(Lifecycle.Read)
  id?: string;

  @visibility(Lifecycle.Read)
  name?: string;

  kind?: string;

  @visibility(Lifecycle.Read)
  type?: string;
}

model StringDictionary extends ProxyOnlyResource {
  properties?: Record<string>;
}

model PushSettingsProperties {
  isPushEnabled: boolean;
}

model PushSettings extends ProxyOnlyResource {
  properties?: PushSettingsProperties;
}

@armResourceOperations
interface Apps {
  get is AppOps.Read<App>;
  createOrUpdate is AppOps.CreateOrUpdateSync<App>;
  getSlot is AppSlotOps.Read<App>;
  createOrUpdateSlot is AppSlotOps.CreateOrUpdateSync<App>;

  @put
  @action("config/appsettings")
  updateAppSettings is AppOps.ActionSync<App, StringDictionary, ArmResponse<StringDictionary>>;

  @action("config/appsettings/list")
  listAppSettings is AppOps.ActionSync<App, void, ArmResponse<StringDictionary>>;

  @put
  @action("config/pushsettings")
  updatePushSettings is AppOps.ActionSync<App, PushSettings, ArmResponse<PushSettings>>;

  @put
  @action("config/appsettings")
  updateAppSettingsSlot is AppSlotOps.ActionSync<App, StringDictionary, ArmResponse<StringDictionary>>;

  @put
  @action("config/pushsettings")
  updatePushSettingsSlot is AppSlotOps.ActionSync<App, PushSettings, ArmResponse<PushSettings>>;

  // Readable and writable, without a described body.
  @get
  @action("extensions/onedeploy")
  getOneDeploy is AppOps.ActionSync<App, void, ArmResponse<unknown>>;

  @put
  @action("extensions/onedeploy")
  createOneDeploy is AppOps.ActionSync<App, void, ArmResponse<unknown>>;
}

model WebConfigProperties {
  alwaysOn?: boolean;
}

// A singleton whose routes come from legacy operations with a constant key, at two levels.
@singleton("web")
@parentResource(App)
model WebConfig is ProxyResource<WebConfigProperties> {
  ...ResourceNameParameter<WebConfig, KeyName = "config", SegmentName = "config", NamePattern = "">;
}

@armResourceOperations
interface WebConfigOps
  extends Azure.ResourceManager.Legacy.LegacyOperations<
      {
        ...ApiVersionParameter,
        ...SubscriptionIdParameter,
        ...ResourceGroupParameter,
        ...Azure.ResourceManager.Legacy.Provider,

        @path
        @segment("apps")
        @key
        name: string,
      },
      {
        @path
        @segment("config")
        @key
        web: "web",
      },
      ResourceName = "AppConfig"
    > {}

@armResourceOperations
interface WebConfigSlotOps
  extends Azure.ResourceManager.Legacy.LegacyOperations<
      {
        ...ApiVersionParameter,
        ...SubscriptionIdParameter,
        ...ResourceGroupParameter,
        ...Azure.ResourceManager.Legacy.Provider,

        @path
        @segment("apps")
        @key
        name: string,

        @path
        @segment("slots")
        @key
        slot: string,
      },
      {
        @path
        @segment("config")
        @key
        web: "web",
      },
      ResourceName = "AppSlotConfig"
    > {}

@armResourceOperations
interface WebConfigSnapshotOps
  extends Azure.ResourceManager.Legacy.LegacyOperations<
      {
        ...ApiVersionParameter,
        ...SubscriptionIdParameter,
        ...ResourceGroupParameter,
        ...Azure.ResourceManager.Legacy.Provider,

        @path
        @segment("apps")
        @key
        name: string,

        @path
        @segment("config")
        @key
        web: "web",
      },
      {
        @path
        @segment("snapshots")
        @key
        snapshotId: string,
      },
      ResourceName = "AppConfigSnapshot"
    > {}

@armResourceOperations
interface WebConfigs {
  get is WebConfigOps.Read<WebConfig>;
  createOrUpdate is WebConfigOps.CreateOrUpdateSync<WebConfig>;
  getSlot is WebConfigSlotOps.Read<WebConfig>;
  createOrUpdateSlot is WebConfigSlotOps.CreateOrUpdateSync<WebConfig>;

  // Resolves the singleton at its collection path, without its lifecycle operations.
  list is ArmResourceListByParent<WebConfig>;

  // The same model read below the fixed name, as a resource of its own.
  getSnapshot is WebConfigSnapshotOps.Read<WebConfig>;
}

model PoolProperties {
  size?: int32;
}

// Declared as a singleton, but its published routes take a caller-supplied name.
@singleton("default")
@parentResource(App)
model Pool is ProxyResource<PoolProperties> {
  ...ResourceNameParameter<Pool, KeyName = "poolName", SegmentName = "pools", NamePattern = "">;
}

@armResourceOperations
interface PoolOps
  extends Azure.ResourceManager.Legacy.LegacyOperations<
      {
        ...ApiVersionParameter,
        ...SubscriptionIdParameter,
        ...ResourceGroupParameter,
        ...Azure.ResourceManager.Legacy.Provider,

        @path
        @segment("apps")
        @key
        name: string,
      },
      {
        @path
        @segment("pools")
        @key
        poolName: string,
      },
      ResourceName = "AppPool"
    > {}

@armResourceOperations
interface Pools {
  get is PoolOps.Read<Pool>;
  createOrUpdate is PoolOps.CreateOrUpdateSync<Pool>;
}

model SlotNamesProperties {
  appSettingNames?: string[];
}

// A singleton of the same type using the standard operations, only at the first level.
@singleton("slotConfigNames")
@parentResource(App)
model SlotNames is ProxyResource<SlotNamesProperties> {
  ...ResourceNameParameter<SlotNames, KeyName = "config", SegmentName = "config", NamePattern = "">;
}

@armResourceOperations
interface SlotNamesOperations {
  get is ArmResourceRead<SlotNames>;
  createOrUpdate is ArmResourceCreateOrReplaceSync<SlotNames>;
}

model PackageDeployRequest {
  packageUri?: string;
}

model PackageDeployProperties {
  @visibility(Lifecycle.Read)
  deployer?: string;
}

// A singleton with its own request model, next to a PUT action on the same type.
@singleton("PackageDeploy")
@parentResource(App)
model PackageDeploy is ProxyResource<PackageDeployProperties> {
  ...ResourceNameParameter<PackageDeploy, KeyName = "extension", SegmentName = "extensions", NamePattern = "">;
}

model PackageDeployBody extends ProxyOnlyResource {
  properties?: PackageDeployRequest;
}

@armResourceOperations
interface PackageDeployOps
  extends Azure.ResourceManager.Legacy.LegacyOperations<
      {
        ...ApiVersionParameter,
        ...SubscriptionIdParameter,
        ...ResourceGroupParameter,
        ...Azure.ResourceManager.Legacy.Provider,

        @path
        @segment("apps")
        @key
        name: string,
      },
      {
        @path
        @segment("extensions")
        @key
        PackageDeploy: "PackageDeploy",
      }
    > {}

@armResourceOperations
interface PackageDeploys {
  get is PackageDeployOps.Read<PackageDeploy>;
  createOrUpdate is PackageDeployOps.CreateOrUpdateAsync<PackageDeploy, Request = PackageDeployBody>;
}

model JobProperties {
  status?: string;
}

// A read-only resource below a parent with a fixed name.
@parentResource(App)
model Job is ProxyResource<JobProperties> {
  ...ResourceNameParameter<Job, KeyName = "jobName", SegmentName = "jobs", NamePattern = "">;
}

@armResourceOperations
interface JobOps
  extends Azure.ResourceManager.Legacy.LegacyOperations<
      {
        ...ApiVersionParameter,
        ...SubscriptionIdParameter,
        ...ResourceGroupParameter,
        ...Azure.ResourceManager.Legacy.Provider,

        @path
        @segment("apps")
        @key
        name: string,

        @path
        @segment("runtimes")
        @key
        runtime: "current",
      },
      {
        @path
        @segment("jobs")
        @key
        jobName: string,
      },
      ResourceName = "AppJob"
    > {}

@armResourceOperations
interface Jobs {
  get is JobOps.Read<Job>;
  list is JobOps.List<Job>;
}

model MigrationProperties {
  state?: string;
}

// A singleton that can only be read.
@singleton("status")
@parentResource(App)
model Migration is ProxyResource<MigrationProperties> {
  ...ResourceNameParameter<Migration, KeyName = "migration", SegmentName = "migrations", NamePattern = "">;
}

@armResourceOperations
interface MigrationOps
  extends Azure.ResourceManager.Legacy.LegacyOperations<
      {
        ...ApiVersionParameter,
        ...SubscriptionIdParameter,
        ...ResourceGroupParameter,
        ...Azure.ResourceManager.Legacy.Provider,

        @path
        @segment("apps")
        @key
        name: string,
      },
      {
        @path
        @segment("migrations")
        @key
        status: "status",
      },
      ResourceName = "AppMigration"
    > {}

@armResourceOperations
interface Migrations {
  get is MigrationOps.Read<Migration>;
}
