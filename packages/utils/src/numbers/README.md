# Numbers (`@bdev-os/utils/numbers`)

Pure numeric utilities for bounding values.

[English](./README.md) | [Español](./README.es.md) · [← Back to `src`](../README.md)

## Contents

| Function | Description |
| --- | --- |
| `clampNumber(value, minimum, maximum)` | Clamps a number to an inclusive range. |

## Usage Example

```ts
import { clampNumber } from '@bdev-os/utils';

clampNumber(150, 0, 100);
clampNumber(-10, 0, 100);
clampNumber(45, 0, 100);
```
