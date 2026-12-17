// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.
import {
  BicepType, ObjectTypeProperty, ObjectTypePropertyFlags as Flags, TypeBaseKind as Kind,
  TypeReference, getObjectTypePropertyFlagsLabels, getScopeTypeLabels,
} from '@azure/bicep-types';

type Usage = 'input' | 'output' | 'both';
type Severity = 'breaking' | 'review' | 'additive';
export interface Change {
  path: string;
  severity: Severity;
  message: string;
}

export function formatComment(compared: number, changes: Change[]): string {
  if (!changes.length) {
    return '';
  }
  const rows = [];
  let details = '';
  for (const severity of ['breaking', 'review', 'additive']) {
    const items = changes.filter(change => change.severity === severity);
    rows.push(`| ${severity} | ${items.length} |`);
    if (items.length) {
      details += `${severity.toUpperCase()}\n`;
      for (const { path, message } of items) {
        details += `${path}: ${message}\n`;
      }
      details += '\n';
    }
  }
  // Keep generated names and literal values inside a code block.
  const escaped = details.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const output = escaped.length > 60000 ? `${escaped.slice(0, 60000)}\n... truncated; run npm run diff locally for the full report.` : escaped;
  return `<!-- bicep-semantic-diff -->
### Semantic type diff

Compared ${compared} existing entries.

| Classification | Changes |
| --- | ---: |
${rows.join('\n')}

<details><summary>View detailed changes</summary>

<pre><code>${output}</code></pre>
</details>
`;
}

function resolve(types: BicepType[], ref: TypeReference) {
  const type = types[ref.index];
  if (!type) {
    throw new Error(`Missing type #${ref.index}`);
  }
  return type;
}

function members(types: BicepType[], ref: TypeReference, active = new Set<number>()): TypeReference[] {
  const type = resolve(types, ref);
  if (type.type !== Kind.UnionType) {
    return [ref];
  }
  if (active.has(ref.index) || !type.elements.length) {
    throw new Error(`Invalid union #${ref.index}`);
  }
  active.add(ref.index);
  const result = type.elements.flatMap(element => members(types, element, active));
  active.delete(ref.index);
  return result;
}

function label(type: BicepType) {
  return type.type === Kind.StringLiteralType ? JSON.stringify(type.value) : type.type.replace(/Type$/, '').toLowerCase();
}

function keys(left: object, right: object) {
  return [...new Set([...Object.keys(left), ...Object.keys(right)])].sort();
}

function own<T>(record: Record<string, T> | undefined, key: string): T | undefined {
  return record && Object.prototype.hasOwnProperty.call(record, key) ? record[key] : undefined;
}

