# temporal-fns

Parse, format and calculate dates with TypeScript and the [Temporal API](https://tc39.es/proposal-temporal/docs/).

The ESM package exports individual functions. Import the ones you use from `@frantss/temporal-fns`.

> **Experimental.** The API and behavior may change.

```sh
npm install @frantss/temporal-fns
```

The library uses the global `Temporal` object. If your runtime lacks it, run `npm install temporal-polyfill` and add `import 'temporal-polyfill/global';` at the top of your entry point. For native Temporal types, include `ESNext` in your TypeScript `lib` setting.

## Calculate a due date

Save this as `due.ts`. The office closes on Fridays and Saturdays. A request received on Thursday is due the following Sunday.

```ts
import { addBusinessDays, format, tryParse } from '@frantss/temporal-fns';

const reference = Temporal.PlainDate.from('2026-01-01');

function printDueDate(input: string) {
  const [error, received] = tryParse(input, 'yyyy-MM-dd', reference);
  if (error !== null) {
    console.log('Invalid date:', input);
    return;
  }

  const due = addBusinessDays(received, 1, { weekendDays: [5, 6] });
  console.log(format(due, 'yyyy-MM-dd'));
}

printDueDate('2026-10-22');
printDueDate('2026-02-29');
```

Run `bun due.ts`. The first call prints `2026-10-25`. The second prints `Invalid date: 2026-02-29` because 2026 is not a leap year. Remove the `weekendDays` option to use the default Saturday and Sunday weekend.

## Working with Temporal

- Calendar operations support ISO 8601. When you pass an `Instant`, supply a `timeZone` so the function can determine the local date.
- `tryParse` and `tryParseDuration` return `[null, result]` or `[error, null]`. Invalid patterns, options and incompatible inputs still throw.
- Relative descriptions and duration labels support `en-US` only. Format tokens use the host's `Intl` locale data.

## Documentation

The [API reference](https://temporal-fns.frantss.uy/docs/api/) includes examples and behavior specifications. Open a function's specification to see the inputs and expected output for each case.

For widgets that work with JavaScript `Date` values, import `fromCalendarDate` and `toCalendarDate` from `@frantss/temporal-fns/calendar`.

[Development and documentation hosting](https://source.tanstack.com/@frantss/temporal-fns/blob/main/CONTRIBUTING.md)
