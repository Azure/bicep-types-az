// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { compilerAssert, emitFile, EmitContext, listServices } from "@typespec/compiler";
import { unsafe_mutateSubgraphWithNamespace } from "@typespec/compiler/experimental";
import { getVersioningMutators } from "@typespec/versioning";
import { writeTypesJson, writeMarkdown } from "@azure/bicep-types";
import { BicepEmitterOptions, $lib } from "./lib.js";
import { getProviderDefinitions } from "./resources.js";
import { generateTypes } from "./type-generator.js";
import { join } from "path";

export { $lib } from "./lib.js";

/**
 * TypeSpec emitter entry point.
 *
 * This is the equivalent of autorest.bicep's `processRequest` function,
 * but takes a TypeSpec EmitContext instead of an AutorestExtensionHost.
 *
 * It extracts ARM resource definitions from the TypeSpec program,
 * generates Bicep type definitions (or ARM schema), and writes
 * the output files to the emitter output directory.
 */
export async function $onEmit(context: EmitContext<BicepEmitterOptions>): Promise<void> {
  if (context.program.compilerOptions.noEmit || context.program.hasError()) {
    return;
  }

  const start = Date.now();
  const program = context.program;
  const outputDir = context.emitterOutputDir;

  const providerDefinitions = [];
  const services = listServices(program);
  if (services.length === 0) {
    services.push({ type: program.getGlobalNamespaceType() });
  }

  for (const service of services) {
    const versions = getVersioningMutators(program, service.type);
    if (!versions) {
      providerDefinitions.push(...getProviderDefinitions(context, service.type));
      continue;
    }

    const snapshots = versions.kind === "versioned"
      ? versions.snapshots
      : [{ mutator: versions.mutator, version: undefined }];
    for (const snapshot of snapshots) {
      const { type } = unsafe_mutateSubgraphWithNamespace(program, [snapshot.mutator], service.type);
      compilerAssert(type.kind === "Namespace", "Versioned service must be a namespace");
      providerDefinitions.push(...getProviderDefinitions(context, type, snapshot.version?.value));
    }
  }

  if (providerDefinitions.length === 0) {
    $lib.reportDiagnostic(program, {
      code: "no-arm-resources",
      target: program.getGlobalNamespaceType(),
    });
    return;
  }

  for (const definition of providerDefinitions) {
    const { namespace, apiVersion } = definition;
    const outFolder = join(outputDir, `${namespace}/${apiVersion}`.toLowerCase());

    const types = generateTypes(program, definition);

    await emitFile(program, {
      path: join(outFolder, "types.json"),
      content: writeTypesJson(types),
    });

    await emitFile(program, {
      path: join(outFolder, "types.md"),
      content: writeMarkdown(types, `${namespace} @ ${apiVersion}`),
    });
  }

  program.trace("typespec-bicep", `typespec-bicep took ${Date.now() - start}ms`);
}
