---
title: 'min'
---

[API index](./index.md) · [Input types and conventions](./conventions.md#collection-selection) · [Installation](/docs#install)

`min(values) → input kind | undefined`

Select the earliest value. Equal minima retain the first original object.

```ts
import { min } from '@frantss/temporal-fns';

const early = Temporal.PlainDate.from('2026-10-22');
const late = Temporal.PlainDate.from('2026-10-23');
min([late, early]) === early; // => true
min([early, Temporal.PlainDate.from('2026-10-22')]) === early; // => true
min([]); // => undefined
```

Related: [max](./max.md), [closestTo](./closestTo.md), [clamp](./clamp.md).

## Behaviors

```behaviors
SEL-001
SEL-003
SEL-004
SEL-005
```
