import { cp, mkdir, rm, stat } from 'node:fs/promises';
import path from 'node:path';

const root = process.cwd();
const dist = path.join(root, 'dist');
const entries = [
  'index.html', '404.html', 'offline.html', 'manifest.webmanifest', 'sw.js', '_headers',
  'assets', 'blueprints', 'docs', 'integration', 'developer-source'
];

await rm(dist, { recursive: true, force: true });
await mkdir(dist, { recursive: true });
for (const entry of entries) {
  const src = path.join(root, entry);
  try {
    await stat(src);
    await cp(src, path.join(dist, entry), { recursive: true });
  } catch {
    // Deploy-only packages intentionally omit the large full-upstream source chunks.
  }
}
console.log(`Built static delivery artifact at ${dist}`);
