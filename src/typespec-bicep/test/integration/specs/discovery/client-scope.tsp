// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

// Stand-in for the @scope decorator from @azure-tools/typespec-client-generator-core.
import "./client-scope.mjs";

namespace Azure.ClientGenerator.Core;

extern dec scope(target: TypeSpec.Reflection.Operation, scope: valueof string);
