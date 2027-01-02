// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { Enum, getDiscriminatedUnionFromInheritance, getDiscriminator, getDoc, getEncode, getLifecycleVisibilityEnum, getMaxItems, getMinItems, getVisibilityForClass,
  IntrinsicType, isNeverType, isSecret, Model, ModelProperty, Program, Type, Union } from "@typespec/compiler";
import { DiscriminatedObjectType, ObjectType, ObjectTypeProperty, ObjectTypePropertyFlags, TypeBaseKind, TypeFactory, TypeReference } from "@azure/bicep-types";
import { createObjectTypeProperty, getDiscriminatorProperty, getInheritedIndexer, getModelAncestry, getObjectProperties, isArrayModel, isRecordModel } from "./model-helpers.js";
import { ModelRegistry } from "./model-registry.js";
import {
  addNumericType, getScalarBaseKind, getScalarEncodedWireType, hasReadOnlyExtension, parseEncodedWireType, parseScalarType,
  resolvePropertyNumericConstraints, resolvePropertyStringConstraints, resolveScalarConstraints,
} from "./scalar-types.js";

/**
 * Converts TypeSpec types, properties, models, and discriminated hierarchies into Bicep TypeFactory entries.
 */
export class TypeParser {
  private readonly registry = new ModelRegistry();
  private activeArrays = new Set<Model>();

  constructor(
    private readonly program: Program,
    readonly factory: TypeFactory,
    private readonly logWarning: (message: string) => void,
  ) {}

  /** Parse a property's type, applying property-level constraints. */
  parsePropertyType(prop: ModelProperty, getProp: ModelProperty = prop): TypeReference {
    const nullableInnerType = getNullableInnerType(prop.type);
    const getNullableInner = getNullableInnerType(getProp.type);
    if (nullableInnerType) {
      // Apply property-level constraints (e.g. @secret, @pattern) to the non-null member of `T | null`,
      // and unwrap the GET property's type independently so separate PUT/GET models still merge.
      const getInnerType = getNullableInner ?? getProp.type;
      const memberTypes = [...(prop.type as Union).variants.values()].map((variant) =>
        variant.type === nullableInnerType ? this.parseConstrainedPropertyType(prop, nullableInnerType, getInnerType) : this.factory.addNullType());
      return this.factory.addUnionType(memberTypes);
    }

    return this.parseConstrainedPropertyType(prop, prop.type, getNullableInner ?? getProp.type);
  }

  parseObjectProperty(putProp: ModelProperty | undefined, getProp: ModelProperty | undefined): ObjectTypeProperty | undefined {
    const prop = putProp ?? getProp;
    if (!prop || isNeverType(prop.type)) {
      // `never` properties (e.g. `ProxyResource<never>`'s `properties`) are absent from the payload.
      return undefined;
    }
    const propertyType = this.parsePropertyType(prop, getProp ?? prop);
    let flags = this.parsePropertyFlags(prop);
    if (!putProp) {
      flags = (flags & ~ObjectTypePropertyFlags.Required) | ObjectTypePropertyFlags.ReadOnly;
    }
    if (!getProp) {
      flags |= ObjectTypePropertyFlags.WriteOnly;
    }
    return createObjectTypeProperty(propertyType, flags, getDoc(this.program, prop));
  }

  parseType(type: Type, getType: Type = type): TypeReference {
    switch (type.kind) {
      case "Model":
        return this.parseModelType(type, getType.kind === "Model" ? getType : type);
      case "Scalar":
        return parseScalarType(this.program, this.factory, type, this.logWarning);
      case "Enum":
        return this.parseEnumType(type);
      case "EnumMember":
        return this.factory.addStringLiteralType(typeof type.value === "string" ? type.value : (type.value?.toString() ?? type.name));
      case "String":
        return this.factory.addStringLiteralType(type.value);
      case "Number":
        return this.factory.addIntegerType();
      case "Boolean":
        return this.factory.addBooleanType();
      case "Union":
        return this.parseUnionType(type);
      case "UnionVariant":
        // e.g. a discriminator value written as `kind: KindUnion.Value`
        return this.parseType(type.type);
      case "ModelProperty":
        // e.g. a property typed as another model's property: `url: OtherModel.value`
        return this.parseType(type.type);
      case "Intrinsic":
        return this.parseIntrinsicType(type);
      default:
        this.logWarning(`Unrecognized type kind: ${type.kind}. Returning 'any'.`);
        return this.factory.addAnyType();
    }
  }

