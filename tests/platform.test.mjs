import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const read = file => readFile(new URL(`../${file}`, import.meta.url), 'utf8');

test('CI/CD workflow contains all mandatory delivery gates', async () => {
  const yaml = await read('blueprints/.github/workflows/ci-cd.yml');
  for (const gate of ['quality:', 'security:', 'chart:', 'image:', 'promote:', 'verify:']) {
    assert.ok(yaml.includes(gate), `missing ${gate}`);
  }
});

test('Helm chart exposes resilient production resources', async () => {
  const values = await read('blueprints/helm/devops-platform/values.yaml');
  for (const key of ['replicaCount:', 'autoscaling:', 'podDisruptionBudget:', 'networkPolicy:', 'monitoring:']) {
    assert.ok(values.includes(key), `missing ${key}`);
  }
});

test('Argo CD application enables safe automated reconciliation', async () => {
  const yaml = await read('blueprints/argocd/application.yaml');
  assert.match(yaml, /prune:\s*true/);
  assert.match(yaml, /selfHeal:\s*true/);
  assert.match(yaml, /PruneLast=true/);
});
