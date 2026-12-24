---
title: 'tryParseDuration'
---

[API index](./index.md) · [Input types and conventions](./conventions.md#duration-text) · [Installation](/docs#install)

`tryParseDuration(text) → TryResult<Temporal.Duration, RangeError>`

Read human duration text with [parseDuration](./parseDuration.md)'s grammar. Return `[null, duration]` on success or `[error, null]` when parsing throws `RangeError`. Non-string arguments still throw `TypeError`.

```ts
import { tryParseDuration } from '@frantss/temporal-fns';

const [error, duration] = tryParseDuration('1h 30m');
if (error === null) {
  duration.toString(); // => 'PT1H30M'
}
const [invalid, absent] = tryParseDuration('1.5h');
invalid instanceof RangeError; // => true
absent; // => null
tryParseDuration('   ')[0] instanceof RangeError; // => true
```

Related: [parseDuration](./parseDuration.md), [formatDuration](./formatDuration.md), [tryParse](./tryParse.md).

## Behaviors

```behaviors
DUR-007
DUR-008
DUR-015
DUR-017
```
