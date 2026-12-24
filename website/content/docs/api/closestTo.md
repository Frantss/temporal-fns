---
title: 'closestTo'
---

[API index](./index.md) · [Input types and conventions](./conventions.md#collection-selection) · [Installation](/docs#install)

`closestTo(target, values) → input kind | undefined`

Select the value at the smallest absolute distance from `target`. Target and candidates must share a supported kind, even when another candidate already matches exactly. Ties retain the first candidate.

```ts
import { closestTo } from '@frantss/temporal-fns';

const target = Temporal.PlainTime.from('12:00');
const first = Temporal.PlainTime.from('11:00');
const second = Temporal.PlainTime.from('13:00');
closestTo(target, [first, second]) === first; // => true
closestTo(target, []); // => undefined
closestTo(Temporal.PlainTime.from('23:59'), [
  Temporal.PlainTime.from('00:00'),
  Temporal.PlainTime.from('22:00'),
])?.toString(); // => '22:00:00'
```

Related: [closestIndexTo](./closestIndexTo.md), [min](./min.md), [max](./max.md).

## Behaviors

```behaviors
SEL-002
SEL-003
SEL-006
SEL-007
SEL-009
SEL-010
```
