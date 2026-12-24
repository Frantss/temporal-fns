---
title: 'eachWeekendOfInterval'
---

[API index](./index.md) · [Input types and conventions](./conventions.md#interval-sequences) · [Installation](/docs#install)

`eachWeekendOfInterval(interval, options?) → same-kind array`

Enumerate containing day starts whose weekdays appear in `weekendDays`, for `PlainDate`, `PlainDateTime`, or `ZonedDateTime` endpoints. Defaults to Saturday and Sunday. Accepts `weekendDays` only; there is no `step` option. No matching dates returns `[]`.

```ts
import { eachWeekendOfInterval } from '@frantss/temporal-fns';

const interval = {
  start: Temporal.PlainDate.from('2026-10-23'),
  end: Temporal.PlainDate.from('2026-10-27'),
};
eachWeekendOfInterval(interval).map((value) => value.toString()); // => ['2026-10-24', '2026-10-25']
eachWeekendOfInterval(interval, { weekendDays: [5, 6] }).map((value) => value.toString()); // => ['2026-10-23', '2026-10-24']
eachWeekendOfInterval(interval, { weekendDays: [] }); // => []
```

Related: [isWeekend](./isWeekend.md), [eachDayOfInterval](./eachDayOfInterval.md), [addBusinessDays](./addBusinessDays.md).

## Behaviors

```behaviors
SEQ-006
SEQ-014
SEQ-021
SEQ-024
BUS-017
```
