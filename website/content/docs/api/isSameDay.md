---
title: 'isSameDay'
---

[API index](./index.md) · [Input types and conventions](./conventions.md#calendar-period-comparisons) · [Installation](/docs#install)

`isSameDay(value, base, options?) → boolean`

Check whether two values fall on the same calendar date in the selected context.

```ts
import { isSameDay } from '@frantss/temporal-fns';

isSameDay(
  Temporal.PlainDateTime.from('2026-10-23T00:00'),
  Temporal.PlainDateTime.from('2026-10-23T23:59'),
); // => true
const a = Temporal.Instant.from('2026-01-01T00:30Z');
const b = Temporal.Instant.from('2026-01-01T03:30Z');
isSameDay(a, b, { timeZone: 'UTC' }); // => true
isSameDay(a, b, { timeZone: 'America/Montevideo' }); // => false
```

Related: [isSameWeek](./isSameWeek.md), [formatRelative](./formatRelative.md), [isWithinInterval](./isWithinInterval.md).

## Behaviors

```behaviors
CMP-001
CMP-002
CMP-007
CMP-008
```
