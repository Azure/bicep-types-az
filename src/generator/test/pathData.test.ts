// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.
import os from 'os';
import path from 'path';
import { mkdir, mkdtemp, rm, writeFile } from 'fs/promises';
import { getPathData } from '../src/pathData';

describe('getPathData', () => {
  let inputBaseDir: string;
  let specsPath: string;
  let tmpOutputPath: string;
  let outputBaseDir: string;

  beforeEach(async () => {
    inputBaseDir = await mkdtemp(path.join(os.tmpdir(), 'path-data-test-'));
    specsPath = path.join(inputBaseDir, 'specification');
    tmpOutputPath = path.join(inputBaseDir, 'tmp');
    outputBaseDir = path.join(inputBaseDir, 'output');
    await mkdir(specsPath, { recursive: true });
  });

  afterEach(async () => {
    await rm(inputBaseDir, { recursive: true, force: true });
  });

  it('defaults new folders to TypeSpec with or without an ARM readme', async () => {
    await createTypeSpecProject('contoso/Widgets');
    await createFile('contoso/resource-manager/readme.md');
    await createTypeSpecProject('fabrikam/Devices');

    const result = await getPathData(specsPath, undefined, inputBaseDir, tmpOutputPath, outputBaseDir);
    expect(result.map(entry => entry.outputDir)).toEqual([
      `${outputBaseDir}/_tsp/contoso`,
      `${outputBaseDir}/_tsp/fabrikam`,
    ]);
  });

  it('returns one TypeSpec entry per config and ignores readmes for enabled base paths', async () => {
    const firstConfig = await createTypeSpecProject('dns/resource-manager/Microsoft.Network/Dns');
    const secondConfig = await createTypeSpecProject('dns/resource-manager/Microsoft.Network/PrivateDns');
    await createFile('dns/resource-manager/readme.md');
    await createFile('dns/resource-manager/Orphan/tspconfig.yaml');

    const result = await getPathData(specsPath, undefined, inputBaseDir, tmpOutputPath, outputBaseDir);

    expect(result).toEqual([
      {
        kind: 'typespec',
        typeSpecConfigPath: firstConfig,
        relativeSourcePath: path.relative(inputBaseDir, firstConfig),
        tmpOutputDir: `${tmpOutputPath}/dns_0`,
        outputDir: `${outputBaseDir}/_tsp/dns`,
      },
      {
        kind: 'typespec',
        typeSpecConfigPath: secondConfig,
        relativeSourcePath: path.relative(inputBaseDir, secondConfig),
        tmpOutputDir: `${tmpOutputPath}/dns_1`,
        outputDir: `${outputBaseDir}/_tsp/dns`,
      },
    ]);
  });

  it('ignores data-plane TypeSpec projects', async () => {
    const managementConfig = await createTypeSpecProject('dns/resource-manager/Microsoft.Network/Dns');
    await createTypeSpecProject('dns/data-plane/datamap');
    await createTypeSpecProject('dns/Azure.Dns', `options:
  "@azure-tools/typespec-autorest":
    azure-resource-provider-folder: "data-plane"
`);

    const result = await getPathData(specsPath, undefined, inputBaseDir, tmpOutputPath, outputBaseDir);

    expect(result.map(entry => entry.kind === 'typespec' && entry.typeSpecConfigPath)).toEqual([managementConfig]);
    expect(result[0].outputDir).toBe(`${outputBaseDir}/_tsp/dns`);
  });

  it('returns resource-manager readmes with deterministic suffixes for AutoRest base paths', async () => {
    const firstReadme = await createFile('contoso/resource-manager/readme.md');
    const secondReadme = await createFile('contoso/secondary/resource-manager/readme.md');
    await createTypeSpecProject('contoso/data-plane/Contoso.Widgets');
    await createFile('contoso/resource-manager/Orphan/tspconfig.yaml');

    const result = await getPathData(specsPath, undefined, inputBaseDir, tmpOutputPath, outputBaseDir);

    expect(result.map(entry => entry.kind)).toEqual(['autorest', 'autorest']);
    expect(result.map(entry => entry.relativeSourcePath)).toEqual([
      path.relative(inputBaseDir, firstReadme),
      path.relative(inputBaseDir, secondReadme),
    ]);
    expect(result.map(entry => entry.outputDir)).toEqual([
      `${outputBaseDir}/contoso_0`,
      `${outputBaseDir}/contoso_1`,
    ]);
  });

  it('honors case-insensitive opt-outs and rejects a missing AutoRest source', async () => {
    await createTypeSpecProject('Commerce/Usage');
    const plan = () => getPathData(specsPath, undefined, inputBaseDir, tmpOutputPath, outputBaseDir);
    await expect(plan()).rejects.toThrow('No ARM readme found for \'commerce\'');
    const readmePath = await createFile('Commerce/resource-manager/readme.md');
    await expect(plan()).resolves.toMatchObject([{ kind: 'autorest', readmePath }]);
  });

  it.each(['contoso', 'contoso_1'])('blocks an implicit migration of %s before full cleanup', async folder => {
    await createTypeSpecProject('contoso/Widgets');
    await createFile('contoso/resource-manager/readme.md');
    await mkdir(path.join(outputBaseDir, folder), { recursive: true });

    await expect(getPathData(specsPath, undefined, inputBaseDir, tmpOutputPath, outputBaseDir))
      .rejects.toThrow('Move existing AutoRest output');
  });

  it('allows migration after staging legacy output and rejects an implicit switch back', async () => {
    await createTypeSpecProject('contoso/Widgets');
    await mkdir(path.join(outputBaseDir, '_legacy', 'contoso_0'), { recursive: true });
    await mkdir(path.join(outputBaseDir, '_tsp', 'other'), { recursive: true });
    await createFile('other/resource-manager/readme.md');

    await expect(getPathData(specsPath, 'contoso', inputBaseDir, tmpOutputPath, outputBaseDir))
      .resolves.toMatchObject([{ kind: 'typespec' }]);
    await expect(getPathData(specsPath, undefined, inputBaseDir, tmpOutputPath, outputBaseDir))
      .rejects.toThrow('Refusing to switch');
  });

  it('filters base paths case-insensitively and rejects an unmatched prefix', async () => {
    await createTypeSpecProject('dns/resource-manager/Microsoft.Network/Dns');
    await createFile('contoso/resource-manager/readme.md');

    const result = await getPathData(specsPath, 'DNS', inputBaseDir, tmpOutputPath, outputBaseDir);

    expect(result).toHaveLength(1);
    expect(result[0].kind).toBe('typespec');
    await expect(getPathData(specsPath, 'missing', inputBaseDir, tmpOutputPath, outputBaseDir))
      .rejects.toBe(`Unable to find specs in folder ${inputBaseDir}`);
  });

  it('accepts comma-separated path prefixes', async () => {
    await createTypeSpecProject('dns/resource-manager/Microsoft.Network/Dns');
    await createFile('contoso/resource-manager/readme.md');
    await createFile('other/resource-manager/readme.md');

    const result = await getPathData(specsPath, ' contoso , DNS ', inputBaseDir, tmpOutputPath, outputBaseDir);

    expect(result.map(entry => entry.kind)).toEqual(['autorest', 'typespec']);
  });

  async function createTypeSpecProject(relativeDir: string, config = ''): Promise<string> {
    const configPath = await createFile(`${relativeDir}/tspconfig.yaml`, config);
    await createFile(`${relativeDir}/main.tsp`);
    return configPath;
  }

  async function createFile(relativePath: string, contents = ''): Promise<string> {
    const filePath = path.join(specsPath, relativePath);
    await mkdir(path.dirname(filePath), { recursive: true });
    await writeFile(filePath, contents);
    return filePath;
  }
});
