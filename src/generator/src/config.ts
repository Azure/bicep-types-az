// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

interface GeneratorConfig {
  /**
   * When true, the generator invokes only the TypeSpec emitter for a given base path. Existing
   * AutoRest output is retained as a fallback for types TypeSpec does not emit.
   */
  useTypeSpec: Record<string, boolean>;
}

const config: GeneratorConfig = {
  useTypeSpec: {
    dns: true,
    'cosmos-db': true,
    azurefleet: true,
    azurelargeinstance: true,
    azureresiliencemanagement: true,
    azurestackhci: true,
    batch: true,
    billing: true,
    billingbenefits: true,
    billingtrust: true,
    botservice: true,
    carbon: true,
    certificateregistration: true,
    chaos: true,
    cloudhealth: true,
    codesigning: true,
    cognitiveservices: true,
    communication: true,
    communitytraining: true,
    compute: true,
  }
}

export function isTypeSpecEnabled(basePath: string): boolean {
  const firstBasePath = basePath.split('/')[0].toLowerCase();
  return config.useTypeSpec[firstBasePath] ?? false;
}