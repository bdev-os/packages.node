# Crypto (`@bdev-os/utils/crypto`)

Identifier generation utilities powered by the native Web Crypto API (`globalThis.crypto`).

[English](./README.md) | [Español](./README.es.md) · [← Back to `src`](../README.md)

## Contents

| Function | Description |
| --- | --- |
| `generateRandomId(prefix?)` | Generates a UUID v4 with an optional prefix. |

## Usage Example

```ts
import { generateRandomId } from '@bdev-os/utils';

generateRandomId();
generateRandomId('req');
```
