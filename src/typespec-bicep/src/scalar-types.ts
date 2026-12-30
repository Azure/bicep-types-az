// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { getEncode, getFormat, getMaxLength, getMaxValue, getMinLength, getMinValue, getPattern, isSecret, ModelProperty, Program, Scalar, Type } from "@typespec/compiler";
import { getExtensions } from "@typespec/openapi";
import { TypeFactory, TypeReference } from "@azure/bicep-types";

const uuidLength = 36;
const uuidPattern = "^[0-9a-fA-F]{8}-([0-9a-fA-F]{4}-){3}[0-9a-fA-F]{12}$";

// Single source of truth for how built-in TypeSpec scalars map to Bicep kinds,
// so classification logic isn't duplicated across the functions that need it.
const STRING_SCALAR_NAMES = new Set(["string", "url", "uuid", "duration", "armResourceIdentifier", "bytes", "plainDate", "plainTime", "utcDateTime", "offsetDateTime"]);
const INTEGER_SCALAR_NAMES = new Set(["int8", "int16", "int32", "int64", "uint8", "uint16", "uint32", "uint64", "integer", "safeint"]);
const FLOAT_SCALAR_NAMES = new Set(["float", "float32", "float64", "decimal", "decimal128", "numeric"]);

export type ScalarBaseKind = "string" | "integer" | "float" | "boolean" | "null";

/** Walk a scalar's base-scalar chain and classify it by its built-in root type, if any. */
export function getScalarBaseKind(scalar: Scalar): ScalarBaseKind | undefined {
  let current: Scalar | undefined = scalar;
  while (current) {
    if (STRING_SCALAR_NAMES.has(current.name)) return "string";
    if (INTEGER_SCALAR_NAMES.has(current.name)) return "integer";
    if (FLOAT_SCALAR_NAMES.has(current.name)) return "float";
    if (current.name === "boolean") return "boolean";
    if (current.name === "null") return "null";
    current = current.baseScalar;
  }
  return undefined;
}

export interface StringConstraints {
  sensitive?: true;
  minLen?: number;
  maxLen?: number;
  pattern?: string;
}

export interface NumericConstraints {
  minValue?: number;
  maxValue?: number;
}

/** Return `@pattern` only when non-empty; Swagger/OpenAPI specs sometimes carry `@pattern("")`. */
function getNonEmptyPattern(program: Program, target: Type): string | undefined {
  return getPattern(program, target) || undefined;
}

/** Whether a property carries `@extension("x-ms-secret", true)` (TypeSpec's OpenAPI equivalent of `@secret`). */
function hasSecretExtension(program: Program, prop: ModelProperty): boolean {
  return getExtensions(program, prop).get("x-ms-secret") === true;
}

/**
 * Whether a property, or a scalar in its type's base chain, carries the OpenAPI
 * `@extension("readOnly", true)` that Swagger emits as `"readOnly": true`.
 */
export function hasReadOnlyExtension(program: Program, prop: ModelProperty): boolean {
  const isReadOnly = (target: Type) => (getExtensions(program, target) as ReadonlyMap<string, unknown>).get("readOnly") === true;
  if (isReadOnly(prop)) {
    return true;
  }
  for (let scalar = prop.type.kind === "Scalar" ? prop.type : undefined; scalar; scalar = scalar.baseScalar) {
    if (isReadOnly(scalar)) {
      return true;
    }
  }
  return false;
}

/** Resolve string and numeric constraints declared on a scalar type. */
export function resolveScalarConstraints(program: Program, scalar: Scalar): StringConstraints & NumericConstraints {
  const isUuid = getFormat(program, scalar) === "uuid" || scalar.name === "uuid";

  return {
    sensitive: isSecret(program, scalar) ? true : undefined,
    minLen: getMinLength(program, scalar) ?? (isUuid ? uuidLength : undefined),
    maxLen: getMaxLength(program, scalar) ?? (isUuid ? uuidLength : undefined),
    pattern: getNonEmptyPattern(program, scalar) ?? (isUuid ? uuidPattern : undefined),
    minValue: getMinValue(program, scalar),
    maxValue: getMaxValue(program, scalar),
  };
}

