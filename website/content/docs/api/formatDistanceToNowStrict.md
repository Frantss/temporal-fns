---
title: 'formatDistanceToNowStrict'
---

[API index](./index.md) · [Input types and conventions](./conventions.md#relative-descriptions) · [Installation](/docs#install)

`formatDistanceToNowStrict(value, options?) → string`

Use [formatDistanceStrict](./formatDistanceStrict.md)'s units, rounding, and suffix options against a fresh clock reading. Zone requirements are the same as [formatDistanceToNow](./formatDistanceToNow.md); the zone determines today's date for plain inputs.

Examples assume immediate evaluation after creating each value.

```ts
import { formatDistanceToNowStrict } from '@frantss/temporal-fns';

const future = Temporal.Now.instant().add({ minutes: 5 });
formatDistanceToNowStrict(future, {
  timeZone: 'UTC',
  unit: 'minute',
  addSuffix: true,
}); // => 'in 5 minutes'
const past = Temporal.Now.zonedDateTimeISO('UTC').subtract({ hours: 2 });
formatDistanceToNowStrict(past, { unit: 'hour', addSuffix: true }); // => '2 hours ago'
const tomorrow = Temporal.Now.plainDateISO('UTC').add({ days: 1 });
formatDistanceToNowStrict(tomorrow, { timeZone: 'UTC', unit: 'day' }); // => '1 day'
```

Related: [formatDistanceStrict](./formatDistanceStrict.md), [formatDistanceToNow](./formatDistanceToNow.md), [formatRelative](./formatRelative.md).

## Behaviors

```behaviors
REL-015
REL-018
REL-019
REL-027
REL-030
RNG-011
```
