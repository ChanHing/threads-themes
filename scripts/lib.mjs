import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

export const ROOT = fileURLToPath(new URL('..', import.meta.url));
export const EXT_DIR = join(ROOT, 'threads-outlook-extension');
export const DIST_DIR = join(ROOT, 'dist');

export function readJson(path) {
  return JSON.parse(readFileSync(path, 'utf8'));
}

export function readPackage() {
  return readJson(join(ROOT, 'package.json'));
}

export function readManifest() {
  return readJson(join(EXT_DIR, 'manifest.json'));
}

/** "https://github.com/owner/repo.git" -> "owner/repo" */
export function repoSlug(pkg) {
  const url = typeof pkg.repository === 'string' ? pkg.repository : pkg.repository?.url || '';
  const m = url.match(/github\.com[/:]([^/]+\/[^/.]+)/);
  return m ? m[1] : '';
}

/** Recursively list files under dir as forward-slash paths relative to dir. */
export function listFiles(dir) {
  const out = [];
  const walk = (d) => {
    for (const name of readdirSync(d).sort()) {
      const full = join(d, name);
      if (statSync(full).isDirectory()) walk(full);
      else out.push(relative(dir, full).split(sep).join('/'));
    }
  };
  walk(dir);
  return out;
}
