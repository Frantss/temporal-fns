---
title: 'endOfISOWeek'
---

[API index](./index.md) · [Input types and conventions](./conventions.md#period-boundaries) · [Installation](/docs#install)

`endOfISOWeek(value) → same kind`

Find Sunday, or its final nanosecond, at the end of the containing ISO week.

```ts
import { endOfISOWeek } from '@frantss/temporal-fns';

endOfISOWeek(Temporal.PlainDate.from('2026-10-23')).toString(); // => '2026-10-25'
endOfISOWeek(Temporal.PlainDate.from('2025-12-31')).toString(); // => '2026-01-04'
endOfISOWeek(Temporal.PlainDateTime.from('2026-10-23T14:30')).toString(); // => '2026-10-25T23:59:59.999999999'
```

Related: [startOfISOWeek](./startOfISOWeek.md), [endOfWeek](./endOfWeek.md), [isSameISOWeek](./isSameISOWeek.md).

## Behaviors

```behaviors
BND-001
BND-002
BND-015
BND-004
BND-016
```
