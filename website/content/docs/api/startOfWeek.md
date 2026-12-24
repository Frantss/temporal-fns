---
title: 'startOfWeek'
---

[API index](./index.md) · [Input types and conventions](./conventions.md#period-boundaries) · [Installation](/docs#install)

`startOfWeek(value, options?) → same kind`

Find the start of the containing seven-date week. Set `weekStartsOn` to change its first weekday; this is independent of business-day weekend configuration.

```ts
import { startOfWeek } from '@frantss/temporal-fns';

const date = Temporal.PlainDate.from('2026-10-23');
startOfWeek(date).toString(); // => '2026-10-18'
startOfWeek(date, { weekStartsOn: 1 }).toString(); // => '2026-10-19'
startOfWeek(Temporal.PlainDateTime.from('2026-10-23T14:30')).toString(); // => '2026-10-18T00:00:00'
```

Related: [endOfWeek](./endOfWeek.md), [startOfISOWeek](./startOfISOWeek.md), [eachWeekOfInterval](./eachWeekOfInterval.md).

## Behaviors

```behaviors
BND-001
BND-002
BND-003
BND-008
```
