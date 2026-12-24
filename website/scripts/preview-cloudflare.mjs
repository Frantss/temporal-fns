import { fileURLToPath } from 'node:url';
import { readBuildOutput } from '@cloudflare/build-output-utils';
import { Miniflare } from 'miniflare';

const root = fileURLToPath(new URL('..', import.meta.url));
const { workers } = await readBuildOutput(root);
const { config, assetsDir } = workers.default;
const runtime = new Miniflare({
  host: '127.0.0.1',
  port: Number(process.env.PORT ?? 8787),
  cf: false,
  workers: [
    {
      config: {
        name: config.name,
        compatibilityDate: config.compatibilityDate,
        manifest: {
          mainModule: 'preview-assets.mjs',
          modules: {
            'preview-assets.mjs': {
              type: 'esm',
              contents:
                'export default { fetch(request, env) { return env.ASSETS.fetch(request); } };',
            },
          },
        },
        env: { ASSETS: { type: 'assets' } },
        assets: {
          ...config.assets,
          directory: assetsDir,
          hasUserWorker: true,
          runWorkerFirst: true,
        },
      },
    },
  ],
});

for (const signal of ['SIGINT', 'SIGTERM']) {
  process.once(signal, async () => {
    await runtime.dispose();
    process.exit(0);
  });
}

console.log(`Preview: ${await runtime.ready}`);
