import { readFile, writeFile } from 'node:fs/promises';

const [file, imageTag] = process.argv.slice(2);
if (!file || !imageTag) {
  console.error('Usage: node scripts/update-values.mjs <values.yaml> <image-tag>');
  process.exit(2);
}
const original = await readFile(file, 'utf8');
const next = original.replace(/(^image:\s*\n(?:^[ \t].*\n)*?^[ \t]+tag:\s*).+$/m, `$1${JSON.stringify(imageTag)}`);
if (next === original) throw new Error(`Could not locate image.tag in ${file}`);
await writeFile(file, next);
console.log(`Updated ${file} to image tag ${imageTag}`);
