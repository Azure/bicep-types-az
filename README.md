![Build](https://github.com/Azure/bicep-types-az/workflows/Build/badge.svg) [![codecov](https://codecov.io/gh/Azure/bicep-types-az/branch/main/graph/badge.svg)](https://codecov.io/gh/Azure/bicep-types-az) [![Build Status](https://dev.azure.com/msazure/One/_apis/build/status/OneBranch/BicepMirror-Types-Az/BicepMirror-Types-Az-Official?repoName=BicepMirror-Types-Az&branchName=main)](https://dev.azure.com/msazure/One/_build/latest?definitionId=179851&repoName=BicepMirror-Types-Az&branchName=main)

# bicep-types-az
Bicep type definitions for ARM resources

## Browsing available types
See [/generated/index.md](./generated/index.md) for a searchable list of all the available types. You can view individual type definitions by clicking on api versions.

## Re-generating types
1. Under [GitHub Actions](https://github.com/azure/bicep-types-az/actions), run the "Update Types" workflow on the main branch. Usually you'll want to leave the git ref input as "master" for this workflow.
1. After ~2hrs, this action will generate a PR in this repo from a branch named `autogenerate`.
1. To workaround [this issue](https://github.com/peter-evans/create-pull-request/issues/48), close the PR and open it to trigger Merge Validation to run.
1. Merge the PR. Type differences can be reviewed by looking at the Markdown files in [/generated](./generated).

## Running generation locally
The generator prefers TypeSpec for each top-level service folder with a non-data-plane
`tspconfig.yaml` and sibling `main.tsp`. Otherwise it uses AutoRest resource-manager readmes.
Services that still need AutoRest despite having TypeSpec projects are grouped by reason in
[config.ts](./src/generator/src/config.ts).

If an existing AutoRest service gains a TypeSpec project, generation stops before replacing its
published types. Either add a documented opt-out or [migrate the service](./.github/skills/migrate-service-to-typespec/SKILL.md)
by moving its output to `generated/_legacy` before generation and reviewing the resulting types.

### Initial setup
1. Clone this repo
1. Ensure you have a copy of the [azure-rest-api-specs](https://github.com/Azure/azure-rest-api-specs) repo checked out locally.
1. Build both emitters:
    ```sh
    cd src/autorest.bicep
    npm ci
    npm run build
    cd ../typespec-bicep
    npm ci
    npm run build
    ```
1. Change to the generator directory, and install dependencies:
    ```sh
    cd ../../src/generator
    npm ci
    ```

### Running
When the selected specs include TypeSpec projects, the generator runs `pnpm install` once at the root of the specs repo before compiling each project. pnpm is installed with the generator dependencies and is available automatically through `npm run generate`; no global installation is needed. AutoRest-only generation skips this install step.

1. To run generation across the entire specs repo:
    ```sh
    npm run generate -- --specs-dir {path to azure-rest-api-specs}
    ```
1. To run generation for a top-level path in the specs repo (e.g. 'dns'):
    ```sh
    npm run generate -- --specs-dir {path to azure-rest-api-specs} --path-prefix dns
    ```
1. To see other available generation parameters, including debugging options:
    ```sh
    npm run generate -- --help
    ```

### Comparing generated resource contracts

After regenerating the indexes, run from `src/generator`:

```sh
npm run diff -- --base origin/main
npm run --silent diff -- --base HEAD --json
```

The command compares indexed resources and resource functions in the working tree
against a local Git revision (default: `origin/main`). Use `HEAD` for uncommitted
generation changes. It skips unchanged references to unchanged files, follows
recursive references, and ignores internal model names, descriptions, sharing,
property order, and union nesting and order. Paths use `[]` for array items and
`[*]` for dictionary values.

Resource type names and function targets match case-insensitively. Removing
string literals from an extensible enum is a review item when unrestricted
`string` still accepts those values: editor suggestions may change.

With `--json`, each change includes `path`, `severity`, `kind`, and a readable
`message`. Filter on `kind` rather than parsing the message. For example,
`unionMemberAdded` includes `value`, while `fieldChanged` includes the field
and its `before` and `after` values (omitted when unset).

Exit code `2` indicates breaking changes, `1` a command error, and `0` no detected
breaking changes. Inspect **review** items even on success: for example, accepting
null in an input is additive, but returning null may affect existing callers.
This is a structural check, not a Bicep compilation test. It does not compare
Markdown, extension configuration, or namespace functions.

On PRs targeting `main`, GitHub Actions compares the PR head with its merge base
using the base branch's comparer. It updates one non-blocking comment when
differences exist and removes it when they disappear. To reproduce locally,
use `npm run diff -- --base <merge-base-sha> --head <pr-head-sha>` with both
commits fetched. Add `--markdown` to preview the comment.

### Debugging in VSCode
1. Ensure you have cloned the [azure-rest-api-specs](https://github.com/Azure/azure-rest-api-specs) repo into the same directory that you have cloned this repo - e.g. so you have the following folder structure:
    ```
    .
    ./bicep-types-az
    ./azure-rest-api-specs
    ```
1. Use the `Generate Single` VSCode action, and specify a 'base path' from the `specifications` folder in the [azure-rest-api-specs](https://github.com/Azure/azure-rest-api-specs) repo - e.g. `compute` or `automation`. You should now be able to step through the `src/generator` and `src/autorest.bicep` extension code with the VSCode debugger.

## Contributing

This project welcomes contributions and suggestions.  Most contributions require you to agree to a
Contributor License Agreement (CLA) declaring that you have the right to, and actually do, grant us
the rights to use your contribution. For details, visit https://cla.opensource.microsoft.com.

When you submit a pull request, a CLA bot will automatically determine whether you need to provide
a CLA and decorate the PR appropriately (e.g., status check, comment). Simply follow the instructions
provided by the bot. You will only need to do this once across all repos using our CLA.

This project has adopted the [Microsoft Open Source Code of Conduct](https://opensource.microsoft.com/codeofconduct/).
For more information see the [Code of Conduct FAQ](https://opensource.microsoft.com/codeofconduct/faq/) or
contact [opencode@microsoft.com](mailto:opencode@microsoft.com) with any additional questions or comments.
