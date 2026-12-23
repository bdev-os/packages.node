# Objects (`@bdev-os/utils/objects`)

Utilidades para inspección, clonado, fusión segura y filtrado de propiedades en objetos.

[English](./README.md) | [Español](./README.es.md) · [← Volver a `src`](../README.es.md)

## Contenido

| Función | Descripción |
| --- | --- |
| `isPlainObject(value)` | Verifica si un valor es un objeto plano. |
| `deepClone(value)` | Clona profundamente mediante `structuredClone`. |
| `deepMerge(target, ...sources)` | Fusiona objetos evitando contaminación de prototipo. |
| `pickKeys(source, keys)` | Selecciona solo las claves indicadas. |
| `omitKeys(source, keys)` | Excluye las claves indicadas. |

## Ejemplos de uso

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
