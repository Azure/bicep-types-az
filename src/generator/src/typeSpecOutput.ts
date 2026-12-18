// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.
import path from 'path';
import { existsSync } from 'fs';
import { appendFile, copyFile, mkdir, readFile, rm, writeFile } from 'fs/promises';
import { BicepType, TypeReference, readTypesJson, writeMarkdown, writeTypesJson } from '@azure/bicep-types';
import { findRecursive, replaceRecursive } from './utils';

/**
 * Stages merged TypeSpec project outputs per destination directory and swaps them into place
 * only when every project targeting that directory succeeds.
 */
export class TypeSpecOutputStaging {
  private readonly stages = new Map<string, { stageDir: string; failed: boolean }>();
  private nextId = 0;

  constructor(private readonly tmpRoot: string) {}

  private getStage(outputDir: string) {
    let stage = this.stages.get(outputDir);
    if (!stage) {
      stage = { stageDir: path.join(this.tmpRoot, `_stage_${this.nextId++}`), failed: false };
      this.stages.set(outputDir, stage);
    }
    return stage;
  }

  async merge(sourceBasePath: string, outputDir: string): Promise<void> {
    const stage = this.getStage(outputDir);
    await mergeTypeSpecOutput(sourceBasePath, stage.stageDir);
  }

  markFailed(outputDir: string): void {
    this.getStage(outputDir).failed = true;
  }

  async commitAll(): Promise<void> {
    for (const [outputDir, { stageDir, failed }] of this.stages) {
      try {
        if (!failed) {
          await mkdir(stageDir, { recursive: true });
          await replaceRecursive(stageDir, outputDir);
        }
      } finally {
        await rm(stageDir, { recursive: true, force: true });
      }
    }
  }
}

/**
 * Merges the output of a single TypeSpec project into the shared output folder for its base path.
 * Several projects in one base path may emit the same <provider>/<api-version> folder, so colliding
 * type files are combined rather than overwritten.
 */
export async function mergeTypeSpecOutput(sourceBasePath: string, destinationBasePath: string): Promise<void> {
  for (const filePath of await findRecursive(sourceBasePath, () => true)) {
    const relativePath = path.relative(sourceBasePath, filePath);
    const destinationPath = path.join(destinationBasePath, relativePath);
    const fileName = path.basename(filePath);
    await mkdir(path.dirname(destinationPath), { recursive: true });

    if (fileName === 'types.md') {
      // Written alongside types.json below.
      continue;
    }

    if (fileName === 'log.out' && existsSync(destinationPath)) {
      await appendFile(destinationPath, await readFile(filePath));
      continue;
    }

    if (fileName !== 'types.json') {
      await copyFile(filePath, destinationPath);
      continue;
    }

    const sourceMarkdownPath = path.join(path.dirname(filePath), 'types.md');
    const destinationMarkdownPath = path.join(path.dirname(destinationPath), 'types.md');
    if (!existsSync(destinationPath)) {
      await copyFile(filePath, destinationPath);
      if (existsSync(sourceMarkdownPath)) {
        await copyFile(sourceMarkdownPath, destinationMarkdownPath);
      }
      continue;
    }

    const existingTypes = readTypesJson(await readFile(destinationPath, { encoding: 'utf8' }));
    const incomingTypes = readTypesJson(await readFile(filePath, { encoding: 'utf8' }));
    const mergedTypes = mergeTypeFiles(existingTypes, incomingTypes);
    await writeFile(destinationPath, writeTypesJson(mergedTypes));
    await writeFile(destinationMarkdownPath, writeMarkdown(mergedTypes, await getMarkdownHeading(destinationMarkdownPath)));
  }
}

/** Appends the incoming types, rebasing their internal type references past the existing types. */
export function mergeTypeFiles(existingTypes: BicepType[], incomingTypes: BicepType[]): BicepType[] {
  const offset = existingTypes.length;
  return [...existingTypes, ...incomingTypes.map(type => offsetTypeReferences(type, offset))];
}

function offsetTypeReferences<T>(value: T, offset: number): T {
  if (value instanceof TypeReference) {
    return new TypeReference(value.index + offset) as T;
  }
  if (Array.isArray(value)) {
    return value.map(item => offsetTypeReferences(item, offset)) as T;
  }
  if (value !== null && typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value).map(([key, item]) => [key, offsetTypeReferences(item, offset)])) as T;
  }
  return value;
}

async function getMarkdownHeading(markdownPath: string): Promise<string | undefined> {
  if (!existsSync(markdownPath)) {
    return undefined;
  }
  const firstLine = (await readFile(markdownPath, { encoding: 'utf8' })).split(/\r?\n/, 1)[0];
  return firstLine.startsWith('# ') ? firstLine.substring(2) : undefined;
}
