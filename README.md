# temporal-fns

Date-fns-style utilities for the Temporal API.

Read the [documentation](https://temporal-fns.frantss.uy).

> **Experimental.** The API and behavior may change.

ESM with TypeScript declarations and tree-shakable named imports.

The full API, including `/calendar`, bundles to approximately **23.5 kB minified (8.6 kB gzipped)** with Rolldown 1.2.15, excluding any Temporal polyfill.

## Install

```sh
npm install @frantss/temporal-fns
```

Requires a global `Temporal`. If your runtime does not provide it, install the polyfill:

```sh
npm install temporal-polyfill
```

Load it once in your application entry point, before using the library:

```ts
import 'temporal-polyfill/global';
```

## Usage

```ts
import { addBusinessDays, format, tryParse } from '@frantss/temporal-fns';

const reference = Temporal.PlainDate.from('2026-10-22');
const nextWorkingDate = addBusinessDays(reference, 1, { weekendDays: [5, 6] });

format(nextWorkingDate, 'yyyy-MM-dd'); // 2026-10-25

const [error, parsed] = tryParse('2024-02-29', 'yyyy-MM-dd', reference);
if (error === null) {
  console.log(parsed.toString()); // 2024-02-29
}
```

- Calendar operations support ISO 8601 only.
- Calendar operations on `Instant` require an explicit `timeZone`.
- Relative descriptions and duration labels support `en-US` only. Token text uses the host's `Intl` locale data.
- `tryParse` and `tryParseDuration` return `[null, result]` or `[error, null]`. Invalid patterns, options, and incompatible inputs still throw.

Browse the [API reference](https://temporal-fns.frantss.uy/docs/api/) for descriptions, examples, related APIs, and behavior specifications. Calendar-widget adapters use the `@frantss/temporal-fns/calendar` entry point.

## Development

Use the Node version in [`.node-version`](.node-version).

```sh
pnpm install --frozen-lockfile
pnpm run build
pnpm run check
```

Run the executable [Gherkin specifications](test/features/) with `pnpm run test`. Tests use the Temporal polyfill by default; use `pnpm run test:native` on a runtime with native Temporal.

Run the Fumadocs site with `pnpm run docs:dev`. Build static files with `pnpm run docs:build`. The site uses the reusable [@frantss/fumadocs-theme package](https://github.com/Frantss/fumadocs-theme).

API pages use fenced `behaviors` blocks containing case IDs, one per line. The docs build expands these IDs into sections with steps and example tables from `test/features/*.feature`. Edit those feature files to change a behavior; unknown IDs fail the docs build.

### Documentation hosting

The Next.js site remains a static export with directory-index URLs. Cloudflare Workers Static Assets serves `website/out/`, including the exported `/api/search` index and the generated `404.html`. There is no Next.js server or origin proxy. The build copies the export into portable Build Output at `website/.cloudflare/output/v0/`.

Hosting commands require Node.js 24.22.0 or later in the 24.x series, or another version supported by the pinned `cf` CLI. The library's `.node-version` predates this CLI requirement.

From the repository root, build and preview the exported site in the Workers runtime:

```sh
pnpm install --frozen-lockfile
pnpm run docs:build
pnpm run docs:preview
```

The preview listens on `http://127.0.0.1:8787` (`PORT` overrides the port). Check `/`, `/docs/`, a nested API page such as `/docs/api/format/`, search, navigation, and a missing path before deployment. Unknown paths must return HTTP 404 rather than the home page.

The pinned Miniflare runtime requires a code-bearing local Worker. The preview uses a local-only handler that forwards each request to its native Static Assets binding, using the packaged assets and routing settings. This handler is not written into Build Output or deployed; production remains assets-only.

After signing in with `npx cf auth login`, deploy the inspected build to `temporal-fns-docs` on `workers.dev`:

```sh
pnpm run docs:deploy
```

Only the production build declares the existing custom domain, `temporal-fns.frantss.uy`:

```sh
pnpm run docs:build:production
pnpm run docs:preview
pnpm run docs:deploy:production
```

The deployment commands use `cf deploy --prebuilt` and require matching build modes. Do not run bare `cf build` or `cf deploy`: Next.js already builds the complete static site, and the output writer packages it without a Vite plugin, framework adapter, or generated Wrangler configuration. Configuration lives in [`website/cloudflare.config.ts`](website/cloudflare.config.ts). Domain cutover and rollback resources are managed separately from this source configuration.