/** Resolve a property's string constraints, falling back to its scalar base type's constraints. */
export function resolvePropertyStringConstraints(program: Program, prop: ModelProperty, baseType: Type): StringConstraints {
  const scalarConstraints = baseType.kind === "Scalar" ? resolveScalarConstraints(program, baseType) : undefined;
  const format = getFormat(program, prop) ?? (baseType.kind === "Scalar" ? getFormat(program, baseType) : undefined);
  const isUuid = format === "uuid";

  return {
    sensitive: isSecret(program, prop) || isSecret(program, baseType) || hasSecretExtension(program, prop) ? true : undefined,
    minLen: getMinLength(program, prop) ?? scalarConstraints?.minLen ?? (isUuid ? uuidLength : undefined),
    maxLen: getMaxLength(program, prop) ?? scalarConstraints?.maxLen ?? (isUuid ? uuidLength : undefined),
    pattern: getNonEmptyPattern(program, prop) ?? scalarConstraints?.pattern ?? (isUuid ? uuidPattern : undefined),
  };
}

/** Resolve a property's numeric constraints, falling back to its scalar base type's constraints. */
export function resolvePropertyNumericConstraints(program: Program, prop: ModelProperty, baseType: Type): NumericConstraints {
  const scalarConstraints = baseType.kind === "Scalar" ? resolveScalarConstraints(program, baseType) : undefined;

  return {
    minValue: getMinValue(program, prop) ?? scalarConstraints?.minValue,
    maxValue: getMaxValue(program, prop) ?? scalarConstraints?.maxValue,
  };
}

/** Bicep has no float type: round bounds inward to integers, matching autorest.bicep. */
export function addNumericType(factory: TypeFactory, minValue?: number, maxValue?: number): TypeReference {
  return factory.addIntegerType(
    minValue === undefined ? undefined : Math.ceil(minValue),
    maxValue === undefined ? undefined : Math.floor(maxValue),
  );
}

/** Walk a scalar's base-scalar chain and return the first `@encode(...)` wire type, if any. */
export function getScalarEncodedWireType(program: Program, scalar: Scalar): Scalar | undefined {
  let current: Scalar | undefined = scalar;
  while (current) {
    const wireType = getEncode(program, current)?.type;
    if (wireType) return wireType;
    current = current.baseScalar;
  }
  return undefined;
}

/**
 * Return the wire type for `@encode(...)` when it changes the Bicep representation
 * (e.g. `@encode("unixTimestamp", int32) utcDateTime` -> int, or `@encode(string) int64` -> string).
 * String-to-string encodings (e.g. `@encode("rfc3339", string) utcDateTime`) return `undefined`
 * so the caller preserves string constraints from the source scalar/property.
 */
export function parseEncodedWireType(
  program: Program,
  factory: TypeFactory,
  sourceType: Type,
  wireType: Scalar | undefined,
  logWarning: (message: string) => void,
): TypeReference | undefined {
  if (!wireType) {
    return undefined;
  }
  const sourceIsString = sourceType.kind === "Scalar" && getScalarBaseKind(sourceType) === "string";
  if (sourceIsString && getScalarBaseKind(wireType) === "string") {
    return undefined;
  }
  return parseScalarType(program, factory, wireType, logWarning);
}

export function parseScalarType(
  program: Program,
  factory: TypeFactory,
  scalar: Scalar,
  logWarning: (message: string) => void,
): TypeReference {
  const encodedWireType = getScalarEncodedWireType(program, scalar);
  if (encodedWireType) {
    if (getScalarBaseKind(encodedWireType) === "string" && getScalarBaseKind(scalar) !== "string") {
      const scalarConstraints = resolveScalarConstraints(program, scalar);
      const wireConstraints = resolveScalarConstraints(program, encodedWireType);
      return factory.addStringType(
        scalarConstraints.sensitive ?? wireConstraints.sensitive,
        scalarConstraints.minLen ?? wireConstraints.minLen,
        scalarConstraints.maxLen ?? wireConstraints.maxLen,
        scalarConstraints.pattern ?? wireConstraints.pattern,
      );
    }
    const encodedType = parseEncodedWireType(program, factory, scalar, encodedWireType, logWarning);
    if (encodedType) {
      return encodedType;
    }
  }

  const { sensitive, minLen, maxLen, pattern, minValue, maxValue } = resolveScalarConstraints(program, scalar);

  switch (getScalarBaseKind(scalar)) {
    case "string":
      // Includes "bytes" (base64-encoded) and date/time scalars, which are all represented as strings.
      return factory.addStringType(sensitive, minLen, maxLen, pattern);
    case "boolean":
      return factory.addBooleanType();
    case "integer":
      return factory.addIntegerType(minValue, maxValue);
    case "float":
      return addNumericType(factory, minValue, maxValue);
    case "null":
      return factory.addNullType();
    default:
      logWarning(`Unknown scalar type: ${scalar.name}. Returning 'any'.`);
      return factory.addAnyType();
  }
}
