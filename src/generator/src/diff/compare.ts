// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.
import {
  BicepType, ObjectTypeProperty, ObjectTypePropertyFlags as Flags, ResourceType, TypeBaseKind as Kind, TypeReference,
} from '@azure/bicep-types';
import {
  Change, FieldValue, Severity, Usage, classifyPropertyChange, classifyTypeChange, classifyUnionMemberChange,
} from './changes';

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

function resourceTypeLiteral(types: BicepType[], root: TypeReference) {
  const resource = resolve(types, root);
  if (resource.type !== Kind.ResourceType) return undefined;
  const body = resolve(types, resource.body);
  const property = body.type === Kind.ObjectType ? body.properties.type :
    body.type === Kind.DiscriminatedObjectType ? body.baseProperties.type : undefined;
  if (!property || !(property.flags & Flags.ReadOnly)) return undefined;
  const literal = resolve(types, property.type);
  if (literal.type === Kind.StringLiteralType && literal.value === resource.name.split('@')[0]) {
    return literal.value.toLowerCase();
  }
  return undefined;
}

export function compareTypes(before: BicepType[], oldRoot: TypeReference, after: BicepType[], newRoot: TypeReference, root: string) {
  const comparer = new TypeComparer(before, after);
  comparer.visit(oldRoot, newRoot, root, 'both');
  // The generated read-only ARM type mirrors the case-insensitive resource identity.
  const literal = comparer.changes.find(change =>
    change.kind === 'fieldChanged' && change.field === 'literal' && change.path === `${root}.type`);
  if (literal) {
    const previous = resourceTypeLiteral(before, oldRoot);
    if (previous && previous === resourceTypeLiteral(after, newRoot)) literal.severity = 'review';
  }
  return comparer.changes;
}

class TypeComparer {
  readonly changes: Change[] = [];

  constructor(
    private readonly before: BicepType[],
    private readonly after: BicepType[],
    private readonly seen = new Set<string>(),
  ) {}

  visit(left: TypeReference | undefined, right: TypeReference | undefined, path: string, usage: Usage) {
    if (!left || !right) {
      if (left || right) {
        this.changes.push(left ? { path, kind: 'removed', severity: 'breaking' } : { path, kind: 'added', severity: 'review' });
      }
      return;
    }
    const pair = `${left.index}:${right.index}:${usage}`;
    if (this.seen.has(pair)) {
      return;
    }
    this.seen.add(pair);
    const count = this.changes.length;
    const a = resolve(this.before, left);
    const b = resolve(this.after, right);
    if (a.type === Kind.UnionType || b.type === Kind.UnionType) {
      this.compareUnions(left, right, path, usage);
    } else if (a.type !== b.type) {
      this.changes.push({ path, kind: 'typeChanged', before: label(a), after: label(b), severity: classifyTypeChange(a.type, b.type) });
    } else {
      this.compareNodes(left, right, a, b, path, usage);
    }
    // Only active recursion and proven matches can short-circuit another path.
    if (this.changes.length !== count) {
      this.seen.delete(pair);
    }
  }

  private field(path: string, field: string, before: FieldValue, after: FieldValue, severity: Severity = 'review') {
    if (before !== after) {
      this.changes.push({ path, kind: 'fieldChanged', field, before, after, severity });
    }
  }

  private compareProperties(left: Record<string, ObjectTypeProperty>, right: Record<string, ObjectTypeProperty>, parent: string, usage: Usage) {
    for (const key of keys(left, right)) {
      const path = `${parent}.${key}`;
      const x = own(left, key);
      const y = own(right, key);
      if (!y) {
        this.changes.push({ path, kind: 'propertyRemoved', severity: 'breaking' });
      } else if (!x) {
        const required = usage !== 'output' && !!(y.flags & Flags.Required) && !(y.flags & Flags.ReadOnly);
        this.changes.push({ path, kind: 'propertyAdded', required, severity: required ? 'breaking' : 'additive' });
      } else {
        const before = x.flags ?? 0;
        const after = y.flags ?? 0;
        if (before !== after) {
          const severity = classifyPropertyChange(before, after, usage);
          this.changes.push({ path, kind: 'flagsChanged', field: 'flags', before, after, severity });
        }
        const common = before & after;
        this.visit(x.type, y.type, path, common & Flags.ReadOnly ? 'output' : common & Flags.WriteOnly ? 'input' : usage);
      }
    }
  }

