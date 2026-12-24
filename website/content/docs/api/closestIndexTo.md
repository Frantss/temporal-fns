---
title: 'closestIndexTo'
---

[API index](./index.md) · [Input types and conventions](./conventions.md#collection-selection) · [Installation](/docs#install)

`closestIndexTo(target, values) → number | undefined`

Return the zero-based index selected by [closestTo](./closestTo.md), or `undefined` for an empty array. Tied distances choose the first index.

```ts
import { closestIndexTo } from '@frantss/temporal-fns';

const target = Temporal.PlainYearMonth.from('2026-11');
closestIndexTo(target, [
  Temporal.PlainYearMonth.from('2026-10'),
  Temporal.PlainYearMonth.from('2026-12'),
]); // => 0
closestIndexTo(target, [
  Temporal.PlainYearMonth.from('2026-01'),
  Temporal.PlainYearMonth.from('2026-11'),
]); // => 1
closestIndexTo(target, []); // => undefined
```

Related: [closestTo](./closestTo.md), [min](./min.md), [max](./max.md).

## Behaviors

```behaviors
SEL-002
SEL-003
SEL-010
SEL-006
```
