// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.
import { ObjectTypePropertyFlags as Flags, TypeBaseKind as Kind } from '@azure/bicep-types';

export type Usage = 'input' | 'output' | 'both';
export type Severity = 'breaking' | 'review' | 'additive';
export type FieldValue = number | string | boolean | undefined;
export type Change = { path: string; severity: Severity } & (
  | { kind: 'entryAdded' | 'entryRemoved' | 'added' | 'removed' | 'propertyRemoved' }
  | { kind: 'propertyAdded'; required: boolean }
  | { kind: 'unionMemberAdded' | 'unionMemberRemoved'; value: string }
  | { kind: 'flagsChanged' | 'scopesChanged'; field: string; before: number; after: number }
  | { kind: 'typeChanged'; before: string; after: string }
  | { kind: 'fieldChanged'; field: string; before: FieldValue; after: FieldValue }
);

export function classifyPropertyChange(before: Flags, after: Flags, usage: Usage): Severity {
  const gained = after & ~before;
  const required = (gained & Flags.Required) && !(after & Flags.ReadOnly);
  const restrictsInput = usage !== 'output' && (required || (gained & Flags.ReadOnly));
  const restrictsOutput = usage !== 'input' && (gained & Flags.WriteOnly);
  return restrictsInput || restrictsOutput ? 'breaking' : 'review';
}

export function classifyTypeChange(before: Kind, after: Kind): Severity {
  const ambiguous = [Kind.AnyType, Kind.BuiltInType, Kind.StringLiteralType, Kind.DiscriminatedObjectType];
  return ambiguous.includes(before) || ambiguous.includes(after) ? 'review' : 'breaking';
}

export function classifyUnionMemberChange(kind: 'unionMemberAdded' | 'unionMemberRemoved', usage: Usage, stillAccepted = false): Severity {
  if (kind === 'unionMemberAdded') {
    return usage === 'input' ? 'additive' : 'review';
  }
  return usage === 'output' || stillAccepted ? 'review' : 'breaking';
}
