---
title: 'getWeeksInMonth'
---

[API index](./index.md) · [Input types and conventions](./conventions.md#weekday-navigation-and-calendar-queries) · [Installation](/docs#install)

`getWeeksInMonth(value, options?) → number`

Count the week rows that intersect the represented month. Accepts calendar values and `PlainYearMonth` with optional `weekStartsOn`. This is a grid row count, not a count of full weeks; it also works for partial months at Temporal's range limits.

```ts
import { getWeeksInMonth } from '@frantss/temporal-fns';

getWeeksInMonth(Temporal.PlainYearMonth.from('2026-02')); // => 4
getWeeksInMonth(Temporal.PlainYearMonth.from('2026-05')); // => 6
getWeeksInMonth(Temporal.PlainYearMonth.from('2026-05'), { weekStartsOn: 1 }); // => 5
getWeeksInMonth(Temporal.PlainYearMonth.from('-271821-04')); // => 5
```

Related: [getWeekOfMonth](./getWeekOfMonth.md), [eachWeekOfInterval](./eachWeekOfInterval.md), [startOfMonth](./startOfMonth.md).

## Behaviors

```behaviors
CAL-009
CAL-013
CAL-014
```
