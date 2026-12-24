---
title: 'formatDistanceToNow'
---

[API index](./index.md) · [Input types and conventions](./conventions.md#relative-descriptions) · [Installation](/docs#install)

`formatDistanceToNow(value, options?) → string`

Use [formatDistance](./formatDistance.md)'s phrases and options with the current clock as the base. Each call reads the clock again. `PlainDate`, `PlainDateTime`, and `Instant` require `timeZone` to select the clock context. `ZonedDateTime` defaults to its own zone and accepts an override.

Examples below create values relative to the live clock and assume they are evaluated immediately.

```ts
import { formatDistanceToNow } from '@frantss/temporal-fns';

const future = Temporal.Now.instant().add({ minutes: 5 });
formatDistanceToNow(future, { timeZone: 'UTC', addSuffix: true }); // => 'in 5 minutes'
const past = Temporal.Now.zonedDateTimeISO('UTC').subtract({ days: 2 });
formatDistanceToNow(past, { addSuffix: true }); // => '2 days ago'
const tomorrow = Temporal.Now.plainDateISO('UTC').add({ days: 1 });
formatDistanceToNow(tomorrow, { timeZone: 'UTC' }); // => '1 day'
```

Related: [formatDistance](./formatDistance.md), [formatDistanceToNowStrict](./formatDistanceToNowStrict.md), [formatRelative](./formatRelative.md).

## Behaviors

```behaviors
REL-015
REL-016
REL-017
REL-019
REL-026
```
