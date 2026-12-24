---
title: 'eachDayOfInterval'
---

[API index](./index.md) · [Input types and conventions](./conventions.md#interval-sequences) · [Installation](/docs#install)

`eachDayOfInterval(interval, options?) → same-kind array`

Enumerate day starts for `PlainDate`, `PlainDateTime`, or `ZonedDateTime` endpoints. Supports `step`. Zoned days follow local calendar dates, honor skipped midnight, and omit dates that never occurred.

```ts
import { eachDayOfInterval } from '@frantss/temporal-fns';

const interval = {
  start: Temporal.PlainDate.from('2026-10-23'),
  end: Temporal.PlainDate.from('2026-10-27'),
};
eachDayOfInterval(interval, { step: 2 }).map((value) => value.toString()); // => ['2026-10-23', '2026-10-25', '2026-10-27']
eachDayOfInterval(interval, { step: 3 }).map((value) => value.toString()); // => ['2026-10-23', '2026-10-26']
eachDayOfInterval({
  start: Temporal.PlainDateTime.from('2026-10-23T16:30'),
  end: Temporal.PlainDateTime.from('2026-10-24T01:00'),
}).map((value) => value.toString()); // => ['2026-10-23T00:00:00', '2026-10-24T00:00:00']
```

Related: [eachWeekendOfInterval](./eachWeekendOfInterval.md), [eachWeekOfInterval](./eachWeekOfInterval.md), [endOfDay](./endOfDay.md).

## Behaviors

```behaviors
SEQ-001
SEQ-002
SEQ-013
SEQ-014
SEQ-019
SEQ-023
```
