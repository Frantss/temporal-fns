---
title: 'isSameMonth'
---

[API index](./index.md) · [Input types and conventions](./conventions.md#calendar-period-comparisons) · [Installation](/docs#install)

`isSameMonth(value, base, options?) → boolean`

Check whether the year and month match. `PlainYearMonth` input remains month-only; hidden reference days do not affect equality.

```ts
import { isSameMonth } from '@frantss/temporal-fns';

isSameMonth(Temporal.PlainDate.from('2026-10-01'), Temporal.PlainDate.from('2026-10-31')); // => true
isSameMonth(Temporal.PlainYearMonth.from('2026-10'), Temporal.PlainYearMonth.from('2026-11')); // => false
isSameMonth(Temporal.PlainYearMonth.from('2025-10'), Temporal.PlainYearMonth.from('2026-10')); // => false
```

Related: [isSameQuarter](./isSameQuarter.md), [startOfMonth](./startOfMonth.md), [eachMonthOfInterval](./eachMonthOfInterval.md).

## Behaviors

```behaviors
CMP-001
CMP-002
CMP-006
```
