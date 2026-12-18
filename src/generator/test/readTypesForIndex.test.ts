// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.
import { buildIndex, readTypesJson, TypeBaseKind, writeIndexJson, writeIndexMarkdown } from '@azure/bicep-types';
import { readTypesJsonForIndex } from '../src/index/readTypesForIndex';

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
