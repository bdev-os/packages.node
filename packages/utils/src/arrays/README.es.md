# Arrays (`@bdev-os/utils/arrays`)

Utilidades inmutables para dividir, deduplicar, agrupar y aplanar colecciones.

[English](./README.md) | [Español](./README.es.md) · [← Volver a `src`](../README.es.md)

## Contenido

| Función | Descripción |
| --- | --- |
| `chunkArray(items, chunkSize)` | Divide un array en bloques de tamaño fijo. |
| `uniqueBy(items, keySelector)` | Elimina duplicados según un selector de clave. |
| `groupBy(items, keySelector)` | Agrupa elementos por una clave calculada. |
| `flattenDeep(items)` | Aplana arrays anidados de forma iterativa. |

## Ejemplos de uso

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