  // Bicep merges base properties into every element, so compare each element's effective properties.
  // Properties defined only in bases (never on any shared variant) are already covered by the base comparison.
  private compareElement(
    leftParent: TypeReference, leftBase: Record<string, ObjectTypeProperty>, left: TypeReference | undefined,
    rightParent: TypeReference, rightBase: Record<string, ObjectTypeProperty>, right: TypeReference | undefined,
    variantOwnedKeys: Set<string>,
    path: string, usage: Usage,
  ) {
    const a = left && resolve(this.before, left);
    const b = right && resolve(this.after, right);
    if (a?.type !== Kind.ObjectType || b?.type !== Kind.ObjectType) {
      this.visit(left, right, path, usage);
      return;
    }
    const pair = `${leftParent.index}:${rightParent.index}:${left!.index}:${right!.index}:${usage}:element`;
    if (this.seen.has(pair)) {
      return;
    }
    this.seen.add(pair);
    const count = this.changes.length;
    const pick = (base: Record<string, ObjectTypeProperty>, props: Record<string, ObjectTypeProperty>) =>
      Object.fromEntries(Object.entries({ ...base, ...props }).filter(([key]) => variantOwnedKeys.has(key)));
    this.field(path, 'sensitive', !!a.sensitive, !!b.sensitive);
    this.compareProperties(pick(leftBase, a.properties), pick(rightBase, b.properties), path, usage);
    this.visit(a.additionalProperties, b.additionalProperties, `${path}[*]`, usage);
    if (this.changes.length !== count) {
      this.seen.delete(pair);
    }
  }

  private compareUnions(oldRef: TypeReference, newRef: TypeReference, path: string, usage: Usage) {
    const left = members(this.before, oldRef);
    const right = members(this.after, newRef);
    const matches = new Map<string, boolean>();
    const equal = (x: TypeReference, y: TypeReference) => {
      if (label(resolve(this.before, x)) !== label(resolve(this.after, y))) {
        return false;
      }
      const key = `${x.index}:${y.index}`;
      const cached = matches.get(key);
      if (cached !== undefined) {
        return cached;
      }
      // Failed candidates must not affect the next comparison.
      const trial = new TypeComparer(this.before, this.after, new Set(this.seen));
      trial.visit(x, y, path, usage);
      const match = !trial.changes.length;
      matches.set(key, match);
      return match;
    };
    const removed = left.filter(x => !right.some(y => equal(x, y)));
    const added = right.filter(y => !left.some(x => equal(x, y)));
    // A nullability change should not prevent comparing the underlying shapes.
    const oldValues = removed.filter(ref => resolve(this.before, ref).type !== Kind.NullType);
    const newValues = added.filter(ref => resolve(this.after, ref).type !== Kind.NullType);
    if (oldValues.length === 1 && newValues.length === 1 &&
      label(resolve(this.before, oldValues[0])) === label(resolve(this.after, newValues[0]))) {
      this.visit(oldValues[0], newValues[0], path, usage);
      removed.splice(removed.indexOf(oldValues[0]), 1);
      added.splice(added.indexOf(newValues[0]), 1);
    }
    const acceptsAnyString = right.some(ref => {
      const type = resolve(this.after, ref);
      return type.type === Kind.StringType && !type.minLength && type.maxLength === undefined && !type.pattern;
    });
    for (const ref of removed) {
      const kind = 'unionMemberRemoved';
      const member = resolve(this.before, ref);
      const stillAccepted = member.type === Kind.StringLiteralType && acceptsAnyString;
      this.changes.push({ path, kind, value: label(member), severity: classifyUnionMemberChange(kind, usage, stillAccepted) });
    }
    for (const ref of added) {
      const kind = 'unionMemberAdded';
      this.changes.push({ path, kind, value: label(resolve(this.after, ref)), severity: classifyUnionMemberChange(kind, usage) });
    }
  }

  private compareResources(a: ResourceType, b: ResourceType, path: string, usage: Usage) {
    for (const field of ['readableScopes', 'writableScopes'] as const) {
      const before = a[field];
      const after = b[field];
      if (before !== after) {
        this.changes.push({ path, kind: 'scopesChanged', field, before, after, severity: before & ~after ? 'breaking' : 'additive' });
      }
    }
    const writable = a.writableScopes || b.writableScopes;
    const readable = a.readableScopes || b.readableScopes;
    this.visit(a.body, b.body, path, !writable ? 'output' : !readable ? 'input' : 'both');
    for (const key of keys(a.functions ?? {}, b.functions ?? {})) {
      this.visit(own(a.functions, key)?.type, own(b.functions, key)?.type, `${path}.${key}()`, usage);
    }
  }

