// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.
import yargs from 'yargs';
import { hideBin } from 'yargs/helpers';
import { formatComment, formatConsole, formatJson } from '../diff/format';
import { compareSnapshots } from '../diff/snapshot';

const args = yargs(hideBin(process.argv)).strict()
  .option('base', { type: 'string', default: 'origin/main', desc: 'Git revision to compare with the working tree' })
  .option('head', { type: 'string', desc: 'Compare a Git revision instead of the working tree' })
  .option('markdown', { type: 'boolean', desc: 'Print a PR comment only when differences exist' })
  .conflicts('markdown', 'json')
  .option('json', { type: 'boolean', desc: 'Print machine-readable results' })
  .parseSync();

const report = compareSnapshots(args.base, args.head);
if (args.markdown) {
  process.stdout.write(formatComment(report.compared, report.changes));
} else {
  console.log(args.json ? formatJson(report) : formatConsole(report));
}
if (report.changes.some(change => change.severity === 'breaking')) {
  process.exitCode = 2;
}
