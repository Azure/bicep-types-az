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
    programmableconnectivity: true,
    providerhub: true,
    purestorage: true,
    purview: true,
    quantum: true,
    quota: true,
    recoveryservices: true,
    recoveryservicesbackup: true,
    recoveryservicesdatareplication: true,
    recoveryservicessiterecovery: true,
    redhatopenshift: true,
    redis: true,
    redisenterprise: true,
    relationships: true,
    relay: true,
    reservations: true,
    resourcegraph: true,
    resourcehealth: true,
    resources: true,
  }
}

export function isTypeSpecEnabled(basePath: string): boolean {
  const firstBasePath = basePath.split('/')[0].toLowerCase();
  return config.useTypeSpec[firstBasePath] ?? false;
}