  private compareNodes(left: TypeReference, right: TypeReference, a: BicepType, b: BicepType, path: string, usage: Usage) {
    if (a.type === Kind.ResourceType && b.type === a.type) {
      this.compareResources(a, b, path, usage);
    } else if (a.type === Kind.ResourceFunctionType && b.type === a.type) {
      this.field(path, 'target', a.resourceType.toLowerCase(), b.resourceType.toLowerCase(), 'breaking');
      this.field(path, 'apiVersion', a.apiVersion, b.apiVersion, 'breaking');
      this.visit(a.input, b.input, `${path}.input`, 'input');
      this.visit(a.output, b.output, `${path}.output`, 'output');
    } else if (a.type === Kind.FunctionType && b.type === a.type) {
      this.field(path, 'parameter count', a.parameters.length, b.parameters.length);
      a.parameters.forEach((p, i) => this.visit(p.type, b.parameters[i]?.type, `${path}.input[${i}]`, 'input'));
      this.visit(a.output, b.output, `${path}.output`, 'output');
    } else if (a.type === Kind.ObjectType && b.type === a.type) {
      this.field(path, 'sensitive', !!a.sensitive, !!b.sensitive);
      this.compareProperties(a.properties, b.properties, path, usage);
      this.visit(a.additionalProperties, b.additionalProperties, `${path}[*]`, usage);
    } else if (a.type === Kind.DiscriminatedObjectType && b.type === a.type) {
      this.field(path, 'discriminator', a.discriminator, b.discriminator);
      const elementKeys = keys(a.elements, b.elements);
      const variantOwnedKeys = new Set<string>();
      for (const key of elementKeys) {
        const leftRef = own(a.elements, key);
        const rightRef = own(b.elements, key);
        if (!leftRef || !rightRef) {
          continue;
        }
        const leftEl = resolve(this.before, leftRef);
        const rightEl = resolve(this.after, rightRef);
        if (leftEl.type === Kind.ObjectType && rightEl.type === Kind.ObjectType) {
          for (const propKey of Object.keys(leftEl.properties)) variantOwnedKeys.add(propKey);
          for (const propKey of Object.keys(rightEl.properties)) variantOwnedKeys.add(propKey);
        }
      }
      const filterBase = (props: Record<string, ObjectTypeProperty>) =>
        Object.fromEntries(Object.entries(props).filter(([key]) => !variantOwnedKeys.has(key)));
      this.compareProperties(filterBase(a.baseProperties), filterBase(b.baseProperties), path, usage);
      for (const key of elementKeys) {
        this.compareElement(
          left, a.baseProperties, own(a.elements, key),
          right, b.baseProperties, own(b.elements, key),
          variantOwnedKeys,
          `${path}[${a.discriminator}=${key}]`, usage,
        );
      }
    } else if (a.type === Kind.ArrayType && b.type === a.type) {
      this.visit(a.itemType, b.itemType, `${path}[]`, usage);
      this.field(path, 'minLength', a.minLength, b.minLength);
      this.field(path, 'maxLength', a.maxLength, b.maxLength);
    } else if (a.type === Kind.StringType && b.type === a.type) {
      this.field(path, 'minLength', a.minLength, b.minLength);
      this.field(path, 'maxLength', a.maxLength, b.maxLength);
      this.field(path, 'pattern', a.pattern, b.pattern);
      this.field(path, 'sensitive', !!a.sensitive, !!b.sensitive);
    } else if (a.type === Kind.IntegerType && b.type === a.type) {
      this.field(path, 'minValue', a.minValue, b.minValue);
      this.field(path, 'maxValue', a.maxValue, b.maxValue);
    } else if (a.type === Kind.StringLiteralType && b.type === a.type) {
      this.field(path, 'literal', a.value, b.value, 'breaking');
    } else if (a.type === Kind.BuiltInType && b.type === a.type) {
      this.field(path, 'built-in', a.kind, b.kind);
    } else if (a.type !== Kind.BooleanType && a.type !== Kind.AnyType && a.type !== Kind.NullType) {
      throw new Error(`Unsupported type ${a.type} at ${path}`);
    }
  }
}
