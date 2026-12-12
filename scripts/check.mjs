import fs from 'node:fs/promises';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const errors = [];

async function walk(dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...(await walk(full)));
    else files.push(full);
  }
  return files;
}

async function assertExists(target, source) {
  try {
    await fs.access(target);
  } catch {
    errors.push(`Missing reference ${path.relative(root, target)} (from ${path.relative(root, source)})`);
  }
}

const indexPath = path.join(root, 'index.html');
const indexHtml = await fs.readFile(indexPath, 'utf8');
for (const match of indexHtml.matchAll(/(?:href|src)="([^"]+)"/g)) {
  const ref = match[1];
  if (/^(https?:|data:|#)/.test(ref)) continue;
  await assertExists(path.resolve(root, ref), indexPath);
}

const srcFiles = await walk(path.join(root, 'src'));
const cssFiles = srcFiles.filter(f => f.endsWith('.css'));
const jsFiles = srcFiles.filter(f => f.endsWith('.js'));

for (const file of cssFiles) {
  const text = await fs.readFile(file, 'utf8');
  for (const match of text.matchAll(/url\((['"]?)([^)'"]+)\1\)/g)) {
    const ref = match[2];
    if (/^(https?:|data:|#)/.test(ref)) continue;
    await assertExists(path.resolve(path.dirname(file), ref), file);
  }
}

for (const file of jsFiles) {
  const text = await fs.readFile(file, 'utf8');
  for (const match of text.matchAll(/(?:src|href)="(assets\/[^"$]+)"/g)) {
    await assertExists(path.resolve(root, match[1]), file);
  }
  try {
    execFileSync(process.execPath, ['--check', file], { stdio: 'pipe' });
  } catch (err) {
    errors.push(`Syntax error in ${path.relative(root, file)}: ${err.stderr?.toString().trim()}`);
  }
}

if (errors.length) {
  for (const error of errors) console.error('ERROR:', error);
  process.exit(1);
}

console.log(`Checked index.html, ${cssFiles.length} stylesheets, and ${jsFiles.length} scripts — all references and syntax valid.`);
