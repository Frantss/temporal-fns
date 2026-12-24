---
title: 'isMatch'
---

[API index](./index.md) · [Input types and conventions](./conventions.md#formatting-and-parsing) · [Installation](/docs#install)

`isMatch(text, pattern, reference, options?) → boolean`

Check whether the complete input can be parsed, including date validity, using the same required reference and options as [parse](./parse.md). Invalid input returns `false`. Invalid configuration or non-string input still throws.

```ts
import { isMatch } from '@frantss/temporal-fns';

const reference = Temporal.PlainDate.from('2000-01-01');
isMatch('2024-02-29', 'yyyy-MM-dd', reference); // => true
isMatch('2025-02-29', 'yyyy-MM-dd', reference); // => false
isMatch('2024-02-29\n', 'yyyy-MM-dd', reference); // => false
isMatch('', '', reference); // => true
isMatch('2026', 'yy', reference); // throws RangeError
```

Related: [parse](./parse.md), [tryParse](./tryParse.md), [format](./format.md).

## Behaviors

```behaviors
PAR-004
PAR-005
PAR-009
PAR-018
```
