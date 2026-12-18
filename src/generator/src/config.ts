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
    dataprotection: true,
    dell: true,
    desktopvirtualization: true,
    devcenter: true,
    developerhub: true,
    deviceprovisioningservices: true,
    deviceregistry: true,
    deviceupdate: true,
    devopsinfrastructure: true,
    devtestlabs: true,
    digitalassets: true,
    discovery: true,
    dnsresolver: true,
    domainregistration: true,
    domainservices: true,
    durabletask: true,
    dynatrace: true,
    edge: true,
    edgemarketplace: true,
    edgeoperator: true,
  }
}

export function isTypeSpecEnabled(basePath: string): boolean {
  const firstBasePath = basePath.split('/')[0].toLowerCase();
  return config.useTypeSpec[firstBasePath] ?? false;
}