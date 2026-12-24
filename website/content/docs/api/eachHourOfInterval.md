---
title: 'eachHourOfInterval'
---

[API index](./index.md) · [Input types and conventions](./conventions.md#interval-sequences) · [Installation](/docs#install)

`eachHourOfInterval(interval, options?) → same-kind array`

Enumerate hour starts for `PlainTime`, `PlainDateTime`, or `ZonedDateTime` endpoints. Supports `step`. The first result floors the start to an hour. Zoned steps use elapsed hours, skipping a spring gap and retaining both occurrences of a repeated hour. PlainTime sequences stop before midnight wrapping; use dated values for overnight intervals.

```ts
import { eachHourOfInterval } from '@frantss/temporal-fns';

eachHourOfInterval(
  {
    start: Temporal.PlainTime.from('21:25'),
    end: Temporal.PlainTime.from('23:59'),
  },
  { step: 2 },
).map((value) => value.toString()); // => ['21:00:00', '23:00:00']
eachHourOfInterval(
  {
    start: Temporal.PlainTime.from('00:00'),
    end: Temporal.PlainTime.from('23:59'),
  },
  { step: 24 },
).map((value) => value.toString()); // => ['00:00:00']
eachHourOfInterval({
  start: Temporal.ZonedDateTime.from('2026-03-08T00:30[America/New_York]'),
  end: Temporal.ZonedDateTime.from('2026-03-08T04:10[America/New_York]'),
}).map((value) => value.hour); // => [0, 1, 3, 4]
```

Related: [eachMinuteOfInterval](./eachMinuteOfInterval.md), [eachDayOfInterval](./eachDayOfInterval.md), [isWithinInterval](./isWithinInterval.md).

## Behaviors

```behaviors
SEQ-007
SEQ-008
SEQ-009
SEQ-010
SEQ-011
```
