// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.
import { execFileSync } from 'child_process';
import { readFileSync } from 'fs';
import path from 'path';
import { BicepType, CrossFileTypeReference, readIndexJson, readTypesJson, TypeBaseKind } from '@azure/bicep-types';
import { Change } from './changes';
import { compareTypes } from './compare';

const cwd = path.resolve(__dirname, '../../../..');
function git(...parameters: string[]) {
  return execFileSync('git', ['--no-pager', ...parameters], { cwd, encoding: 'utf8', maxBuffer: 128 * 1024 * 1024 });
}

function revision(ref: string) {
  return git('rev-parse', '--verify', '--end-of-options', `${ref}^{commit}`).trim();
}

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
  const groups = new Map<string, { name: string; refs: CrossFileTypeReference[] }>();
  function addGroup(name: string, refs: CrossFileTypeReference[]) {
    const separator = name.lastIndexOf('@');
    const key = separator < 0 ? name.toLowerCase() : name.slice(0, separator).toLowerCase() + name.slice(separator);
    if (groups.has(key)) {
      throw new Error(`Duplicate resource type group ${name}`);
    }
    groups.set(key, { name, refs });
  }
  for (const [name, ref] of Object.entries(index.resources)) {
    addGroup(name, [ref]);
  }
  for (const [target, versions] of Object.entries(index.resourceFunctions)) {
    for (const [version, refs] of Object.entries(versions)) {
      addGroup(`${target}@${version}()`, refs);
    }
  }
  function entries(key: string, group: string) {
    const result = new Map<string, CrossFileTypeReference>();
    for (const ref of groups.get(key)?.refs ?? []) {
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

function allKeys<T>(left: Map<string, T>, right: Map<string, T>) {
  return [...new Set([...left.keys(), ...right.keys()])].sort();
}

export function compareSnapshots(baseRef: string, headRef?: string) {
  const base = revision(baseRef);
  const head = headRef ? revision(headRef) : undefined;
  const revisions = head ? [base, head] : [base];
  const changed = new Set(git('diff', '--no-renames', '--name-only', '-z', ...revisions, '--', 'generated').split('\0'));
  const result = compareGenerated(
    file => git('show', `${base}:generated/${file}`),
    file => head ? git('show', `${head}:generated/${file}`) : readFileSync(path.join(cwd, 'generated', file), 'utf8'),
    changed,
  );
  return { base, ...result };
}

export function compareGenerated(readBefore: (file: string) => string, readAfter: (file: string) => string, changed: Set<string>) {
  const before = snapshot(readBefore);
  const after = snapshot(readAfter);
  const changes: Change[] = [];
  let compared = 0;
  let skipped = 0;
  for (const key of allKeys(before.groups, after.groups)) {
    const group = after.groups.get(key) ?? before.groups.get(key);
    if (!group) {
      throw new Error(`Missing resource type group ${key}`);
    }
    const left = before.groups.get(key)?.refs;
    const right = after.groups.get(key)?.refs;
    if (left && right && left.length === right.length && left.every((ref, i) =>
      ref.relativePath === right[i].relativePath && ref.index === right[i].index && !changed.has(`generated/${ref.relativePath}`))) {
      skipped += left.length;
      continue;
    }
    const oldEntries = before.entries(key, group.name);
    const newEntries = after.entries(key, group.name);
    for (const name of allKeys(oldEntries, newEntries)) {
      const a = oldEntries.get(name);
      const b = newEntries.get(name);
      if (a && b) {
        compared++;
        changes.push(...compareTypes(before.load(a), a, after.load(b), b, name));
      } else {
        changes.push(a ? { path: name, severity: 'breaking', kind: 'entryRemoved' }
          : { path: name, severity: 'additive', kind: 'entryAdded' });
      }
    }
  }
  return { compared, skipped, changes };
}
