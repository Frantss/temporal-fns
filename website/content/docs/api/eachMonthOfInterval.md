---
title: 'eachMonthOfInterval'
---

[API index](./index.md) · [Input types and conventions](./conventions.md#interval-sequences) · [Installation](/docs#install)

`eachMonthOfInterval(interval, options?) → same-kind array`

Enumerate containing month starts for calendar values, or whole months for `PlainYearMonth` endpoints. Supports `step`. Month-only results do not acquire a day or zone, including at Temporal's lower bound. Zoned steps follow local calendar months.

```ts
import { eachMonthOfInterval } from '@frantss/temporal-fns';

const interval = {
  start: Temporal.PlainYearMonth.from('2026-11'),
  end: Temporal.PlainYearMonth.from('2027-02'),
};
eachMonthOfInterval(interval).map((value) => value.toString()); // => ['2026-11', '2026-12', '2027-01', '2027-02']
eachMonthOfInterval(interval, { step: 2 }).map((value) => value.toString()); // => ['2026-11', '2027-01']
eachMonthOfInterval({
  start: Temporal.PlainYearMonth.from('-271821-04'),
  end: Temporal.PlainYearMonth.from('-271821-05'),
}).map((value) => value.toString()); // => ['-271821-04', '-271821-05']
```

Related: [startOfMonth](./startOfMonth.md), [eachWeekOfInterval](./eachWeekOfInterval.md), [isSameMonth](./isSameMonth.md).

## Behaviors

```behaviors
SEQ-004
SEQ-005
SEQ-022
SEQ-027
SEQ-028
```
