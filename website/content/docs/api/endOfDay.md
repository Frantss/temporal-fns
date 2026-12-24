---
title: 'endOfDay'
---

[API index](./index.md) · [Input types and conventions](./conventions.md#period-boundaries) · [Installation](/docs#install)

`endOfDay(value) → same kind`

Find the last nanosecond of the day. Accepts `PlainTime`, `PlainDateTime`, and `ZonedDateTime`; `PlainDate` is not accepted. Clock-only input returns `23:59:59.999999999`.

```ts
import { endOfDay } from '@frantss/temporal-fns';

endOfDay(Temporal.PlainTime.from('12:30')).toString(); // => '23:59:59.999999999'
endOfDay(Temporal.PlainDateTime.from('2024-02-29T12:30')).toString(); // => '2024-02-29T23:59:59.999999999'
endOfDay(Temporal.ZonedDateTime.from('2026-03-08T00:00[America/New_York]')).toString(); // => '2026-03-08T23:59:59.999999999-04:00[America/New_York]'
```

Related: [endOfWeek](./endOfWeek.md), [endOfMonth](./endOfMonth.md), [eachDayOfInterval](./eachDayOfInterval.md).

## Behaviors

```behaviors
BND-006
BND-007
BND-009
BND-014
BND-002
```
