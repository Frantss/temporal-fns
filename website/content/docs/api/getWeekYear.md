---
title: 'getWeekYear'
---

[API index](./index.md) · [Input types and conventions](./conventions.md#weekday-navigation-and-calendar-queries) · [Installation](/docs#install)

`getWeekYear(value, options?) → number`

Return the year that owns the selected week. This may differ from `value.year` near New Year. Use the same `weekStartsOn` and `firstWeekContainsDate` options as [getWeek](./getWeek.md).

```ts
import { getWeekYear } from '@frantss/temporal-fns';

getWeekYear(Temporal.PlainDate.from('2025-12-31')); // => 2026
getWeekYear(Temporal.PlainDate.from('2021-01-01'), {
  weekStartsOn: 1,
  firstWeekContainsDate: 4,
}); // => 2020
getWeekYear(Temporal.PlainDate.from('2026-01-01'), {
  firstWeekContainsDate: 7,
}); // => 2025
```

Related: [getWeek](./getWeek.md), [isSameISOWeek](./isSameISOWeek.md), [startOfYear](./startOfYear.md).

## Behaviors

```behaviors
CAL-006
CAL-007
CAL-010
CAL-011
```
