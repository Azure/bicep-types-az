// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.
import { CrossFileTypeReference, ObjectTypePropertyFlags as Flags, ScopeType, TypeFactory, TypeReference, writeIndexJson, writeTypesJson } from '@azure/bicep-types';
import { compareGenerated } from '../src/diff/snapshot';
import { compareTypes } from '../src/diff/compare';
import { formatComment, formatJson } from '../src/diff/format';

it('leaves no comment for equivalent contracts and escapes generated content', () => {
  expect(formatComment(1, [])).toBe('');
  const body = formatComment(1, [
    { severity: 'review', path: 'x', kind: 'unionMemberAdded', value: '</code></pre>' },
    { severity: 'breaking', path: 'y', kind: 'removed' },
  ]);
  expect(body).toContain('| breaking | 1 |');
  expect(body).toContain('x: union member added: &lt;/code&gt;&lt;/pre&gt;');
  expect(body.indexOf('y: removed')).toBeLessThan(body.indexOf('x:'));
});

it('bounds large PR comments without losing the counts', () => {
  const body = formatComment(1, [{ severity: 'breaking', path: 'a'.repeat(70000), kind: 'removed' }]);
  expect(body.length).toBeLessThan(65536);
  expect(body).toContain('| breaking | 1 |');
  expect(body).toContain('truncated');
});

function property(type: TypeReference, flags = Flags.None) {
  return { type, flags };
}

