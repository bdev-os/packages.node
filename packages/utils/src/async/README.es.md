# Async (`@bdev-os/utils/async`)

Utilidades para control de tiempo, promesas, reintentos con *backoff* exponencial, límites de concurrencia, `debounce` y `throttle`.

[English](./README.md) | [Español](./README.es.md) · [← Volver a `src`](../README.es.md)

## Contenido

| Función | Descripción |
| --- | --- |
| `sleep(ms, signal?)` | Retrasa la ejecución con soporte opcional de `AbortSignal`. |
| `retryAsync(operation, options?)` | Reintenta promesas con *backoff* exponencial acotado. |
| `withTimeout(promise, timeoutMs, message?)` | Rechaza una promesa si excede `timeoutMs`. |
| `mapConcurrent(items, concurrency, mapper)` | Mapea elementos de forma asíncrona con concurrencia máxima. |
| `partitionSettled(promises)` | Separa resultados de `Promise.allSettled` en `fulfilled` y `rejected`. |
| `debounce(callback, waitMs)` | Agrupa llamadas frecuentes y permite `.cancel()`. |
| `throttle(callback, intervalMs)` | Limita la frecuencia máxima de ejecución. |

## Ejemplos de uso

```ts
import {
  sleep,
  retryAsync,
  withTimeout,
  mapConcurrent,
  partitionSettled,
  debounce,
  throttle,
} from '@bdev-os/utils';

await sleep(150);

const data = await withTimeout(
  retryAsync(() => Promise.resolve('ok'), { maxAttempts: 3 }),
  2000
);

const doubled = await mapConcurrent([1, 2, 3, 4], 2, async (n) => n * 2);
const { fulfilled, rejected } = await partitionSettled([
  Promise.resolve(1),
  Promise.reject(new Error('fail')),
]);

const debouncedLog = debounce((value: string) => console.log(value), 250);
debouncedLog('search');
debouncedLog.cancel();

const throttledPing = throttle(() => console.log('ping'), 500);
throttledPing();
```
