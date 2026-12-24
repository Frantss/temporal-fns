---
title: 'clamp'
---

[API index](./index.md) · [Input types and conventions](./conventions.md#interval-queries) · [Installation](/docs#install)

`clamp(value, interval) → same kind`

Keep `value` inside the closed interval. Return the original start object when below it, the original end object when above it, or the original input when already inside, including equal endpoints.

```ts
import { clamp } from '@frantss/temporal-fns';

const start = Temporal.PlainDate.from('2026-10-02');
const end = Temporal.PlainDate.from('2026-10-04');
const inside = Temporal.PlainDate.from('2026-10-03');
clamp(Temporal.PlainDate.from('2026-10-01'), { start, end }) === start; // => true
clamp(Temporal.PlainDate.from('2026-10-05'), { start, end }) === end; // => true
clamp(inside, { start, end }) === inside; // => true
```

Related: [isWithinInterval](./isWithinInterval.md), [min](./min.md), [max](./max.md).

## Behaviors

```behaviors
INT-002
INT-006
INT-007
INT-012
```
