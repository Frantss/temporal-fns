---
title: 'isWithinInterval'
---

[API index](./index.md) · [Input types and conventions](./conventions.md#interval-queries) · [Installation](/docs#install)

`isWithinInterval(value, interval) → boolean`

Check membership in a closed interval, including both endpoints. Equal endpoints form a valid point interval.

```ts
import { isWithinInterval } from '@frantss/temporal-fns';

const interval = {
  start: Temporal.PlainTime.from('10:00'),
  end: Temporal.PlainTime.from('12:00'),
};
isWithinInterval(Temporal.PlainTime.from('10:00'), interval); // => true
isWithinInterval(Temporal.PlainTime.from('12:00'), interval); // => true
isWithinInterval(Temporal.PlainTime.from('12:00:00.000000001'), interval); // => false
const month = Temporal.PlainYearMonth.from('2026-10');
isWithinInterval(month, { start: month, end: month }); // => true
```

Related: [clamp](./clamp.md), [areIntervalsOverlapping](./areIntervalsOverlapping.md), [eachDayOfInterval](./eachDayOfInterval.md).

## Behaviors

```behaviors
INT-001
INT-006
INT-008
INT-009
INT-007
```
