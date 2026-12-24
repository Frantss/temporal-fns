---
title: 'isSameYear'
---

[API index](./index.md) · [Input types and conventions](./conventions.md#calendar-period-comparisons) · [Installation](/docs#install)

`isSameYear(value, base, options?) → boolean`

Check whether the represented calendar year matches. Also accepts `PlainYearMonth`.

```ts
import { isSameYear } from '@frantss/temporal-fns';

isSameYear(Temporal.PlainDate.from('2026-01-01'), Temporal.PlainDate.from('2026-12-31')); // => true
isSameYear(Temporal.PlainYearMonth.from('2026-01'), Temporal.PlainYearMonth.from('2026-12')); // => true
isSameYear(Temporal.PlainDate.from('2025-12-31'), Temporal.PlainDate.from('2026-01-01')); // => false
```

Related: [startOfYear](./startOfYear.md), [endOfYear](./endOfYear.md), [isSameQuarter](./isSameQuarter.md).

## Behaviors

```behaviors
CMP-001
CMP-002
CMP-006
CMP-008
```
