import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
assert.doesNotThrow(() =>
  execFileSync(process.execPath, ['scripts/validate-research.mjs'], {
    cwd: root,
    stdio: 'pipe',
  }),
);
