---
title: 'isWeekend'
---

[API index](./index.md) · [Input types and conventions](./conventions.md#business-days) · [Installation](/docs#install)

`isWeekend(value, options?) → boolean`

Check whether the value's own local date has a weekday listed in `weekendDays`. Does not accept a viewing zone; convert a zoned value first if needed.

```ts
import { isWeekend } from '@frantss/temporal-fns';

isWeekend(Temporal.PlainDate.from('2026-10-24')); // => true
isWeekend(Temporal.PlainDate.from('2026-10-23')); // => false
isWeekend(Temporal.PlainDate.from('2026-10-23'), { weekendDays: [5, 6] }); // => true
isWeekend(Temporal.PlainDate.from('2026-10-24'), { weekendDays: [] }); // => false
```

Related: [isBusinessDay](./isBusinessDay.md), [eachWeekendOfInterval](./eachWeekendOfInterval.md), [addBusinessDays](./addBusinessDays.md).

## Behaviors

```behaviors
BUS-004
BUS-016
BUS-017
```
