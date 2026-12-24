---
title: 'startOfMonth'
---

[API index](./index.md) · [Input types and conventions](./conventions.md#period-boundaries) · [Installation](/docs#install)

`startOfMonth(value) → same kind`

Find the first date of the containing month. `PlainYearMonth` is not accepted because it already represents a whole month.

```ts
import { startOfMonth } from '@frantss/temporal-fns';

startOfMonth(Temporal.PlainDate.from('2024-02-29')).toString(); // => '2024-02-01'
startOfMonth(Temporal.PlainDateTime.from('2026-10-23T14:30')).toString(); // => '2026-10-01T00:00:00'
startOfMonth(Temporal.PlainDate.from('-271821-04-19')); // throws RangeError
```

Related: [endOfMonth](./endOfMonth.md), [eachMonthOfInterval](./eachMonthOfInterval.md), [isSameMonth](./isSameMonth.md).

## Behaviors

```behaviors
BND-001
BND-002
BND-013
```
