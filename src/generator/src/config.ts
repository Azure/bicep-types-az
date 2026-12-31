// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

// Lowercase service folders with TypeSpec projects that still need AutoRest.
// Swagger-only folders are discovered automatically.
export const typeSpecOptOuts: ReadonlySet<string> = new Set([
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
