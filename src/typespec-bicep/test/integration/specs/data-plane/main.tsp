// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import "@typespec/http";
import "@typespec/rest";
import "@typespec/versioning";
import "@azure-tools/typespec-azure-core";

using TypeSpec.Http;
using TypeSpec.Rest;
using TypeSpec.Versioning;
using Azure.Core;
using Azure.Core.Traits;

@service(#{ title: "Test.DataPlane" })
@versioned(Versions)
namespace Test.DataPlane;

enum Versions {
  `2024-01-01`,
}

@resource("widgets")
model Widget {
  @key("widgetName")
  @visibility(Lifecycle.Read)
  name: string;
}

model ExportResult {
  value: string;
}

alias ServiceTraits = NoRepeatableRequests & NoConditionalRequests & NoClientRequestId;
alias Operations = Azure.Core.ResourceOperations<ServiceTraits>;

interface Widgets {
  get is Operations.ResourceRead<Widget>;
  export is Operations.ResourceAction<Widget, {}, ExportResult>;
}
