// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.
import { getObjectTypePropertyFlagsLabels, getScopeTypeLabels } from '@azure/bicep-types';
import { Change } from './changes';
import type { compareSnapshots } from './snapshot';

type Report = ReturnType<typeof compareSnapshots>;
const severities = ['breaking', 'review', 'additive'];

function message(change: Change): string {
  switch (change.kind) {
    case 'entryAdded': return 'entry added';
    case 'entryRemoved': return 'entry removed';
    case 'added': return 'added';
    case 'removed': return 'removed';
    case 'propertyRemoved': return 'property removed';
    case 'propertyAdded': return change.required ? 'required property added' : 'property added';
    case 'unionMemberAdded': return `union member added: ${change.value}`;
    case 'unionMemberRemoved': return `union member removed: ${change.value}`;
    case 'typeChanged': return `type: ${change.before} -> ${change.after}`;
    case 'flagsChanged': {
      const flags = (value: number) => getObjectTypePropertyFlagsLabels(value).join(', ') || 'none';
      return `flags: ${flags(change.before)} -> ${flags(change.after)}`;
    }
    case 'scopesChanged': {
      const scopes = (value: number) => getScopeTypeLabels(value).join(', ') || 'none';
      return `${change.field}: "${scopes(change.before)}" -> "${scopes(change.after)}"`;
    }
    case 'fieldChanged':
      return `${change.field}: ${JSON.stringify(change.before) ?? 'unset'} -> ${JSON.stringify(change.after) ?? 'unset'}`;
  }
}

export function formatJson(report: Report) {
  const changes = report.changes.map(change => ({ ...change, message: message(change) }));
  return JSON.stringify({ ...report, changes }, null, 2);
}

export function formatConsole({ base, compared, skipped, changes }: Report) {
  const lines = [`Compared ${compared} entries against ${base}; skipped ${skipped} unchanged entries.`];
  for (const severity of severities) {
    const items = changes.filter(change => change.severity === severity);
    lines.push(`\n${severity.toUpperCase()} (${items.length})`);
    for (const item of items) {
      lines.push(`  ${item.path}: ${message(item)}`);
    }
  }
  return lines.join('\n');
}

export function formatComment(compared: number, changes: Change[]): string {
  if (!changes.length) {
    return '';
  }
  const rows = [];
  let details = '';
  for (const severity of severities) {
    const items = changes.filter(change => change.severity === severity);
    rows.push(`| ${severity} | ${items.length} |`);
    if (items.length) {
      details += `${severity.toUpperCase()}\n`;
      for (const item of items) {
        details += `${item.path}: ${message(item)}\n`;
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
