import assert from 'node:assert/strict';
import { gzipSync } from 'node:zlib';
import { build } from 'esbuild';

for (const [specifier, budgets] of Object.entries({
  '@frantss/temporal-fns': { '*': 8869, format: 1956, getQuarter: 643, parse: 2512 },
  '@frantss/temporal-fns/calendar': { '*': 950, fromCalendarDate: 655 },
})) {
  for (const [name, budget] of Object.entries({ unused: 0, ...budgets })) {
    const contents =
      name === 'unused'
        ? `import '${specifier}'`
        : `export ${name === '*' ? '*' : `{ ${name} }`} from '${specifier}'`;
    const { outputFiles } = await build({
      stdin: { contents, resolveDir: process.cwd() },
      bundle: true,
      minify: true,
      write: false,
      format: 'esm',
      target: 'es2022',

      legalComments: 'none',
      logLevel: 'silent',
    });
    const output = outputFiles[0].contents;
    if (name === 'unused') {
      assert.equal(output.length, 0, `Unused ${specifier} retained code`);
      continue;
    }
    assert.ok(output.length, `Missing ${specifier} ${name}`);
    const size = gzipSync(output, { level: 9 }).length;
    assert.ok(size <= budget, `${specifier} ${name}: ${size} gzip bytes exceeds ${budget}`);
  }
}
