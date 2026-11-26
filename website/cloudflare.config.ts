import { defineConfig } from 'cf/config';

export default defineConfig(({ mode }) => ({
  accountId: '3840e9fab371f44281c4d0cd5d247f26',
  worker: {
    name: 'temporal-fns-docs',
    compatibilityDate: '2026-11-06',
    domains: mode === 'production' ? ['temporal-fns.frantss.uy'] : [],
    workersDev: mode !== 'production',
    assets: {
      htmlHandling: 'auto-trailing-slash',
      notFoundHandling: '404-page',
    },
    observability: { enabled: true, traces: { enabled: true } },
  },
}));
