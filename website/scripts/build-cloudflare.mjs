import { fileURLToPath } from 'node:url';
import {
  cleanBuildOutputDir,
  writeAssets,
  writeRootConfig,
  writeWorkerConfig,
} from '@cloudflare/build-output-utils';
import configuration from '../cloudflare.config.ts';

const root = fileURLToPath(new URL('..', import.meta.url));
const mode = process.argv[2] ?? 'preview';
const context = { mode, isPreview: false };
const { worker, ...settings } = configuration(context);

await cleanBuildOutputDir(root);
await writeAssets({ root, sourceDirectory: fileURLToPath(new URL('../out', import.meta.url)) });
await writeWorkerConfig({ root, config: worker });
await writeRootConfig(root, settings, context);
