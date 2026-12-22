// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.
import { BicepType, TypeBaseKind, TypeFile } from '@azure/bicep-types';
import { legacyOutputFolder, typeSpecOutputFolder } from '../pathData';

const deploymentEntries = [
  'deployments', 'deployments:cancel', 'deployments:validate', 'deployments:exportTemplate',
  'deployments:whatIf', ':calculateTemplateHash',
];

// Keys identify frozen AutoRest source directories. A colon separates an action
// from its target; an empty target denotes a provider-level action.
export const legacyFallbacks: Record<string, string[]> = {
  // Only a subset of the original Insights projects target this version.
  'applicationinsights/microsoft.insights/2015-05-01': [
    'components', 'components/analyticsItems', 'components/myAnalyticsItems', 'webtests', 'workbooks', 'myWorkbooks',
  ],
  // ClassicAdmin and RoleAssignment cover different versions than RoleDefinitions.
  'authorization/microsoft.authorization/2015-07-01': ['roleDefinitions', 'roleAssignments'],
  'authorization/microsoft.authorization/2022-04-01': ['roleDefinitions'],
  // RegistryTasks targets this preview, but Registry does not.
  'containerregistry_0/microsoft.containerregistry/2025-03-01-preview': [
    'registries', 'registries/packages/archives', 'registries/packages/archives/versions', 'registries/cacheRules',
    'registries/connectedRegistries', 'registries/credentialSets', 'registries/exportPipelines', 'registries/importPipelines',
    'registries/pipelineRuns', 'registries/privateEndpointConnections', 'registries/replications', 'registries/scopeMaps',
    'registries/tokens', 'registries/webhooks',
    ':checkNameAvailability', 'registries:importImage', 'registries:listCredentials', 'registries:regenerateCredential',
    'registries:generateCredentials', 'registries/webhooks:ping', 'registries/webhooks:listEvents',
    'registries/webhooks:getCallbackConfig', 'registries/connectedRegistries:deactivate',
  ],
  // The vaults project omits the operationResults pseudo-resource.
  ...Object.fromEntries([
    '2025-02-01', '2025-08-01', '2026-01-01', '2026-02-01', '2026-03-31-preview', '2026-05-01',
    '2026-05-31-preview', '2026-07-01', '2026-08-31-preview', '2026-10-31-preview', '2026-11-01',
  ].map(version => [`recoveryservices/microsoft.recoveryservices/${version}`, ['vaults/operationResults']])),
  // TypeSpec covers resourcesHistory but not the provider-level resources query.
  'resourcegraph/microsoft.resourcegraph/2021-06-01-preview': [':resources'],
  // Other Resources projects share these versions with the deployment and resource group APIs.
  'resources_7/microsoft.resources/2020-10-01': deploymentEntries,
  'resources_7/microsoft.resources/2024-03-01': deploymentEntries,
  'resources_11/microsoft.resources/2020-10-01': ['resourceGroups', 'tags'],
  'resources_11/microsoft.resources/2024-03-01': ['resourceGroups', 'tags'],
};

function entryKey(type: BicepType) {
  if (type.type === TypeBaseKind.ResourceType) {
    return type.name.toLowerCase();
  }
  if (type.type === TypeBaseKind.ResourceFunctionType) {
    return `${type.resourceType}@${type.apiVersion}:${type.name}`.toLowerCase();
  }
  return undefined;
}

export function selectLegacyFallbacks(files: TypeFile[], approvals: Record<string, string[]>): TypeFile[] {
  const current = new Set<string>();
  const paths = new Set(files.map(file => file.relativePath));
  for (const directory of Object.keys(approvals)) {
    if (!paths.has(`${legacyOutputFolder}/${directory}/types.json`)) {
      throw new Error(`Missing approved legacy file for ${directory}`);
    }
  }
  for (const file of files) {
    if (file.relativePath.startsWith(`${typeSpecOutputFolder}/`)) {
      for (const type of file.types) {
        const key = entryKey(type);
        if (key) current.add(key);
      }
    }
  }

  const selected = new Set<string>();
  return files.map(file => {
    if (!file.relativePath.startsWith(`${legacyOutputFolder}/`)) return file;

    const [, source, provider, version] = file.relativePath.split('/');
    const directory = `${source}/${provider}/${version}`;
    const base = source.replace(/_\d+$/, '');
    const covered = paths.has(`${typeSpecOutputFolder}/${base}/${provider}/${version}/types.json`);
    const entries = approvals[directory];
    if (!covered && !entries) return file;
    if (!covered || !entries) {
      throw new Error(`Reconcile overlapping TypeSpec and legacy output for ${directory}`);
    }

    const approved = new Set(entries.map(entry => {
      const [target, action] = entry.split(':');
      return `${provider}${target ? `/${target}` : ''}@${version}${action ? `:${action}` : ''}`.toLowerCase();
    }));
    if (approved.size !== entries.length) throw new Error(`Duplicate legacy approval in ${directory}`);
    const pending = new Set(approved);
    // Never compact the array: references point into the original file on disk.
    const types = file.types.map(type => {
      const key = entryKey(type);
      if (!key) return type;
      if (current.has(key) || !approved.has(key)) return { type: TypeBaseKind.AnyType } as const;
      if (selected.has(key)) throw new Error(`Duplicate legacy fallback ${key} in ${directory}`);
      pending.delete(key);
      selected.add(key);
      return type;
    });
    if (pending.size) {
      throw new Error(`Missing or superseded legacy approvals in ${directory}: ${[...pending].join(', ')}`);
    }
    return { ...file, types };
  });
}
