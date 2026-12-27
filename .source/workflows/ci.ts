// @ts-expect-error Source supplies this virtual module when it plans the workflow.
import { defineWorkflow, pullRequest, push, setup } from '@tanstack-source/ci';

const library = [
  '.source/workflows/**',
  '.node-version',
  '.gitignore',
  'package.json',
  'pnpm-lock.yaml',
  'pnpm-workspace.yaml',
  'tsconfig.json',
  'src/**',
];
const checks = {
  package: 'website',
  inputs: [
    ...library,
    'lefthook.yml',
    'scripts/install-hooks.mjs',
    'scripts/test-bundles.mjs',
    'scripts/check-jsr.mjs',
    'jsr.json',
    'tsconfig.test.json',
    'vite.config.ts',
    'test/**',
    'README.md',
    'AGENTS.md',
    'CONTRIBUTING.md',
    'naus.json',
  ],
};

export default defineWorkflow('ci', {
  on: [pullRequest({ branches: ['main'] }), push({ branches: ['main'] })],
}).job('verify', {
  size: 'small',
  egress: [
    'nodejs.org',
    'registry.npmjs.org',
    'github.com',
    'release-assets.githubusercontent.com',
  ],
  steps: [
    setup.node(),
    setup.pnpm(),
    {
      name: 'Audit dependencies',
      run: `pnpm audit &
        advisories=$!
        result=0
        pnpm audit signatures || result=$?
        wait "$advisories" || result=$?
        exit "$result"`,
    },
    { name: 'Install', run: 'pnpm install --frozen-lockfile' },
    {
      name: 'Build and validate tarball',
      run: 'pnpm run test:packed',
      cache: {
        inputs: [
          ...library,
          'LICENSE',
          'README.md',
          'test/packed.sh',
          'scripts/test-bundles.mjs',
          'scripts/install-hooks.mjs',
        ],
        outputs: ['dist'],
      },
    },
    { name: 'Static checks', run: 'pnpm run check:built', cache: checks },
    { name: 'Polyfill', run: 'TEMPORAL_TEST_NATIVE=0 pnpm exec vp test run', cache: checks },
    { name: 'Native', run: 'TEMPORAL_TEST_NATIVE=1 pnpm exec vp test run', cache: checks },
    {
      name: 'Validate JSR package',
      run: 'pnpm run check:jsr',
      cache: { inputs: [...library, 'LICENSE', 'README.md', 'jsr.json', 'scripts/check-jsr.mjs'] },
    },
    {
      name: 'Build documentation',
      run: 'pnpm --dir website run build:site',
      cache: { package: 'website', inputs: [...library, 'test/features/**'] },
    },
  ],
});
