import { readFile, stat } from 'node:fs/promises';
import path from 'node:path';

const root = process.cwd();
const html = await readFile(path.join(root, 'index.html'), 'utf8');
const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map(m => m[1]);
const duplicateIds = ids.filter((id, i) => ids.indexOf(id) !== i);
if (duplicateIds.length) throw new Error(`Duplicate HTML ids: ${[...new Set(duplicateIds)].join(', ')}`);

const refs = [...html.matchAll(/(?:href|src)="(\/[^"]+)"/g)]
  .map(m => m[1].split(/[?#]/)[0])
  .filter(v => !v.startsWith('/api/') && v !== '/');
for (const ref of refs) {
  const target = path.join(root, ref.slice(1));
  try { await stat(target); } catch { throw new Error(`Missing local reference: ${ref}`); }
}

const worker = await readFile(path.join(root, '_worker.js'), 'utf8');
for (const required of ['/api/health', '/api/github/runs', '/api/argocd/apps', '/api/actions/dispatch']) {
  if (!worker.includes(required)) throw new Error(`Missing Worker route: ${required}`);
}
console.log(`Lint passed: ${ids.length} unique ids and ${refs.length} local references checked.`);