  handlePolymorphicType(discriminatedObjectType: DiscriminatedObjectType, model: Model, getModel: Model = model, readOnly = false): void {
    const discriminator = getDiscriminator(this.program, model);
    if (!discriminator) return;

    const [discriminatedUnion, diagnostics] = getDiscriminatedUnionFromInheritance(model, discriminator);
    this.program.reportDiagnostics(diagnostics);
    const [getDiscriminatedUnion, getDiagnostics] = getDiscriminatedUnionFromInheritance(getModel, getDiscriminator(this.program, getModel) ?? discriminator);
    this.program.reportDiagnostics(getDiagnostics);

    const variants = new Map([...getDiscriminatedUnion.variants, ...discriminatedUnion.variants]);
    // Like autorest.bicep, variants only declare the properties not already defined by the base type.
    const excludedAncestors = new Set([...getModelAncestry(model), ...getModelAncestry(getModel)]);
    for (const [discriminatorValue, derived] of variants) {
      const objectTypeRef = this.parseModelType(derived, getDiscriminatedUnion.variants.get(discriminatorValue) ?? derived, excludedAncestors, readOnly, discriminatorValue);
      const objectType = this.factory.lookupType(objectTypeRef);
      if (objectType.type !== TypeBaseKind.ObjectType) {
        this.logWarning(`Found unexpected element of discriminated type '${discriminatedObjectType.name}'`);
        continue;
      }

      discriminatedObjectType.elements[discriminatorValue] = objectTypeRef;

      // Add the discriminator property to the subtype
      const discriminatorName = discriminatedObjectType.discriminator;
      const baseDiscriminatorProperty = model.properties.get(discriminatorName);
      const description = objectType.properties[discriminatorName]?.description ?? (baseDiscriminatorProperty ? getDoc(this.program, baseDiscriminatorProperty) : undefined);
      objectType.properties[discriminatorName] = createObjectTypeProperty(this.factory.addStringLiteralType(discriminatorValue), ObjectTypePropertyFlags.Required, description);
    }
  }

  private parseConstrainedPropertyType(prop: ModelProperty, baseType: Type, getType: Type): TypeReference {
    if (baseType.kind === "Model" && isArrayModel(baseType)) {
      const getModel = getType.kind === "Model" && isArrayModel(getType) ? getType : baseType;
      return this.parseArray(baseType, getModel, prop);
    }

    const encodedWireType = getEncode(this.program, prop)?.type
      ?? (baseType.kind === "Scalar" ? getScalarEncodedWireType(this.program, baseType) : undefined);
    if (encodedWireType) {
      const sourceIsString = baseType.kind === "Scalar" && getScalarBaseKind(baseType) === "string";
      if (!sourceIsString && getScalarBaseKind(encodedWireType) === "string") {
        const propConstraints = resolvePropertyStringConstraints(this.program, prop, baseType);
        const wireConstraints = resolveScalarConstraints(this.program, encodedWireType);
        return this.factory.addStringType(
          propConstraints.sensitive ?? wireConstraints.sensitive,
          propConstraints.minLen ?? wireConstraints.minLen,
          propConstraints.maxLen ?? wireConstraints.maxLen,
          propConstraints.pattern ?? wireConstraints.pattern,
        );
      }
      const encodedType = parseEncodedWireType(this.program, this.factory, baseType, encodedWireType, this.logWarning);
      if (encodedType) {
        return encodedType;
      }
    }

    const scalarKind = baseType.kind === "Scalar" ? getScalarBaseKind(baseType) : undefined;
    if (scalarKind === "integer" || scalarKind === "float") {
      const { minValue, maxValue } = resolvePropertyNumericConstraints(this.program, prop, baseType);
      if (minValue !== undefined || maxValue !== undefined) {
        return addNumericType(this.factory, minValue, maxValue);
      }
    }

    const { sensitive, minLen, maxLen, pattern } = resolvePropertyStringConstraints(this.program, prop, baseType);
    if (sensitive || minLen !== undefined || maxLen !== undefined || pattern !== undefined) {
      if (scalarKind === "string" || (baseType.kind === "Model" && baseType.name === "string")) {
        return this.factory.addStringType(sensitive, minLen, maxLen, pattern);
      }
    }

    return this.parseType(baseType, getType);
  }