export function compareTypes(before: BicepType[], oldRoot: TypeReference, after: BicepType[], newRoot: TypeReference, root: string): Change[] {
  const changes: Change[] = [];

  function visit(oldRef: TypeReference, newRef: TypeReference, path: string, usage: Usage, seen: Set<string>, result: Change[]) {
    const pair = `${oldRef.index}:${newRef.index}:${usage}`;
    if (seen.has(pair)) {
      return;
    }
    seen.add(pair);
    const count = result.length;
    compare(oldRef, newRef, path, usage, seen, result);
    // Only active recursion and proven matches can short-circuit another path.
    if (result.length !== count) {
      seen.delete(pair);
    }
  }

  function compare(oldRef: TypeReference, newRef: TypeReference, path: string, usage: Usage, seen: Set<string>, result: Change[]) {
    const a = resolve(before, oldRef);
    const b = resolve(after, newRef);
    function report(message: string, severity: Severity = 'review', at = path) {
      result.push({ path: at, severity, message });
    }
    function field(name: string, left: unknown, right: unknown, severity: Severity = 'review') {
      if (left !== right) {
        report(`${name}: ${JSON.stringify(left) ?? 'unset'} -> ${JSON.stringify(right) ?? 'unset'}`, severity);
      }
    }
    function child(left: TypeReference | undefined, right: TypeReference | undefined, at: string, use = usage) {
      if (left && right) {
        visit(left, right, at, use, seen, result);
      } else if (left || right) {
        report(left ? 'removed' : 'added', left ? 'breaking' : 'review', at);
      }
    }
    function properties(left: Record<string, ObjectTypeProperty>, right: Record<string, ObjectTypeProperty>) {
      for (const key of keys(left, right)) {
        const at = `${path}.${key}`;
        const x = own(left, key);
        const y = own(right, key);
        if (!y) {
          report('property removed', 'breaking', at);
        } else if (!x) {
          const required = usage !== 'output' && (y.flags & Flags.Required) && !(y.flags & Flags.ReadOnly);
          report(required ? 'required property added' : 'property added', required ? 'breaking' : 'additive', at);
        } else {
          const oldFlags = x.flags ?? 0;
          const newFlags = y.flags ?? 0;
          if (oldFlags !== newFlags) {
            const gained = newFlags & ~oldFlags;
            const restricts = (usage !== 'output' && ((gained & Flags.ReadOnly) ||
              ((gained & Flags.Required) && !(newFlags & Flags.ReadOnly)))) ||
              (usage !== 'input' && (gained & Flags.WriteOnly));
            const flags = (value: Flags) => getObjectTypePropertyFlagsLabels(value).join(', ') || 'none';
            report(`flags: ${flags(oldFlags)} -> ${flags(newFlags)}`, restricts ? 'breaking' : 'review', at);
          }
          const common = oldFlags & newFlags;
          child(x.type, y.type, at, common & Flags.ReadOnly ? 'output' : common & Flags.WriteOnly ? 'input' : usage);
        }
      }
    }

    if (a.type === Kind.UnionType || b.type === Kind.UnionType) {
      const left = members(before, oldRef);
      const right = members(after, newRef);
      // A failed candidate must not mark pairs as equal for the next candidate.
      const matches = new Map<string, boolean>();
      const equal = (x: TypeReference, y: TypeReference) => {
        if (label(resolve(before, x)) !== label(resolve(after, y))) {
          return false;
        }
        const key = `${x.index}:${y.index}`;
        const cached = matches.get(key);
        if (cached !== undefined) {
          return cached;
        }
        const trial: Change[] = [];
        visit(x, y, path, usage, new Set(seen), trial);
        matches.set(key, !trial.length);
        return !trial.length;
      };
      const removed = left.filter(x => !right.some(y => equal(x, y)));
      const added = right.filter(y => !left.some(x => equal(x, y)));
      if (removed.length === 1 && added.length === 1 &&
        label(resolve(before, removed[0])) === label(resolve(after, added[0]))) {
        child(removed[0], added[0], path);
        return;
      }
      for (const ref of removed) {
        report(`union member removed: ${label(resolve(before, ref))}`, usage === 'output' ? 'review' : 'breaking');
      }
      for (const ref of added) {
        report(`union member added: ${label(resolve(after, ref))}`, usage === 'input' ? 'additive' : 'review');
      }
      return;
    }

    if (a.type !== b.type) {
      report(`type: ${label(a)} -> ${label(b)}`, a.type === Kind.AnyType || b.type === Kind.AnyType ||
        a.type === Kind.BuiltInType || b.type === Kind.BuiltInType ||
        a.type === Kind.StringLiteralType || b.type === Kind.StringLiteralType ||
        a.type === Kind.DiscriminatedObjectType || b.type === Kind.DiscriminatedObjectType ? 'review' : 'breaking');
    } else if (a.type === Kind.ResourceType && b.type === a.type) {
      for (const key of ['readableScopes', 'writableScopes'] as const) {
        const scopes = (n: number) => getScopeTypeLabels(n).join(', ') || 'none';
        field(key, scopes(a[key]), scopes(b[key]), a[key] & ~b[key] ? 'breaking' : 'additive');
      }
      child(a.body, b.body, path, !a.writableScopes && !b.writableScopes ? 'output' : !a.readableScopes && !b.readableScopes ? 'input' : 'both');
      for (const key of keys(a.functions ?? {}, b.functions ?? {})) {
        child(own(a.functions, key)?.type, own(b.functions, key)?.type, `${path}.${key}()`);
      }
    } else if (a.type === Kind.ResourceFunctionType && b.type === a.type) {
      field('target', a.resourceType.toLowerCase(), b.resourceType.toLowerCase(), 'breaking');
      field('apiVersion', a.apiVersion, b.apiVersion, 'breaking');
      child(a.input, b.input, `${path}.input`, 'input');
      child(a.output, b.output, `${path}.output`, 'output');
    } else if (a.type === Kind.FunctionType && b.type === a.type) {
      field('parameter count', a.parameters.length, b.parameters.length);
      a.parameters.forEach((p, i) => child(p.type, b.parameters[i]?.type, `${path}.input[${i}]`, 'input'));
      child(a.output, b.output, `${path}.output`, 'output');
    } else if (a.type === Kind.ObjectType && b.type === a.type) {
      field('sensitive', !!a.sensitive, !!b.sensitive);
      properties(a.properties, b.properties);
      child(a.additionalProperties, b.additionalProperties, `${path}[*]`);
    } else if (a.type === Kind.DiscriminatedObjectType && b.type === a.type) {
      field('discriminator', a.discriminator, b.discriminator);
      properties(a.baseProperties, b.baseProperties);
      for (const key of keys(a.elements, b.elements)) {
        child(own(a.elements, key), own(b.elements, key), `${path}[${a.discriminator}=${key}]`);
      }
    } else if (a.type === Kind.ArrayType && b.type === a.type) {
      child(a.itemType, b.itemType, `${path}[]`);
      field('minLength', a.minLength, b.minLength);
      field('maxLength', a.maxLength, b.maxLength);
    } else if (a.type === Kind.StringType && b.type === a.type) {
      field('minLength', a.minLength, b.minLength);
      field('maxLength', a.maxLength, b.maxLength);
      field('pattern', a.pattern, b.pattern);
      field('sensitive', !!a.sensitive, !!b.sensitive);
    } else if (a.type === Kind.IntegerType && b.type === a.type) {
      field('minValue', a.minValue, b.minValue);
      field('maxValue', a.maxValue, b.maxValue);
    } else if (a.type === Kind.StringLiteralType && b.type === a.type) {
      field('literal', a.value, b.value, 'breaking');
    } else if (a.type === Kind.BuiltInType && b.type === a.type) {
      field('built-in', a.kind, b.kind);
    } else if (a.type !== Kind.BooleanType && a.type !== Kind.AnyType && a.type !== Kind.NullType) {
      throw new Error(`Unsupported type ${a.type} at ${path}`);
    }
  }

  visit(oldRoot, newRoot, root, 'both', new Set(), changes);
  return changes;
}
