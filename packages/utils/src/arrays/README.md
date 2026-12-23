# Arrays (`@bdev-os/utils/arrays`)

Immutable utilities for chunking, deduplicating, grouping, and flattening collections.

[English](./README.md) | [Español](./README.es.md) · [← Back to `src`](../README.md)

## Contents

| Function | Description |
| --- | --- |
| `chunkArray(items, chunkSize)` | Splits an array into fixed-size chunks. |
| `uniqueBy(items, keySelector)` | Deduplicates items using a key selector. |
| `groupBy(items, keySelector)` | Groups items by a computed key. |
| `flattenDeep(items)` | Iteratively flattens deeply nested arrays. |

## Usage Examples

```ts
import { chunkArray, uniqueBy, groupBy, flattenDeep } from '@bdev-os/utils';

chunkArray([1, 2, 3, 4, 5], 2);

const users = [
  { id: 1, role: 'admin', name: 'Ana' },
  { id: 2, role: 'user', name: 'Luis' },
  { id: 1, role: 'admin', name: 'Ana (dup)' },
];

uniqueBy(users, (user) => user.id);
groupBy(users, (user) => user.role);
flattenDeep([1, [2, [3, [4]]]]);
```
