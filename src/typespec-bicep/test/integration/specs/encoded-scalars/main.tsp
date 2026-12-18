// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import "@typespec/http";
import "@typespec/rest";
import "@azure-tools/typespec-azure-resource-manager";

using TypeSpec.Http;
using TypeSpec.Rest;
using Azure.ResourceManager;

@armProviderNamespace
@service(#{ title: "Test.EncodedScalars" })
namespace Test.EncodedScalars;

enum Versions {
  `2024-01-01`,
}

model Job is ProxyResource<JobProperties> {
  ...ResourceNameParameter<Job, KeyName = "jobName", SegmentName = "jobs">;
}

model JobProperties {
  @encode("seconds", int32)
  timeoutSeconds?: duration;

  @encode("seconds", float64)
  delaySeconds?: duration;

  interval?: duration;
}

interface Operations extends Azure.ResourceManager.Operations {}

@armResourceOperations
interface Jobs {
  get is ArmResourceRead<Job>;
  createOrUpdate is ArmResourceCreateOrReplaceSync<Job>;
}
