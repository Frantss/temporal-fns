---
title: 'endOfYear'
---

[API index](./index.md) · [Input types and conventions](./conventions.md#period-boundaries) · [Installation](/docs#install)

`endOfYear(value) → same kind`

Find December 31, or its final nanosecond, in the containing year. For `PlainYearMonth`, return December.

```ts
import { endOfYear } from '@frantss/temporal-fns';

endOfYear(Temporal.PlainDate.from('2024-02-29')).toString(); // => '2024-12-31'
endOfYear(Temporal.PlainYearMonth.from('2026-01')).toString(); // => '2026-12'
endOfYear(Temporal.PlainDateTime.from('2026-10-23T14:30')).toString(); // => '2026-12-31T23:59:59.999999999'
```

Related: [startOfYear](./startOfYear.md), [isSameYear](./isSameYear.md), [endOfQuarter](./endOfQuarter.md).

## Behaviors

```behaviors
BND-001
BND-002
BND-005
BND-013
```
