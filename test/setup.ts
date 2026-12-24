import { beforeEach, afterEach, vi } from 'vite-plus/test';

if (process.env.TEMPORAL_TEST_NATIVE !== '1') {
  const { installImplementation } = await import('temporal-polyfill/shim');
  installImplementation();
} else if (!('Temporal' in globalThis)) {
  throw new Error('Native Temporal is required. Use the Node version in .node-version.');
}
beforeEach(() => {
  vi.stubEnv('TZ', 'UTC');
});
afterEach(() => {
  vi.unstubAllEnvs();
});
