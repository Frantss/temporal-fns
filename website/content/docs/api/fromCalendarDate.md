---
title: 'fromCalendarDate'
---

[API index](./index.md) · [Input types and conventions](./conventions.md#calendar-widget-adapters) · [Installation](/docs#install)

`fromCalendarDate(date) → Temporal.PlainDateTime`

Read a valid Date's host-local year, month, date, and clock fields into a zone-free value. Milliseconds are preserved; microseconds and nanoseconds are zero. Call native `.toPlainDate()` to select date-only precision.

An invalid Date throws `RangeError`; non-Date input throws `TypeError`. The result depends on the host zone for a given epoch timestamp.

```ts
import { fromCalendarDate } from '@frantss/temporal-fns/calendar';

const widget = new Date(2026, 9, 23, 14, 30, 15, 123);
fromCalendarDate(widget).toString(); // => '2026-10-23T14:30:15.123'
fromCalendarDate(widget).toPlainDate().toString(); // => '2026-10-23'
fromCalendarDate(new Date(2026, 9, 23)).hour; // => 0
fromCalendarDate(new Date(NaN)); // throws RangeError
```

Related: [toCalendarDate](./toCalendarDate.md), [format](./format.md), [parse](./parse.md).

## Behaviors

```behaviors
ADP-003
ADP-004
ADP-007
ADP-009
ADP-010
```
