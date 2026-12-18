// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.
import os from 'os';
import path from 'path';
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'fs/promises';
import { ObjectTypePropertyFlags, ScopeType, TypeBaseKind, TypeFactory, readTypesJson, writeMarkdown, writeTypesJson } from '@azure/bicep-types';
import { TypeSpecOutputStaging, mergeTypeSpecOutput } from '../src/typeSpecOutput';

describe('mergeTypeSpecOutput', () => {
  let tmpDir: string;

  beforeEach(async () => {
    tmpDir = await mkdtemp(path.join(os.tmpdir(), 'typespec-output-test-'));
  });

  afterEach(async () => {
    await rm(tmpDir, { recursive: true, force: true });
  });

  it('combines type files that two projects emit for the same provider and API version', async () => {
    const destination = path.join(tmpDir, 'out');
    await writeProjectOutput(path.join(tmpDir, 'first'), 'Microsoft.Test/foos', 'first log\n');
    await writeProjectOutput(path.join(tmpDir, 'second'), 'Microsoft.Test/bars', 'second log\n');

    await mergeTypeSpecOutput(path.join(tmpDir, 'first'), destination);
    await mergeTypeSpecOutput(path.join(tmpDir, 'second'), destination);

    const typesFolder = path.join(destination, 'microsoft.test', '2024-01-01');
    const types = readTypesJson(await readFile(path.join(typesFolder, 'types.json'), { encoding: 'utf8' }));
    const resources = types.flatMap(type => type.type === TypeBaseKind.ResourceType ? [type] : []);
    expect(resources.map(resource => resource.name)).toEqual(['Microsoft.Test/foos@2024-01-01', 'Microsoft.Test/bars@2024-01-01']);
    for (const resource of resources) {
      const body = types[resource.body.index];
      expect(body.type).toBe(TypeBaseKind.ObjectType);
      expect(body.type === TypeBaseKind.ObjectType && body.name).toBe(`${resource.name.split('@')[0]}Body`);
      const nameType = body.type === TypeBaseKind.ObjectType ? types[body.properties.name.type.index] : undefined;
      expect(nameType?.type).toBe(TypeBaseKind.StringType);
    }

    const markdown = await readFile(path.join(typesFolder, 'types.md'), { encoding: 'utf8' });
    expect(markdown.split('\n')[0]).toBe('# Microsoft.Test @ 2024-01-01');
    expect(markdown).toContain('## Resource Microsoft.Test/foos@2024-01-01');
    expect(markdown).toContain('## Resource Microsoft.Test/bars@2024-01-01');
    expect(await readFile(path.join(destination, 'log.out'), { encoding: 'utf8' })).toBe('first log\nsecond log\n');
  });

  it('preserves existing output when a project targeting the same destination fails', async () => {
    const destination = path.join(tmpDir, 'out');
    await writeProjectOutput(destination, 'Microsoft.Test/existing', 'existing log\n');
    await writeProjectOutput(path.join(tmpDir, 'first'), 'Microsoft.Test/newOne', 'first log\n');

    const staging = new TypeSpecOutputStaging(path.join(tmpDir, 'staging'));
    await staging.merge(path.join(tmpDir, 'first'), destination);
    staging.markFailed(destination);
    await staging.commitAll();

    const typesFolder = path.join(destination, 'microsoft.test', '2024-01-01');
    const types = readTypesJson(await readFile(path.join(typesFolder, 'types.json'), { encoding: 'utf8' }));
    const resources = types.flatMap(type => type.type === TypeBaseKind.ResourceType ? [type] : []);
    expect(resources.map(resource => resource.name)).toEqual(['Microsoft.Test/existing@2024-01-01']);
  });

  it('replaces existing output only after all staged projects succeed', async () => {
    const destination = path.join(tmpDir, 'out');
    await writeProjectOutput(destination, 'Microsoft.Test/stale', 'stale log\n');
    await writeProjectOutput(path.join(tmpDir, 'first'), 'Microsoft.Test/foos', 'first log\n');
    await writeProjectOutput(path.join(tmpDir, 'second'), 'Microsoft.Test/bars', 'second log\n');

    const staging = new TypeSpecOutputStaging(path.join(tmpDir, 'staging'));
    await staging.merge(path.join(tmpDir, 'first'), destination);
    await staging.merge(path.join(tmpDir, 'second'), destination);
    await staging.commitAll();

    const typesFolder = path.join(destination, 'microsoft.test', '2024-01-01');
    const types = readTypesJson(await readFile(path.join(typesFolder, 'types.json'), { encoding: 'utf8' }));
    const resources = types.flatMap(type => type.type === TypeBaseKind.ResourceType ? [type] : []);
    expect(resources.map(resource => resource.name)).toEqual(['Microsoft.Test/foos@2024-01-01', 'Microsoft.Test/bars@2024-01-01']);
  });

  async function writeProjectOutput(outputDir: string, resourceType: string, log: string) {
    const factory = new TypeFactory();
    factory.addAnyType();
    const nameType = factory.addStringType();
    const body = factory.addObjectType(`${resourceType}Body`, {
      name: { type: nameType, flags: ObjectTypePropertyFlags.Required, description: 'The name.' },
      enabled: { type: factory.addBooleanType(), flags: ObjectTypePropertyFlags.None },
    });
    factory.addResourceType(`${resourceType}@2024-01-01`, body, ScopeType.ResourceGroup, ScopeType.ResourceGroup);

    const typesFolder = path.join(outputDir, 'microsoft.test', '2024-01-01');
    await mkdir(typesFolder, { recursive: true });
    await writeFile(path.join(typesFolder, 'types.json'), writeTypesJson(factory.types));
    await writeFile(path.join(typesFolder, 'types.md'), writeMarkdown(factory.types, 'Microsoft.Test @ 2024-01-01'));
    await writeFile(path.join(outputDir, 'log.out'), log);
  }
});
