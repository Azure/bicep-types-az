// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.
import { ObjectTypePropertyFlags as Flags, ScopeType, TypeFactory, TypeReference } from '@azure/bicep-types';
import { compareTypes, formatComment } from '../src/typeDiff';

it('leaves no comment for equivalent contracts and escapes generated content', () => {
  expect(formatComment(1, [])).toBe('');
  const body = formatComment(1, [
    { severity: 'review', path: 'x', message: '</code></pre>' },
    { severity: 'breaking', path: 'y', message: 'removed' },
  ]);
  expect(body).toContain('| breaking | 1 |');
  expect(body).toContain('x: &lt;/code&gt;&lt;/pre&gt;');
  expect(body.indexOf('y: removed')).toBeLessThan(body.indexOf('x:'));
});

it('bounds large PR comments without losing the counts', () => {
  const body = formatComment(1, [{ severity: 'breaking', path: 'x', message: 'a'.repeat(70000) }]);
  expect(body.length).toBeLessThan(65536);
  expect(body).toContain('| breaking | 1 |');
  expect(body).toContain('truncated');
});

function property(type: TypeReference, flags = Flags.None) {
  return { type, flags };
}

describe('semantic type diff', () => {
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
      { path: 'root.value', severity: 'breaking', message: 'property removed' },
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
      expect.objectContaining({ path: 'items[].key', severity: 'breaking' }),
    ]);
  });

  it('distinguishes nullable dictionary inputs from outputs even when shared', () => {
    const f = new TypeFactory();
    const id = f.addObjectType('Identity', {});
    const oldMap = f.addObjectType('Map', {}, id);
    const newMap = f.addObjectType('Map', {}, f.addUnionType([id, f.addNullType()]));
    const action = (map: TypeReference) => f.addResourceFunctionType('list', 'Test/items', 'v1', map, map);
    expect(compareTypes(f.types, action(oldMap), f.types, action(newMap), 'list')).toEqual([
      { path: 'list.input[*]', severity: 'additive', message: 'union member added: null' },
      { path: 'list.output[*]', severity: 'review', message: 'union member added: null' },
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
      expect.objectContaining({ severity: 'breaking', message: expect.stringContaining('writableScopes') }),
      { path: 'root.mode', severity: 'breaking', message: 'union member removed: "b"' },
      { path: 'root.size', severity: 'review', message: 'minValue: 1 -> 2' },
    ]);
  });
});
