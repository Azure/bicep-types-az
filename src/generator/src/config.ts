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
    advisor: true,
    aiinfraoptimization: true,
    alertsmanagement: true,
    anyscale: true,
    apicenter: true,
    appcomplianceautomation: true,
    appconfiguration: true,
    attestation: true,
    awsconnector: true,
    'azure-kusto': true,
    'azure-native-integrations': true,
    azurearcdata: true,
    azuredatatransfer: true,
    azuredependencymap: true,
  }
}

export function isTypeSpecEnabled(basePath: string): boolean {
  const firstBasePath = basePath.split('/')[0].toLowerCase();
  return config.useTypeSpec[firstBasePath] ?? false;
}