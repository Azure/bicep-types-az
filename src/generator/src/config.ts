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
    liftrqumulo: true,
    liftrweightsandbiases: true,
    loadtestservice: true,
    logic: true,
    maintenance: true,
    managednetworkfabric: true,
    management: true,
    maps: true,
    marketplace: true,
    marketplacecatalog: true,
    migrate: true,
    mission: true,
    mongocluster: true,
    monitor: true,
    msi: true,
    mysql: true,
    napster: true,
    netapp: true,
  }
}

export function isTypeSpecEnabled(basePath: string): boolean {
  const firstBasePath = basePath.split('/')[0].toLowerCase();
  return config.useTypeSpec[firstBasePath] ?? false;
}