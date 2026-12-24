---
title: 'nextDay'
---

[API index](./index.md) · [Input types and conventions](./conventions.md#weekday-navigation-and-calendar-queries) · [Installation](/docs#install)

`nextDay(value, weekday) → same kind`

Move strictly forward to the next occurrence of the requested weekday. If the input already has that weekday, move to the following week. Preserve clock fields with native calendar arithmetic. If an entire weekday occurrence was skipped in a zone, continue to a later occurrence. An unrepresentable result throws.

```ts
import { nextDay } from '@frantss/temporal-fns';

const thursday = Temporal.PlainDate.from('2026-10-22');
nextDay(thursday, 5).toString(); // => '2026-10-23'
nextDay(thursday, 4).toString(); // => '2026-10-29'
nextDay(thursday, 0).toString(); // => '2026-10-25'
nextDay(Temporal.PlainDateTime.from('2026-10-22T12:34:56.123456789'), 5).toString(); // => '2026-10-23T12:34:56.123456789'
```

Related: [previousDay](./previousDay.md), [addBusinessDays](./addBusinessDays.md), [startOfWeek](./startOfWeek.md).

## Behaviors

```behaviors
CAL-001
CAL-002
CAL-003
CAL-004
CAL-012
```
