// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import "@typespec/http";
import "@typespec/rest";
import "@azure-tools/typespec-azure-resource-manager";

using TypeSpec.Http;
using TypeSpec.Rest;
using Azure.ResourceManager;

@armLibraryNamespace
namespace TestLibrary;

model Widget<TProperties extends {}> is TrackedResource<TProperties> {
  @segment("widgets")
  @key("widgetName")
  @visibility(Lifecycle.Read)
  @path
  name: string;
}

@armResourceOperations
interface Widgets<TWidget extends Azure.ResourceManager.Foundations.Resource> {
  get is ArmResourceRead<TWidget>;
  createOrUpdate is ArmResourceCreateOrReplaceSync<TWidget>;
  refresh is ArmResourceActionSync<TWidget, void, OkResponse>;
}