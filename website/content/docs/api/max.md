---
title: 'max'
---

[API index](./index.md) · [Input types and conventions](./conventions.md#collection-selection) · [Installation](/docs#install)

`max(values) → input kind | undefined`

Select the latest value. Equal maxima retain the first original object.

```ts
import { max } from '@frantss/temporal-fns';

const early = Temporal.PlainYearMonth.from('2026-10');
const late = Temporal.PlainYearMonth.from('2027-01');
max([late, early]) === late; // => true
max([late, Temporal.PlainYearMonth.from('2027-01')]) === late; // => true
max([]); // => undefined
```

Related: [min](./min.md), [closestTo](./closestTo.md), [clamp](./clamp.md).

## Behaviors

```behaviors
SEL-001
SEL-003
SEL-004
SEL-005
```
