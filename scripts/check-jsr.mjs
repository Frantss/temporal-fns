import assert from 'node:assert/strict';
import jsr from '../jsr.json' with { type: 'json' };
import npm from '../package.json' with { type: 'json' };

assert.equal(jsr.name, npm.name);
assert.equal(jsr.version, npm.version, 'Update jsr.json to match the version in package.json.');
assert.equal(jsr.license, npm.license);
assert.equal(
  jsr.imports['temporal-spec'],
  `npm:temporal-spec@${npm.dependencies['temporal-spec']}`,
);
assert.deepEqual(Object.keys(jsr.exports).sort(), Object.keys(npm.exports).sort());
assert.equal(jsr.exports['.'], './src/index.ts');
assert.equal(jsr.exports['./calendar'], './src/calendar.ts');
