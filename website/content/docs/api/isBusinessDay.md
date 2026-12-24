---
title: 'isBusinessDay'
---

[API index](./index.md) · [Input types and conventions](./conventions.md#business-days) · [Installation](/docs#install)

`isBusinessDay(value, options?) → boolean`

Check whether the value's own local weekday is absent from `weekendDays`. It is the exact inverse of [isWeekend](./isWeekend.md) under the same valid configuration.

```ts
import { isBusinessDay } from '@frantss/temporal-fns';

isBusinessDay(Temporal.PlainDate.from('2026-10-23')); // => true
isBusinessDay(Temporal.PlainDate.from('2026-10-24')); // => false
isBusinessDay(Temporal.PlainDate.from('2026-10-25'), { weekendDays: [5, 6] }); // => true
isBusinessDay(Temporal.PlainDate.from('2026-10-24'), { weekendDays: [] }); // => true
```

Related: [isWeekend](./isWeekend.md), [addBusinessDays](./addBusinessDays.md), [differenceInBusinessDays](./differenceInBusinessDays.md).

## Behaviors

```behaviors
BUS-004
BUS-016
BUS-017
```
