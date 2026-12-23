# Crypto (`@bdev-os/utils/crypto`)

Utilidades de generación de identificadores basadas en Web Crypto API (`globalThis.crypto`).

[English](./README.md) | [Español](./README.es.md) · [← Volver a `src`](../README.es.md)

## Contenido

| Función | Descripción |
| --- | --- |
| `generateRandomId(prefix?)` | Genera un UUID v4 con prefijo opcional. |

## Ejemplo de uso

```ts
import { generateRandomId } from '@bdev-os/utils';

generateRandomId();
generateRandomId('req');
```
