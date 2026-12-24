---
title: 'isSameQuarter'
---

[API index](./index.md) · [Input types and conventions](./conventions.md#calendar-period-comparisons) · [Installation](/docs#install)

`isSameQuarter(value, base, options?) → boolean`

Check whether values fall in the same three-month ISO quarter of the same year. Accepts `PlainYearMonth`, but not `PlainMonthDay` because equality needs a year.

```ts
import { isSameQuarter } from '@frantss/temporal-fns';

isSameQuarter(Temporal.PlainYearMonth.from('2026-10'), Temporal.PlainYearMonth.from('2026-12')); // => true
isSameQuarter(Temporal.PlainDate.from('2026-09-30'), Temporal.PlainDate.from('2026-10-01')); // => false
isSameQuarter(Temporal.PlainDate.from('2025-10-23'), Temporal.PlainDate.from('2026-10-23')); // => false
```

Related: [getQuarter](./getQuarter.md), [startOfQuarter](./startOfQuarter.md), [isSameMonth](./isSameMonth.md).

## Behaviors

```behaviors
CMP-001
CMP-002
CMP-006
```
