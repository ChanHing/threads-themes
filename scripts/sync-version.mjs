// Copies package.json "version" into the extension manifest.
// Runs automatically from the npm "version" lifecycle (npm version patch|minor|major).
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { EXT_DIR, readPackage } from './lib.mjs';

const { version } = readPackage();
const manifestPath = join(EXT_DIR, 'manifest.json');
const src = readFileSync(manifestPath, 'utf8');
// Chrome only accepts 1-4 dot-separated integers (no "-beta" suffixes).
if (!/^\d+(\.\d+){0,3}$/.test(version)) {
  console.error(`"${version}" is not a valid Chrome extension version`);
  process.exit(1);
}
const next = src.replace(/("version"\s*:\s*")[^"]*(")/, `$1${version}$2`);
if (next !== src) writeFileSync(manifestPath, next);
console.log(`manifest.json version -> ${version}`);
