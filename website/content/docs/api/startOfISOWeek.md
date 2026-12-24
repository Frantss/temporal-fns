---
title: 'startOfISOWeek'
---

[API index](./index.md) · [Input types and conventions](./conventions.md#period-boundaries) · [Installation](/docs#install)

`startOfISOWeek(value) → same kind`

Find Monday at the start of the containing ISO week. This function has no options; use [startOfWeek](./startOfWeek.md) for another weekday.

```ts
import { startOfISOWeek } from '@frantss/temporal-fns';

startOfISOWeek(Temporal.PlainDate.from('2026-10-25')).toString(); // => '2026-10-19'
startOfISOWeek(Temporal.PlainDate.from('2026-01-01')).toString(); // => '2025-12-29'
startOfISOWeek(Temporal.PlainDateTime.from('2026-10-23T14:30')).hour; // => 0
```

Related: [endOfISOWeek](./endOfISOWeek.md), [startOfWeek](./startOfWeek.md), [isSameISOWeek](./isSameISOWeek.md).

## Behaviors

```behaviors
BND-001
BND-002
BND-015
```
