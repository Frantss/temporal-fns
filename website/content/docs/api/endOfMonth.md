---
title: 'endOfMonth'
---

[API index](./index.md) · [Input types and conventions](./conventions.md#period-boundaries) · [Installation](/docs#install)

`endOfMonth(value) → same kind`

Find the last date or final nanosecond of the containing month, including leap-day rules. Does not accept `PlainYearMonth`.

```ts
import { endOfMonth } from '@frantss/temporal-fns';

endOfMonth(Temporal.PlainDate.from('2024-02-01')).toString(); // => '2024-02-29'
endOfMonth(Temporal.PlainDate.from('2025-02-01')).toString(); // => '2025-02-28'
endOfMonth(Temporal.PlainDateTime.from('2026-10-23T14:30')).toString(); // => '2026-10-31T23:59:59.999999999'
```

Related: [startOfMonth](./startOfMonth.md), [eachMonthOfInterval](./eachMonthOfInterval.md), [endOfQuarter](./endOfQuarter.md).

## Behaviors

```behaviors
BND-001
BND-002
BND-004
BND-010
```