  private parseArray(model: Model, getModel: Model, prop?: ModelProperty): TypeReference {
    const elementType = model.indexer?.value;
    const minLength = (prop ? getMinItems(this.program, prop) : undefined) ?? getMinItems(this.program, model);
    const maxLength = (prop ? getMaxItems(this.program, prop) : undefined) ?? getMaxItems(this.program, model);

    // Direct or mutual array-only cycles (e.g. `model Tree is Tree[]`) cannot be represented
    // as cyclic ArrayTypes in Bicep (writeMarkdown recursively formats `T[]`), so break the cycle with `any`.
    if (this.activeArrays.has(model)) {
      return this.factory.addAnyType();
    }

    this.activeArrays.add(model);
    try {
      const itemType = elementType ? this.parseType(elementType, getModel.indexer?.value) : this.factory.addAnyType();
      return this.factory.addArrayType(itemType, minLength, maxLength);
    } finally {
      this.activeArrays.delete(model);
    }
  }

  private parseModelType(model: Model, getModel: Model = model, excludedAncestors?: Set<Model>, readOnly = false, discriminatorValue?: string): TypeReference {
    if (isArrayModel(model)) {
      return this.parseArray(model, getModel);
    }

    if (isRecordModel(model)) {
      const modelName = this.registry.getMergedModelName(model, getModel);
      const existing = this.registry.lookup(model, getModel);
      if (existing) {
        return existing;
      }
      const ref = this.factory.addObjectType(modelName, {}, undefined, isSecret(this.program, model) || undefined);
      // Cache before recursing to handle circular record types such as `model Tree is Record<Tree>`.
      this.registry.register(model, getModel, ref);
      const valueType = model.indexer?.value;
      if (valueType) {
        this.withFreshArrayCycleScope(() => {
          (this.factory.lookupType(ref) as ObjectType).additionalProperties = this.parseType(valueType, getModel.indexer?.value);
        });
      }
      return ref;
    }

    const modelName = this.registry.getMergedModelName(model, getModel);
    const slot = excludedAncestors
      ? `${readOnly ? "readOnlyVariant" : "variant"}:${discriminatorValue ?? ""}`
      : "normal";
    const existing = this.registry.lookup(model, getModel, slot);
    if (existing) {
      return existing;
    }

    const properties: Record<string, ObjectTypeProperty> = {};
    const discriminatorProp = getDiscriminatorProperty(this.program, model);

    let definition: TypeReference;
    if (discriminatorProp) {
      definition = this.factory.addDiscriminatedObjectType(modelName, discriminatorProp, properties, {});
    } else {
      definition = this.factory.addObjectType(modelName, properties, undefined, isSecret(this.program, model) || undefined);
    }

    // Cache before recursing to handle circular references (including inherited indexers)
    this.registry.register(model, getModel, definition, slot);

    this.withFreshArrayCycleScope(() => {
      if (!discriminatorProp) {
        const indexer = getInheritedIndexer(model);
        if (indexer?.value) {
          (this.factory.lookupType(definition) as ObjectType).additionalProperties = this.parseType(indexer.value, getInheritedIndexer(getModel)?.value);
        }
      }

      for (const { propName, putProp, getProp } of getObjectProperties(this.program, model, getModel, excludedAncestors)) {
        if (discriminatorProp && propName === discriminatorProp) {
          continue;
        }

        const property = this.parseObjectProperty(readOnly ? undefined : putProp, getProp);
        if (property) {
          properties[propName] = property;
        }
      }

      if (discriminatorProp) {
        const discriminatedType = this.factory.lookupType(definition) as DiscriminatedObjectType;
        this.handlePolymorphicType(discriminatedType, model, getModel, readOnly);
      }
    });

    return definition;
  }

