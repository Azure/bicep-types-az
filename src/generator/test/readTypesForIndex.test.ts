// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.
import { buildIndex, readTypesJson, TypeBaseKind, writeIndexJson, writeIndexMarkdown } from '@azure/bicep-types';
import { readTypesJsonForIndex } from '../src/index/readTypesForIndex';
import { selectLegacyFallbacks } from '../src/index/legacyFallback';

describe('selectLegacyFallbacks', () => {
  const directory = 'widgets_0/contoso/v1';
  const resource = (name: string) => ({ $type: 'ResourceType', name: `Contoso/${name}@v1` });
  const action = (name: string, resourceType = 'Contoso/widgets') => ({
    $type: 'ResourceFunctionType', resourceType, apiVersion: 'v1', name, output: { $ref: '#/0' },
  });
  const file = (relativePath: string, ...entries: object[]) => ({
    relativePath, types: readTypesJsonForIndex(JSON.stringify([{ $type: 'StringType' }, ...entries])),
  });
  const tsp = file('_tsp/widgets/contoso/v1/types.json', resource('Widgets'), action('RUN'));
  const legacy = file(`_legacy/${directory}/types.json`, resource('widgets'), action('run'), resource('old'),
    action('listKeys'), action('check', 'Contoso'), resource('retired'));

  it('mixes approved actions and resources without renumbering, resurrecting retired entries or mutating files', () => {
    const files = [legacy, tsp];
    const approvals = { [directory]: ['old', 'widgets:listKeys', ':check'] };
    const warn = jest.fn();
    const index = buildIndex(selectLegacyFallbacks(files, approvals), warn);
    expect(index.resources).toEqual({
      'Contoso/Widgets@v1': { relativePath: tsp.relativePath, index: 1 },
      'Contoso/old@v1': { relativePath: legacy.relativePath, index: 3 },
    });
    expect(index.resourceFunctions['contoso/widgets'].v1).toEqual([
      { relativePath: legacy.relativePath, index: 4 }, { relativePath: tsp.relativePath, index: 2 },
    ]);
    expect(index.resourceFunctions.contoso.v1).toEqual([{ relativePath: legacy.relativePath, index: 5 }]);
    expect(warn).not.toHaveBeenCalled();
    expect(buildIndex(selectLegacyFallbacks([...files].reverse(), approvals), warn)).toEqual(index);
    expect(legacy.types[1].type).toBe(TypeBaseKind.ResourceType);
  });

  it('preserves uncovered versions but rejects unreviewed overlap, stale approvals and ambiguous actions', () => {
    expect(selectLegacyFallbacks([legacy], {})).toEqual([legacy]);
    expect(() => selectLegacyFallbacks([legacy, tsp], {})).toThrow(/Reconcile/);
    expect(() => selectLegacyFallbacks([legacy, tsp], { [directory]: ['widgets:run'] })).toThrow(/superseded/);
    expect(() => selectLegacyFallbacks([tsp], { [directory]: ['old'] })).toThrow(/Missing approved/);
    const duplicate = file(legacy.relativePath, action('listKeys'), action('LISTKEYS'));
    expect(() => selectLegacyFallbacks([duplicate, tsp], { [directory]: ['widgets:listKeys'] })).toThrow(/Duplicate/);
  });
});

describe('readTypesJsonForIndex', () => {
  it('produces identical index output to readTypesJson while preserving type indices', () => {
    const content = JSON.stringify([
      { $type: TypeBaseKind.StringType },
      { $type: TypeBaseKind.ObjectType, name: 'WidgetProperties', properties: { id: { type: { $ref: '#/0' }, flags: 0 } } },
      { $type: TypeBaseKind.ResourceType, name: 'Contoso.Widgets/widgets@2024-01-01', body: { $ref: '#/1' }, readableScopes: 8, writableScopes: 8 },
      { $type: TypeBaseKind.AnyType },
      { $type: TypeBaseKind.ResourceFunctionType, name: 'listKeys', resourceType: 'Contoso.Widgets/widgets', apiVersion: '2024-01-01', output: { $ref: '#/1' } },
      { $type: TypeBaseKind.NamespaceFunctionType, name: 'getWidget', outputType: { $ref: '#/1' } },
    ]);

    const expected = buildIndex([{ relativePath: 'contoso/types.json', types: readTypesJson(content) }], () => undefined);
    const actual = buildIndex([{ relativePath: 'contoso/types.json', types: readTypesJsonForIndex(content) }], () => undefined);

    expect(writeIndexJson(actual)).toBe(writeIndexJson(expected));
    expect(writeIndexMarkdown(actual)).toBe(writeIndexMarkdown(expected));
  });
});
