---
title: 'subBusinessDays'
---

[API index](./index.md) · [Input types and conventions](./conventions.md#business-days) · [Installation](/docs#install)

`subBusinessDays(value, amount, options?) → same kind`

Move backward by `amount` working dates, with the same rules as [addBusinessDays](./addBusinessDays.md). A negative amount moves forward. Amounts must be safe integers; zero returns the original object after validating configuration.

```ts
import { subBusinessDays } from '@frantss/temporal-fns';

const monday = Temporal.PlainDate.from('2026-10-26');
subBusinessDays(monday, 1).toString(); // => '2026-10-23'
subBusinessDays(monday, -1).toString(); // => '2026-10-27'
subBusinessDays(monday, 0) === monday; // => true
subBusinessDays(monday, 1, { weekendDays: [] }).toString(); // => '2026-10-25'
```

Related: [addBusinessDays](./addBusinessDays.md), [differenceInBusinessDays](./differenceInBusinessDays.md), [previousDay](./previousDay.md).

## Behaviors

```behaviors
BUS-001
BUS-002
BUS-003
BUS-009
BUS-015
```
