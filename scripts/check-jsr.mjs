import assert from 'node:assert/strict';
import { writeFileSync } from 'node:fs';
import jsr from '../jsr.json' with { type: 'json' };
import npm from '../package.json' with { type: 'json' };

assert.equal(jsr.name, npm.name);
assert.equal(jsr.license, npm.license);
assert.equal(
  jsr.imports['temporal-spec'],
  `npm:temporal-spec@${npm.dependencies['temporal-spec']}`,
);
assert.deepEqual(Object.keys(jsr.exports).sort(), Object.keys(npm.exports).sort());
assert.equal(jsr.exports['.'], './src/index.ts');
assert.equal(jsr.exports['./calendar'], './src/calendar.ts');

if (process.argv.includes('--sync-version') && jsr.version !== npm.version) {
  writeFileSync(
    new URL('../jsr.json', import.meta.url),
    JSON.stringify({ ...jsr, version: npm.version }, null, 2) + '\n',
  );
} else {
  assert.equal(
    jsr.version,
    npm.version,
    'Run node scripts/check-jsr.mjs --sync-version to align jsr.json with package.json.',
  );
}
