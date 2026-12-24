---
title: 'endOfQuarter'
---

[API index](./index.md) · [Input types and conventions](./conventions.md#period-boundaries) · [Installation](/docs#install)

`endOfQuarter(value) → same kind`

Find the last date or final nanosecond of the containing quarter. For `PlainYearMonth`, return its quarter's last month.

```ts
import { endOfQuarter } from '@frantss/temporal-fns';

endOfQuarter(Temporal.PlainDate.from('2024-02-29')).toString(); // => '2024-03-31'
endOfQuarter(Temporal.PlainYearMonth.from('2026-10')).toString(); // => '2026-12'
endOfQuarter(Temporal.PlainDateTime.from('2026-05-17T14:30')).toString(); // => '2026-06-30T23:59:59.999999999'
```

Related: [startOfQuarter](./startOfQuarter.md), [getQuarter](./getQuarter.md), [endOfYear](./endOfYear.md).

## Behaviors

```behaviors
BND-001
BND-002
BND-004
BND-005
```
