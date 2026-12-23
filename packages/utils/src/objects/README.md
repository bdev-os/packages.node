# Objects (`@bdev-os/utils/objects`)

Utilities for inspecting, cloning, safely merging, and filtering object properties.

[English](./README.md) | [Español](./README.es.md) · [← Back to `src`](../README.md)

## Contents

| Function | Description |
| --- | --- |
| `isPlainObject(value)` | Checks whether a value is a plain object. |
| `deepClone(value)` | Deep-clones using `structuredClone`. |
| `deepMerge(target, ...sources)` | Merges objects safely without prototype pollution. |
| `pickKeys(source, keys)` | Picks only the specified keys. |
| `omitKeys(source, keys)` | Omits the specified keys. |

## Usage Examples

```ts
import {
  isPlainObject,
  deepClone,
  deepMerge,
  pickKeys,
  omitKeys,
} from '@bdev-os/utils';

isPlainObject({ ok: true });
const clone = deepClone({ config: { retries: 3 } });
deepMerge({ a: 1, nested: { x: 1 } }, { nested: { y: 2 } });
pickKeys({ id: 1, name: 'Ana', token: 'secret' }, ['id', 'name']);
omitKeys({ id: 1, name: 'Ana', token: 'secret' }, ['token']);
```
