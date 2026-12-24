---
title: 'eachWeekOfInterval'
---

[API index](./index.md) · [Input types and conventions](./conventions.md#interval-sequences) · [Installation](/docs#install)

`eachWeekOfInterval(interval, options?) → same-kind array`

Enumerate starts of containing weeks for `PlainDate`, `PlainDateTime`, or `ZonedDateTime` endpoints. Supports `step` and `weekStartsOn` (default Sunday, `0`). Zoned steps follow local calendar weeks across offset changes.

```ts
import { eachWeekOfInterval } from '@frantss/temporal-fns';

const interval = {
  start: Temporal.PlainDate.from('2026-10-23'),
  end: Temporal.PlainDate.from('2026-10-27'),
};
eachWeekOfInterval(interval).map((value) => value.toString()); // => ['2026-10-18', '2026-10-25']
eachWeekOfInterval(interval, { weekStartsOn: 1 }).map((value) => value.toString()); // => ['2026-10-19', '2026-10-26']
eachWeekOfInterval(interval, { weekStartsOn: 1, step: 2 }).map((value) => value.toString()); // => ['2026-10-19']
```

Related: [startOfWeek](./startOfWeek.md), [eachDayOfInterval](./eachDayOfInterval.md), [getWeeksInMonth](./getWeeksInMonth.md).

## Behaviors

```behaviors
SEQ-003
SEQ-018
SEQ-021
SEQ-022
SEQ-028
```
