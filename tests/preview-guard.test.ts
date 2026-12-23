import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { test } from 'node:test';

const justRun = (env: Record<string, string | undefined>) =>
  spawnSync(process.execPath, ['scripts/prepare-preview.mjs'], {
    encoding: 'utf8', env: { NODE_ENV: "test", PATH: process.env.PATH, ...env },
  });

test('production build preparation never touches a database', () => {
  const result = justRun({
    VERCEL_ENV: 'production',
    VERCEL_GIT_COMMIT_REF: 'main',
    POSTGRES_URL_NON_POOLING: 'postgres://invalid/prod',
  });
  assert.equal(result.status, 0);
});

test('the intended preview refuses missing isolated credentials', () => {
  const result = justRun({ VERCEL_ENV: 'preview', VERCEL_GIT_COMMIT_REF: 'codex/london-sports-discovery' });
  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /Isolated preview database and expected PR branch are required/);
});

test('unrelated preview branches do not push schema changes or seed test data', () => {
  const result = justRun({
    VERCEL_ENV: 'preview',
    VERCEL_GIT_COMMIT_REF: 'another-branch',
    LSC_PREVIEW_DATABASE_URL: 'postgres://invalid/direct',
    LSC_PREVIEW_DATABASE_URL_POOLED: 'postgres://invalid/pooled',
  });
  assert.equal(result.status, 0);
});
