// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.
import { execFileSync } from 'child_process';
import { readFileSync } from 'fs';
import path from 'path';
import yargs from 'yargs';
import { hideBin } from 'yargs/helpers';
import { BicepType, CrossFileTypeReference, readIndexJson, readTypesJson, TypeBaseKind } from '@azure/bicep-types';
import { Change, compareTypes, formatComment } from '../typeDiff';

const args = yargs(hideBin(process.argv)).strict()
  .option('base', { type: 'string', default: 'origin/main', desc: 'Git revision to compare with the working tree' })
  .option('head', { type: 'string', desc: 'Compare a Git revision instead of the working tree' })
  .option('markdown', { type: 'boolean', desc: 'Print a PR comment only when differences exist' })
  .conflicts('markdown', 'json')
  .option('json', { type: 'boolean', desc: 'Print machine-readable results' })
  .parseSync();

const cwd = path.resolve(__dirname, '../../../..');
function git(...parameters: string[]) {
  return execFileSync('git', ['--no-pager', ...parameters], { cwd, encoding: 'utf8', maxBuffer: 128 * 1024 * 1024 });
}
const base = git('rev-parse', '--verify', '--end-of-options', `${args.base}^{commit}`).trim();
const head = args.head ? git('rev-parse', '--verify', '--end-of-options', `${args.head}^{commit}`).trim() : undefined;
const changed = new Set(git('diff', '--no-renames', '--name-only', '-z', base, ...head ? [head] : [], '--', 'generated').split('\0'));

function snapshot(read: (file: string) => string) {
  const index = readIndexJson(read('index.json'));
  const files = new Map<string, BicepType[]>();
  function load(ref: CrossFileTypeReference) {
    const file = ref.relativePath;
    if (path.isAbsolute(file) || file.split(/[\\/]/).includes('..')) {
      throw new Error(`Invalid generated path: ${file}`);
    }
    let types = files.get(file);
    if (!types) {
      types = readTypesJson(read(file));
      files.set(file, types);
    }
    return types;
  }
  const groups = new Map<string, CrossFileTypeReference[]>();
  for (const [name, ref] of Object.entries(index.resources)) {
    groups.set(name, [ref]);
  }
  for (const [target, versions] of Object.entries(index.resourceFunctions)) {
    for (const [version, refs] of Object.entries(versions)) {
      groups.set(`${target}@${version}()`, refs);
    }
  }
  function entries(group: string) {
    const result = new Map<string, CrossFileTypeReference>();
    for (const ref of groups.get(group) ?? []) {
      const type = load(ref)[ref.index];
      let name = group;
      if (group.endsWith('()') && type?.type === TypeBaseKind.ResourceFunctionType) {
        name = `${group.slice(0, -2)}.${type.name}()`;
      } else if (group.endsWith('()') || type?.type !== TypeBaseKind.ResourceType) {
        throw new Error(`Invalid index entry ${group} at ${ref.relativePath}#${ref.index}`);
      }
      if (result.has(name)) {
        throw new Error(`Duplicate entry ${name}`);
      }
      result.set(name, ref);
    }
    return result;
  }
  return { groups, entries, load };
}

const before = snapshot(file => git('show', `${base}:generated/${file}`));
const after = snapshot(file => head ? git('show', `${head}:generated/${file}`) : readFileSync(path.join(cwd, 'generated', file), 'utf8'));
const changes: Change[] = [];
let compared = 0;
let skipped = 0;
for (const group of [...new Set([...before.groups.keys(), ...after.groups.keys()])].sort()) {
  const left = before.groups.get(group);
  const right = after.groups.get(group);
  if (left && right && left.length === right.length && left.every((ref, i) =>
    ref.relativePath === right[i].relativePath && ref.index === right[i].index && !changed.has(`generated/${ref.relativePath}`))) {
    skipped += left.length;
    continue;
  }
  const oldEntries = before.entries(group);
  const newEntries = after.entries(group);
  for (const name of [...new Set([...oldEntries.keys(), ...newEntries.keys()])].sort()) {
    const a = oldEntries.get(name);
    const b = newEntries.get(name);
    if (a && b) {
      compared++;
      changes.push(...compareTypes(before.load(a), a, after.load(b), b, name));
    } else {
      changes.push({ path: name, severity: a ? 'breaking' : 'additive', message: a ? 'entry removed' : 'entry added' });
    }
  }
}
if (args.markdown) {
  process.stdout.write(formatComment(compared, changes));
} else if (args.json) {
  console.log(JSON.stringify({ base, compared, skipped, changes }, null, 2));
} else {
  console.log(`Compared ${compared} entries against ${base}; skipped ${skipped} unchanged entries.`);
  for (const severity of ['breaking', 'review', 'additive']) {
    const items = changes.filter(change => change.severity === severity);
    console.log(`\n${severity.toUpperCase()} (${items.length})`);
    for (const item of items) {
      console.log(`  ${item.path}: ${item.message}`);
    }
  }
}
if (changes.some(change => change.severity === 'breaking')) {
  process.exitCode = 2;
}
