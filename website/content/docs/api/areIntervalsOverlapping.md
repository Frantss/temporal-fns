---
title: 'areIntervalsOverlapping'
---

[API index](./index.md) · [Input types and conventions](./conventions.md#interval-queries) · [Installation](/docs#install)

`areIntervalsOverlapping(first, second, options?) → boolean`

Check whether intervals overlap. `inclusive` defaults to `false`, so touching endpoints alone do not count. Set `inclusive: true` to count them.

A point interval strictly inside another interval overlaps by default. A point at an endpoint, or two equal point intervals, requires `inclusive: true`. The result is symmetric.

```ts
import { areIntervalsOverlapping } from '@frantss/temporal-fns';

const first = {
  start: Temporal.PlainTime.from('10:00'),
  end: Temporal.PlainTime.from('12:00'),
};
const touching = {
  start: Temporal.PlainTime.from('12:00'),
  end: Temporal.PlainTime.from('13:00'),
};
areIntervalsOverlapping(first, touching); // => false
areIntervalsOverlapping(first, touching, { inclusive: true }); // => true
const point = Temporal.PlainTime.from('11:00');
areIntervalsOverlapping(first, { start: point, end: point }); // => true
areIntervalsOverlapping({ start: point, end: point }, { start: point, end: point }); // => false
```

Related: [isWithinInterval](./isWithinInterval.md), [clamp](./clamp.md), [isSameDay](./isSameDay.md).

## Behaviors

```behaviors
INT-003
INT-004
INT-005
INT-007
INT-011
```
