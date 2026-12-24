---
title: 'isSameWeek'
---

[API index](./index.md) · [Input types and conventions](./conventions.md#calendar-period-comparisons) · [Installation](/docs#install)

`isSameWeek(value, base, options?) → boolean`

Check whether two values belong to the same containing week, even across a year boundary. `weekStartsOn` defaults to Sunday (`0`). Week numbering options do not apply.

```ts
import { isSameWeek } from '@frantss/temporal-fns';

const a = Temporal.PlainDate.from('2026-10-24');
const b = Temporal.PlainDate.from('2026-10-25');
isSameWeek(a, b); // => false
isSameWeek(a, b, { weekStartsOn: 1 }); // => true
isSameWeek(Temporal.PlainDate.from('2025-12-31'), Temporal.PlainDate.from('2026-01-01')); // => true
```

Related: [isSameISOWeek](./isSameISOWeek.md), [startOfWeek](./startOfWeek.md), [getWeek](./getWeek.md).

## Behaviors

```behaviors
CMP-001
CMP-003
CMP-005
CMP-010
```