describe('semantic type diff', () => {
  it('reports casing only as review for the generated read-only resource type, not other literals', () => {
    function resource(f: TypeFactory, target: string, flags: Flags) {
      const literal = f.addStringLiteralType(target);
      const body = f.addObjectType('Body', { type: property(literal, flags), mode: property(literal, Flags.ReadOnly) });
      return f.addResourceType(`${target}@v1`, body, ScopeType.Subscription, ScopeType.Subscription);
    }
    for (const flags of [Flags.ReadOnly, Flags.None]) {
      const a = new TypeFactory();
      const b = new TypeFactory();
      const oldRoot = resource(a, 'Test/items', flags);
      const newRoot = resource(b, 'TEST/items', flags);
      expect(compareTypes(a.types, oldRoot, b.types, newRoot, 'root')).toEqual([
        expect.objectContaining({ path: 'root.mode', severity: 'breaking' }),
        expect.objectContaining({ path: 'root.type', severity: flags === Flags.ReadOnly ? 'review' : 'breaking' }),
      ]);
    }
  });

  it('compares nested changes separately from nullability without hiding required inputs', () => {
    const f = new TypeFactory();
    const text = f.addStringType();
    const nullable = (ref: TypeReference) => f.addUnionType([f.addNullType(), ref]);
    const oldSettings = f.addObjectType('Old', { date: property(text) });
    const newSettings = nullable(f.addObjectType('New', { date: property(nullable(text)), id: property(text, Flags.Required) }));
    const body = (ref: TypeReference) => f.addObjectType('Body', { settings: property(ref, Flags.WriteOnly) });
    expect(compareTypes(f.types, body(oldSettings), f.types, body(newSettings), 'root')).toEqual([
      expect.objectContaining({ path: 'root.settings.date', kind: 'unionMemberAdded', severity: 'additive' }),
      expect.objectContaining({ path: 'root.settings.id', kind: 'propertyAdded', severity: 'breaking' }),
      expect.objectContaining({ path: 'root.settings', kind: 'unionMemberAdded', severity: 'additive' }),
    ]);
  });

  it('matches resource and function targets across casing changes without hiding property changes', () => {
    function reader(target: string, flags: Flags) {
      const f = new TypeFactory();
      const name = `${target}@v1`;
      const body = f.addObjectType('Body', { size: property(f.addIntegerType(), flags) });
      const resource = f.addResourceType(name, body, ScopeType.Subscription, ScopeType.Subscription);
      const action = f.addResourceFunctionType('list', target, 'v1', f.addStringType());
      const ref = (type: TypeReference) => new CrossFileTypeReference('types.json', type.index);
      const index = writeIndexJson({
        resources: { [name]: ref(resource) },
        resourceFunctions: { [target]: { v1: [ref(action)] } },
        namespaceFunctions: [],
      });
      return (file: string) => file === 'index.json' ? index : writeTypesJson(f.types);
    }
    const result = compareGenerated(reader('TEST/items', Flags.None), reader('Test/Items', Flags.Required), new Set(['generated/types.json']));
    expect(result.compared).toBe(2);
    expect(result.changes).toEqual([expect.objectContaining({ path: 'Test/Items@v1.size', kind: 'flagsChanged' })]);
  });

  it('ignores sharing, model names, declaration order and nested union order', () => {
    const a = new TypeFactory();
    const b = new TypeFactory();
    const shared = a.addObjectType('Old', { value: property(a.addStringType()) });
    const oldRoot = a.addObjectType('Parent', {
      one: property(shared),
      two: property(a.addUnionType([shared, a.addNullType(), a.addIntegerType()])),
    });
    const newRoot = b.addObjectType('Renamed', {
      two: property(b.addUnionType([
        b.addIntegerType(),
        b.addUnionType([b.addNullType(), b.addObjectType('New', { value: property(b.addStringType()) })]),
      ])),
      one: property(b.addObjectType('Copy', { value: property(b.addStringType()) })),
    });
    expect(compareTypes(a.types, oldRoot, b.types, newRoot, 'root')).toEqual([]);
  });

  it('terminates on cycles without skipping changes after a recursive edge', () => {
    const a = new TypeFactory();
    const b = new TypeFactory();
    const oldRoot = a.addObjectType('Node', {
      next: property(new TypeReference(0)), value: property(new TypeReference(1)),
    });
    a.addStringType();
    const newRoot = b.addObjectType('Tree', { next: property(new TypeReference(0)) });
    expect(compareTypes(a.types, oldRoot, b.types, newRoot, 'root')).toEqual([
      { path: 'root.value', severity: 'breaking', kind: 'propertyRemoved' },
    ]);
  });

  it('matches union objects by shape and pinpoints a change in one candidate', () => {
    function model(f: TypeFactory, changed: boolean) {
      const first = f.addObjectType('A', { key: property(f.addIntegerType()) });
      const second = f.addObjectType('B', { key: property(f.addStringType(), changed ? Flags.Required : Flags.None) });
      return f.addArrayType(f.addUnionType(changed ? [second, first] : [first, second]));
    }
    const a = new TypeFactory();
    const b = new TypeFactory();
    expect(compareTypes(a.types, model(a, false), b.types, model(b, true), 'items')).toEqual([
      expect.objectContaining({ path: 'items[].key', severity: 'breaking', kind: 'flagsChanged', before: Flags.None, after: Flags.Required }),
    ]);
  });

  it('distinguishes nullable dictionary inputs from outputs even when shared', () => {
    const f = new TypeFactory();
    const id = f.addObjectType('Identity', {});
    const oldMap = f.addObjectType('Map', {}, id);
    const newMap = f.addObjectType('Map', {}, f.addUnionType([id, f.addNullType()]));
    const action = (map: TypeReference) => f.addResourceFunctionType('list', 'Test/items', 'v1', map, map);
    const changes = compareTypes(f.types, action(oldMap), f.types, action(newMap), 'list');
    const report = JSON.parse(formatJson({ base: 'test', compared: 1, skipped: 0, changes }));
    expect(report.changes).toEqual([
      { path: 'list.input[*]', severity: 'additive', kind: 'unionMemberAdded', value: 'null', message: 'union member added: null' },
      { path: 'list.output[*]', severity: 'review', kind: 'unionMemberAdded', value: 'null', message: 'union member added: null' },
    ]);
  });

  it('reviews lost enum suggestions but still flags lost non-string members', () => {
    const f = new TypeFactory();
    const text = f.addStringType();
    const tiers = f.addUnionType([f.addStringLiteralType('Basic'), f.addStringLiteralType('Standard'), text, f.addNullType()]);
    const changes = compareTypes(f.types, tiers, f.types, text, 'tier');
    expect(changes).toEqual([
      expect.objectContaining({ value: '"Basic"', severity: 'review' }),
      expect.objectContaining({ value: '"Standard"', severity: 'review' }),
      expect.objectContaining({ value: 'null', severity: 'breaking' }),
    ]);
  });

  it('does not assume a constrained string accepts removed literals', () => {
    const f = new TypeFactory();
    const short = f.addStringType(undefined, undefined, 3);
    const tiers = f.addUnionType([short, f.addStringLiteralType('Basic')]);
    expect(compareTypes(f.types, tiers, f.types, short, 'tier')).toEqual([
      expect.objectContaining({ value: '"Basic"', severity: 'breaking' }),
    ]);
  });

  it('compares discriminated elements with their inherited base properties', () => {
    function model(f: TypeFactory, inline: boolean, required: Flags) {
      const target = property(f.addStringType(), Flags.Required);
      const element = f.addObjectType('Restore', {
        ...(inline ? { target } : {}),
        point: property(f.addStringType(), required),
        kind: property(f.addStringLiteralType('Restore'), Flags.Required),
      });
      return f.addDiscriminatedObjectType('Request', 'kind', { target }, { Restore: element });
    }
    const a = new TypeFactory();
    const b = new TypeFactory();
    expect(compareTypes(a.types, model(a, false, Flags.None), b.types, model(b, true, Flags.Required), 'request')).toEqual([
      expect.objectContaining({ path: 'request[kind=Restore].point', kind: 'flagsChanged', severity: 'breaking' }),
    ]);
  });

  it('reports scope restrictions, enum removals and constraint changes', () => {
    const f = new TypeFactory();
    const a = f.addStringLiteralType('a');
    const b = f.addStringLiteralType('b');
    const oldBody = f.addObjectType('Body', {
      mode: property(f.addUnionType([a, b])), size: property(f.addIntegerType(1)),
    });
    const newBody = f.addObjectType('Body2', { mode: property(a), size: property(f.addIntegerType(2)) });
    const oldRoot = f.addResourceType('Test/items@v1', oldBody, ScopeType.Subscription, ScopeType.Subscription);
    const newRoot = f.addResourceType('Test/items@v1', newBody, ScopeType.Subscription, ScopeType.None);
    expect(compareTypes(f.types, oldRoot, f.types, newRoot, 'root')).toEqual([
      expect.objectContaining({ severity: 'breaking', kind: 'scopesChanged', field: 'writableScopes' }),
      { path: 'root.mode', severity: 'breaking', kind: 'unionMemberRemoved', value: '"b"' },
      { path: 'root.size', severity: 'review', kind: 'fieldChanged', field: 'minValue', before: 1, after: 2 },
    ]);
  });

  it('does not let a clean discriminated element match hide a breaking inherited-property change under another parent', () => {
    const before = new TypeFactory();
    const after = new TypeFactory();
    const oldStr = before.addStringType();
    const newStr = after.addStringType();
    const oldA = before.addStringLiteralType('a');
    const newA = after.addStringLiteralType('a');

    // Same element object reused under two discriminated parents.
    const oldElem = before.addObjectType('Shared', { kind: property(oldA, Flags.Required), x: property(oldStr) });
    const newElem = after.addObjectType('Shared', { kind: property(newA, Flags.Required) });

    // Parent 1: both bases have optional x -> effective x is optional in both (no diff).
    const oldP1 = before.addDiscriminatedObjectType('P1', 'kind', { x: property(oldStr) }, { a: oldElem });
    const newP1 = after.addDiscriminatedObjectType('P1', 'kind', { x: property(newStr) }, { a: newElem });

    // Parent 2: both bases have required x, while oldElem overrode x to optional -> effective x becomes required (breaking).
    const oldP2 = before.addDiscriminatedObjectType('P2', 'kind', { x: property(oldStr, Flags.Required) }, { a: oldElem });
    const newP2 = after.addDiscriminatedObjectType('P2', 'kind', { x: property(newStr, Flags.Required) }, { a: newElem });

    const oldRoot = before.addObjectType('Root', { first: property(oldP1), second: property(oldP2) });
    const newRoot = after.addObjectType('Root', { first: property(newP1), second: property(newP2) });

    expect(compareTypes(before.types, oldRoot, after.types, newRoot, 'root')).toEqual([
      { path: 'root.second[kind=a].x', kind: 'flagsChanged', field: 'flags', before: Flags.None, after: Flags.Required, severity: 'breaking' },
    ]);
  });

  it('treats moving a property between baseProperties and all discriminated variants as equivalent', () => {
    const before = new TypeFactory();
    const after = new TypeFactory();

    const oldA = before.addObjectType('A', { kind: property(before.addStringLiteralType('a'), Flags.Required) });
    const oldB = before.addObjectType('B', { kind: property(before.addStringLiteralType('b'), Flags.Required) });
    const oldDisc = before.addDiscriminatedObjectType('D', 'kind', { x: property(before.addStringType()) }, { a: oldA, b: oldB });

    const newA = after.addObjectType('A', {
      kind: property(after.addStringLiteralType('a'), Flags.Required),
      x: property(after.addStringType()),
    });
    const newB = after.addObjectType('B', {
      kind: property(after.addStringLiteralType('b'), Flags.Required),
      x: property(after.addStringType()),
    });
    const newDisc = after.addDiscriminatedObjectType('D', 'kind', {}, { a: newA, b: newB });

    // Moving from baseProperties to every variant and vice versa are both equivalent.
    expect(compareTypes(before.types, oldDisc, after.types, newDisc, 'r')).toEqual([]);
    expect(compareTypes(after.types, newDisc, before.types, oldDisc, 'r')).toEqual([]);
  });

  it('reports breaking removal when a base property is moved to only one of multiple variants', () => {
    const before = new TypeFactory();
    const after = new TypeFactory();

    const oldA = before.addObjectType('A', { kind: property(before.addStringLiteralType('a'), Flags.Required) });
    const oldB = before.addObjectType('B', { kind: property(before.addStringLiteralType('b'), Flags.Required) });
    const oldDisc = before.addDiscriminatedObjectType('D', 'kind', { x: property(before.addStringType()) }, { a: oldA, b: oldB });

    const newA = after.addObjectType('A', {
      kind: property(after.addStringLiteralType('a'), Flags.Required),
      x: property(after.addStringType()),
    });
    const newB = after.addObjectType('B', {
      kind: property(after.addStringLiteralType('b'), Flags.Required),
    });
    const newDisc = after.addDiscriminatedObjectType('D', 'kind', {}, { a: newA, b: newB });

    expect(compareTypes(before.types, oldDisc, after.types, newDisc, 'r')).toEqual([
      { path: 'r[kind=b].x', kind: 'propertyRemoved', severity: 'breaking' },
    ]);
  });
});
