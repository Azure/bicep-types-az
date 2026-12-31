// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.
import path from 'path';
import { existsSync, readFileSync } from 'fs';
import { readdir } from 'fs/promises';
import * as yaml from 'js-yaml';
import { typeSpecOptOuts } from './config';
import { findRecursive, lowerCaseCompare } from './utils';

// Contains TypeSpec-generated types, which take precedence over AutoRest-generated types.
export const typeSpecOutputFolder = '_tsp';
// Preserves older AutoRest-generated types that can no longer be regenerated.
export const legacyOutputFolder = '_legacy';

type CommonPathData = {
  relativeSourcePath: string;
  tmpOutputDir: string;
  outputDir: string;
};

export type PathData = CommonPathData & (
  | { kind: 'typespec'; typeSpecConfigPath: string }
  | { kind: 'autorest'; readmePath: string; bicepReadmePath: string }
);

type TypeSpecConfig = {
  options?: Record<string, Record<string, unknown> | undefined>;
};

type SourcePath =
  | { kind: 'typespec'; basePath: string; typeSpecConfigPath: string }
  | { kind: 'autorest'; basePath: string; readmePath: string };

export async function getPathData(specsPath: string, pathPrefix: string | undefined, inputBaseDir: string, tmpOutputPath: string, outputBaseDir: string): Promise<PathData[]> {
  const pathPrefixes = pathPrefix
    ?.split(',')
    .map(prefix => prefix.trim())
    .filter(prefix => prefix.length > 0);
  const sourcePaths = (await findSourcePaths(specsPath, pathPrefixes))
    .sort((a, b) => lowerCaseCompare(getSourcePath(a), getSourcePath(b)));
  if (sourcePaths.length === 0) {
    throw `Unable to find specs in folder ${inputBaseDir}`;
  }

  await checkSourceTransitions(sourcePaths, outputBaseDir);

  return sourcePaths.map((source, index, allSources): PathData => {
    const sourcesInBasePath = allSources.filter(x => x.basePath === source.basePath);
    const sourceIndex = sourcesInBasePath.indexOf(source);
    const tmpOutputBasePath = sourcesInBasePath.length > 1 ? `${source.basePath}_${sourceIndex}` : source.basePath;

    if (source.kind === 'typespec') {
      return {
        kind: 'typespec',
        typeSpecConfigPath: source.typeSpecConfigPath,
        relativeSourcePath: path.relative(inputBaseDir, source.typeSpecConfigPath),
        tmpOutputDir: `${tmpOutputPath}/${tmpOutputBasePath}`,
        outputDir: `${outputBaseDir}/${typeSpecOutputFolder}/${source.basePath}`,
      };
    }

    return {
      kind: 'autorest',
      readmePath: source.readmePath,
      bicepReadmePath: `${path.dirname(source.readmePath)}/readme.bicep.md`,
      relativeSourcePath: path.relative(inputBaseDir, source.readmePath),
      tmpOutputDir: `${tmpOutputPath}/${tmpOutputBasePath}`,
      outputDir: `${outputBaseDir}/${tmpOutputBasePath}`,
    };
  });
}

async function findSourcePaths(specsPath: string, pathPrefixes: string[] | undefined): Promise<SourcePath[]> {
  const files = await findRecursive(specsPath, filePath => {
    const fileName = path.basename(filePath).toLowerCase();
    return fileName === 'tspconfig.yaml' || (fileName === 'readme.md' && filePath.split(path.sep).includes('resource-manager'));
  });

  const sources: SourcePath[] = [];
  const typeSpecPaths = new Set<string>();
  const autoRestPaths = new Set<string>();
  for (const filePath of files) {
    const basePath = path.relative(specsPath, filePath).split(path.sep)[0].toLowerCase();
    if (pathPrefixes?.length && !pathPrefixes.some(prefix => lowerCaseCompare(prefix, basePath) === 0)) {
      continue;
    }
    if (path.basename(filePath).toLowerCase() === 'readme.md') {
      sources.push({ kind: 'autorest', basePath, readmePath: filePath });
      autoRestPaths.add(basePath);
    } else if (existsSync(path.join(path.dirname(filePath), 'main.tsp')) && !isDataPlaneTypeSpecProject(filePath)) {
      sources.push({ kind: 'typespec', basePath, typeSpecConfigPath: filePath });
      typeSpecPaths.add(basePath);
    }
  }
  for (const basePath of typeSpecPaths) {
    if (typeSpecOptOuts.has(basePath) && !autoRestPaths.has(basePath)) {
      throw new Error(`No ARM readme found for '${basePath}', which is opted out of TypeSpec.`);
    }
  }
  return sources.filter(({ kind, basePath }) => {
    const useTypeSpec = typeSpecPaths.has(basePath) && !typeSpecOptOuts.has(basePath);
    return kind === (useTypeSpec ? 'typespec' : 'autorest');
  });
}

// Full generation deletes unplanned AutoRest folders, even if a TypeSpec project fails.
// Require an explicit migration before either generator can replace the other.
async function checkSourceTransitions(sources: SourcePath[], outputBaseDir: string) {
  if (!existsSync(outputBaseDir)) {
    return;
  }
  const autoRestPaths = new Set<string>();
  for (const entry of await readdir(outputBaseDir, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      const name = entry.name.toLowerCase();
      autoRestPaths.add(name);
      autoRestPaths.add(name.replace(/_\d+$/, ''));
    }
  }
  for (const { kind, basePath } of sources) {
    if (kind === 'typespec' && autoRestPaths.has(basePath)) {
      throw new Error(`Move existing AutoRest output for '${basePath}' to ${legacyOutputFolder} and review the migration, or add it to typeSpecOptOuts.`);
    }
    if (kind === 'autorest' && existsSync(path.join(outputBaseDir, typeSpecOutputFolder, basePath))) {
      throw new Error(`Refusing to switch '${basePath}' back to AutoRest while TypeSpec output exists.`);
    }
  }
}

function isDataPlaneTypeSpecProject(configPath: string): boolean {
  if (configPath.split(path.sep).includes('data-plane')) {
    return true;
  }

  const contents = readFileSync(configPath, { encoding: 'utf8' });
  const config = contents.trim() ? yaml.load(contents) as TypeSpecConfig | undefined : undefined;
  return config?.options?.['@azure-tools/typespec-autorest']?.['azure-resource-provider-folder'] === 'data-plane';
}

function getSourcePath(source: SourcePath): string {
  return source.kind === 'typespec' ? source.typeSpecConfigPath : source.readmePath;
}
