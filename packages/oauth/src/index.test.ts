import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { describe, it } from 'node:test';

describe('index', () => {
  it('lets es modules import every export by name', () => {
    const script = [
      "import { createRequire } from 'node:module';",
      "const names = Object.keys(createRequire(import.meta.url)('./dist/index.js'));",
      "const esm = await import('./dist/index.js');",
      'console.log(JSON.stringify(names.filter((name) => !(name in esm))));',
    ].join('\n');
    const missing = execFileSync(process.execPath, ['--input-type=module', '--eval', script], {
      cwd: new URL('..', import.meta.url),
      encoding: 'utf8',
    });
    assert.deepStrictEqual(JSON.parse(missing), []);
  });
});
