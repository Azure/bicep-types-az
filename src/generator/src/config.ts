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
    help: true,
    horizondb: true,
    hybridaks: true,
    hybridcompute: true,
    hybridconnectivity: true,
    hybridkubernetes: true,
    imagebuilder: true,
    informatica: true,
    iothub: true,
    iotoperations: true,
    iotoperationsdataprocessor: true,
    iotoperationsmq: true,
    iotoperationsorchestrator: true,
    keyvault: true,
    kubernetesconfiguration: true,
    liftrarize: true,
    liftrcommvault: true,
    liftrhyperexecute: true,
    liftrmongodb: true,
    liftrpinecone: true,
  }
}

export function isTypeSpecEnabled(basePath: string): boolean {
  const firstBasePath = basePath.split('/')[0].toLowerCase();
  return config.useTypeSpec[firstBasePath] ?? false;
}