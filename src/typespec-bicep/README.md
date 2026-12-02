# @azure-tools/typespec-bicep

TypeSpec emitter that generates Bicep type definitions from TypeSpec specifications.

This is the TypeSpec equivalent of the `@autorest/bicep` AutoRest extension. Instead of processing OpenAPI/Swagger specs through the AutoRest pipeline, this emitter works directly with TypeSpec programs to generate the same Bicep type output.

## Installation

```bash
npm install @azure-tools/typespec-bicep
```

## Usage

Add the emitter to your `tspconfig.yaml`:

```yaml
emit:
  - "@azure-tools/typespec-bicep"
```

Then run the TypeSpec compiler:

```bash
tsp compile .
```

## Output

For each ARM resource provider and API version found in the TypeSpec program, the emitter generates:

- `{namespace}/{apiVersion}/types.json` — Runtime type metadata in the [bicep-types](https://github.com/Azure/bicep-types) format
- `{namespace}/{apiVersion}/types.md` — Human-readable type documentation
- `{namespace}/{apiVersion}/samples.md` — Bicep usage examples

## How It Works

The emitter:

1. **Creates a snapshot for each declared service version** using `@typespec/versioning`, applying version-specific additions, removals, renames, and type changes
2. **Walks each service snapshot** to discover ARM resource models (types that extend `TrackedResource`, `ProxyResource`, or `ExtensionResource` from `@azure-tools/typespec-azure-resource-manager`)
3. **Extracts resource metadata** — provider namespace, type segments, API version, and scope
4. **Converts TypeSpec types to Bicep types** using the `TypeFactory` from the `bicep-types` library
5. **Generates output files** in the same format as `@autorest/bicep`, preserving all declared API versions side by side

For services without `@versioned`, the emitter retains the convention of using the
last member of a `Versions` enum as the API version.

When a resource uses separate PUT request and response models, the emitter combines
their properties recursively. Input types, constraints, and requiredness come from
the PUT body; response-only properties remain read-only and request-only properties
are write-only.

## Architecture

This package mirrors the architecture of `@autorest/bicep` (the AutoRest plugin in `src/autorest.bicep/`):

| autorest.bicep | typespec-bicep | Purpose |
|---|---|---|
| `main.ts` (AutoRest plugin) | `index.ts` (`$onEmit`) | Entry point |
| `resources.ts` (CodeModel parsing) | `resources.ts` (TypeSpec program walking) | Resource discovery |
| `type-generator.ts` (Schema→TypeFactory) | `type-generator.ts` (TypeSpec Type→TypeFactory) | Type conversion |
| `sample-generator.ts` | `sample-generator.ts` | Sample generation |
| `utils.ts` | `utils.ts` | Shared utilities |

### Key Differences from autorest.bicep

| Aspect | autorest.bicep | typespec-bicep |
|---|---|---|
| **Input** | AutoRest CodeModel (from OpenAPI/Swagger) | TypeSpec Program (from `.tsp` files) |
| **Plugin system** | `AutoRestExtension.add("bicep", ...)` | `$onEmit(context: EmitContext)` |
| **Library definition** | N/A (AutoRest convention) | `$lib = createTypeSpecLibrary(...)` |
| **Configuration** | AutoRest YAML pipeline | `tspconfig.yaml` emitter options |
| **Resource discovery** | Parse HTTP paths from CodeModel operations | Walk TypeSpec AST for ARM resource models |
| **Type conversion** | `@autorest/codemodel` Schema types | TypeSpec compiler `Type` system |
| **Output** | `host.writeFile()` via AutoRest | Direct filesystem writes |

## Dependencies

- **[bicep-types](https://github.com/Azure/bicep-types)** — Core type system used by Bicep to understand resource types
- **[@typespec/compiler](https://typespec.io/)** — TypeSpec compiler (peer dependency)
- **[@typespec/http](https://typespec.io/)** — HTTP protocol bindings (peer dependency)
- **[@typespec/versioning](https://typespec.io/)** — Version-specific service snapshots (peer dependency)
- **[@azure-tools/typespec-azure-resource-manager](https://github.com/Azure/typespec-azure)** — ARM resource model library (peer dependency)
