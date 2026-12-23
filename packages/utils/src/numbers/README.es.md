# Numbers (`@bdev-os/utils/numbers`)

Utilidades numéricas puras para acotar valores.

[English](./README.md) | [Español](./README.es.md) · [← Volver a `src`](../README.es.md)

## Contenido

| Función | Descripción |
| --- | --- |
| `clampNumber(value, minimum, maximum)` | Acota un número dentro de un rango inclusivo. |

## Ejemplo de uso

```ts
import { clampNumber } from '@bdev-os/utils';

clampNumber(150, 0, 100);
clampNumber(-10, 0, 100);
clampNumber(45, 0, 100);
```
