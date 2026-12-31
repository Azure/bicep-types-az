// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

// Lowercase service folders that still need AutoRest.
const typeSpecOptOuts = new Set([
  // Swagger only.
  'addons',
  'adhybridhealthservice',
  'agrifood',
  'analysisservices',
  'appplatform',
  'automanage',
  'azsadmin',
  'azureactivedirectory',
  'azuredata',
  'azureintegrationspaces',
  'azurestack',
  'baremetalinfrastructure',
  'blueprint',
  'cloudshell',
  'connectedvmware',
  'cpim',
  'customer-insights',
  'customerlockbox',
  'customproviders',
  'datacatalog',
  'datalake-analytics',
  'datalake-store',
  'datashare',
  'devops',
  'devspaces',
  'dfp',
  'digitaltwins',
  'dnc',
  'edgeorderpartner',
  'engagementfabric',
  'enterpriseknowledgegraph',
  'fluidrelay',
  'graphservicesprod',
  'hybridcloud',
  'hybridnetwork',
  'intune',
  'iotcentral',
  'iotspaces',
  'labservices',
  'm365securityandcompliance',
  'machinelearning',
  'managednetwork',
  'managedservices',
  'managementpartner',
  'mariadb',
  'marketplacenotifications',
  'marketplaceordering',
  'migrateprojects',
  'mysqldiscovery',
  'oep',
  'offazurespringboot',
  'operationsmanagement',
  'powerbiembedded',
  'powerbiprivatelinks',
  'recommendationsservice',
  'resourcemover',
  'scheduler',
  'scom',
  'securityandcompliance',
  'service-map',
  'servicefabricmesh',
  'softwareplan',
  'storageimportexport',
  'storagepool',
  'streamanalytics',
  'synapse',
  'syntex',
  'testbase',
  'timeseriesinsights',
  'vi',
  'vmwarecloudsimple',
  'windowsesu',
  'windowsiot',
  'workloadmonitor',

  // TypeSpec is only available for the data plane.
  'orbital',
  'riskiq',

  // No ARM resources emitted.
  'commerce',
  'purviewpolicy',
  'solutions',

  // Existing Swagger contracts have not yet been compared with TypeSpec.
  'databasewatcher',
  'fileshares',
  'impact',
  'kubernetesruntime',
  'monitoringservice',
  'oracle',
  'standbypool',

  // Separate migration pending after restoring WriteOnly on credentials (#2952).
  'cognitiveservices',
  // Fixed-name routes and site extension scopes need the emitter changes in #2950.
  'web',

  // Long-running actions lose their typed final result.
  'networkcloud',
  'servicebus',

  // ReadOnly or WriteOnly changes on membership, configuration or nested properties.
  'apimanagement',
  'automation',
  'confluent',
  'network',
  'platformvalidation',

  // Previously unconstrained inputs narrow to concrete types.
  'app',
  'datafactory',
  'portal',
  'vmware',

  // Previously accepted enum values or discriminator variants are lost.
  'databox',
  'datamigration',
  'securityinsights',
  'storagemover',

  // Widespread discriminator narrowing needs compatibility review.
  'cdn',
  'machinelearningservices',

  // Scoped and unscoped report actions share a key but require different inputs.
  'carbon',
  // Fleet member etag is lost and clusterResourceId becomes required.
  'containerservice',
  // Price sheet download loses response fields.
  'cost-management',
  // checkPolicyRestrictions requires resourceDetails.
  'policyinsights',
  // External Swagger references leave pricing properties empty.
  'security',
  // Service variants require partitionDescription and serviceTypeName.
  'servicefabricmanagedclusters',
  // Job version names change from integers to strings.
  'sql',
  // Policy names narrow to fixed literals.
  'storage',
  // Heat map names lose the 'default' constraint.
  'trafficmanager',
]);

export function isTypeSpecEnabled(basePath: string): boolean {
  return !typeSpecOptOuts.has(basePath.split('/')[0].toLowerCase());
}