  /**
   * Resets active array cycle tracking when entering a named ObjectType/DiscriminatedObjectType,
   * since object-mediated cycles (e.g. `Configuration { configurations?: Configuration[] }`)
   * terminate via ModelRegistry and do not recurse in writeMarkdown.
   */
  private withFreshArrayCycleScope<T>(fn: () => T): T {
    const previous = this.activeArrays;
    this.activeArrays = new Set();
    try {
      return fn();
    } finally {
      this.activeArrays = previous;
    }
  }

  private parseEnumType(enumType: Enum): TypeReference {
    const members = [...enumType.members.values()];
    if (members.length === 0) {
      return this.factory.addStringType();
    }

    const memberTypes = members
      .filter((member) => typeof member.value !== "number")
      .map((member) => this.factory.addStringLiteralType(typeof member.value === "string" ? member.value : member.name));

    if (members.some((member) => typeof member.value === "number")) {
      memberTypes.push(this.factory.addIntegerType());
    }

    return memberTypes.length === 1 ? memberTypes[0] : this.factory.addUnionType(memberTypes);
  }

  private parseUnionType(union: Union): TypeReference {
    const variants = [...union.variants.values()];
    if (variants.length === 0) {
      return this.factory.addAnyType();
    }

    const memberTypes = variants.map((variant) => this.parseType(variant.type));
    return memberTypes.length === 1 ? memberTypes[0] : this.factory.addUnionType(memberTypes);
  }

  private parseIntrinsicType(intrinsic: IntrinsicType): TypeReference {
    return intrinsic.name === "null" ? this.factory.addNullType() : this.factory.addAnyType();
  }

  private parsePropertyFlags(prop: ModelProperty): ObjectTypePropertyFlags {
    let flags = ObjectTypePropertyFlags.None;

    if (!prop.optional) {
      flags |= ObjectTypePropertyFlags.Required;
    }

    const lifecycleEnum = getLifecycleVisibilityEnum(this.program);
    if (lifecycleEnum) {
      const visibilityModifiers = getVisibilityForClass(this.program, prop, lifecycleEnum);
      const modifierNames = new Set([...visibilityModifiers].map((m) => m.name));

      const hasRead = modifierNames.has("Read");
      const writable = modifierNames.has("Create") || modifierNames.has("Update");

      if (hasRead && !writable) {
        flags |= ObjectTypePropertyFlags.ReadOnly;
      }
      if (writable && !hasRead) {
        flags |= ObjectTypePropertyFlags.WriteOnly;
      }
    }

    if (!(flags & ObjectTypePropertyFlags.WriteOnly) && hasReadOnlyExtension(this.program, prop)) {
      flags |= ObjectTypePropertyFlags.ReadOnly;
    }

    return flags;
  }
}

function getNullableInnerType(type: Type): Type | undefined {
  if (type.kind !== "Union") {
    return undefined;
  }
  const variants = [...type.variants.values()].map((variant) => variant.type);
  const nonNullVariants = variants.filter((variant) => !(variant.kind === "Intrinsic" && variant.name === "null"));
  return variants.length === 2 && nonNullVariants.length === 1 ? nonNullVariants[0] : undefined;
}
