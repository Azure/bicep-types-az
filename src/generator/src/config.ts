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
    agricultureplatform: true,
    aiinfraoptimization: true,
    alertsmanagement: true,
    anyscale: true,
    apicenter: true,
    appcomplianceautomation: true,
    appconfiguration: true,
    applink: true,
    attestation: true,
    awsconnector: true,
    'azure-kusto': true,
    'azure-native-integrations': true,
    azurearcdata: true,
    azuredatatransfer: true,
    azuredependencymap: true,
    computebulkactions: true,
    computelimit: true,
    computeschedule: true,
    confidentialledger: true,
    connectedcache: true,
    consumption: true,
    containerinstance: true,
    containerstorage: true,
    contosowidgetmanager: true,
    dashboard: true,
    databasefleetmanager: true,
    databoxedge: true,
    databricks: true,
    edgeorder: true,
    edgezones: true,
    education: true,
    elastic: true,
    elasticsan: true,
    eventgrid: true,
    eventhub: true,
    ews: true,
    extendedlocation: true,
    fabric: true,
    fist: true,
    frontdoor: true,
    gcpconnector: true,
    'github-network': true,
    guestconfiguration: true,
    hanaonazure: true,
    hardwaresecuritymodules: true,
    hdinsight: true,
    healthbot: true,
    healthcareapis: true,
    healthdataaiservices: true,
    managedoperations: true,
    manufacturingplatform: true,
    networkfunction: true,
    networksecurity: true,
    newrelic: true,
    nginx: true,
    notificationhubs: true,
    onlineexperimentation: true,
    operationalinsights: true,
    orbitalplanetarycomputer: true,
    paloaltonetworks: true,
    peering: true,
    playwrighttesting: true,
    portalservices: true,
    postgresql: true,
    postgresqlhsc: true,
    powerbidedicated: true,
    powerplatform: true,
    professionalservice: true,
    programenrollment: true,
    resourceconnector: true,
    storagecache: true,
    storagediscovery: true,
    storagesync: true,
    subscription: true,
    support: true,
    terraform: true,
    verifiedid: true,
    webpubsub: true,
    widget: true,
    windows365: true,
  }
}

export function isTypeSpecEnabled(basePath: string): boolean {
  const firstBasePath = basePath.split('/')[0].toLowerCase();
  return config.useTypeSpec[firstBasePath] ?? false;
}