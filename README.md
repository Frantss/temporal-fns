# temporal-fns

Add business days, parse dates and format [Temporal](https://tc39.es/proposal-temporal/docs/) values in TypeScript.

> **Experimental.** The API and behavior may change.

```sh
npm install @frantss/temporal-fns
```

The library uses the global `Temporal` object. If your runtime lacks it, run `npm install temporal-polyfill` and import `temporal-polyfill/global` once in your application's entry point.

For TypeScript projects using native Temporal, include `ESNext` in `compilerOptions.lib` for the Temporal types.

For a Friday and Saturday weekend, the next business day after Thursday is Sunday:

```ts
import { addBusinessDays, format } from '@frantss/temporal-fns';

const thursday = Temporal.PlainDate.from('2026-10-22');
const next = addBusinessDays(thursday, 1, { weekendDays: [5, 6] });

console.log(format(next, 'yyyy-MM-dd'));
```

This prints `2026-10-25`. Calendar operations support ISO 8601 only. For an `Instant`, pass an explicit `timeZone`.

## Documentation

See the [API reference](https://temporal-fns.frantss.uy/docs/api/) for examples and parsing rules. Import calendar widget adapters from `@frantss/temporal-fns/calendar`.

[Development and documentation hosting](https://source.tanstack.com/@frantss/temporal-fns/blob/main/CONTRIBUTING.md)
