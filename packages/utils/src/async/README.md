# Async (`@bdev-os/utils/async`)

Utilities for timing control, promises, exponential backoff retries, concurrency limits, debouncing, and throttling.

[English](./README.md) | [Español](./README.es.md) · [← Back to `src`](../README.md)

## Contents

| Function | Description |
| --- | --- |
| `sleep(ms, signal?)` | Delays execution with optional `AbortSignal` support. |
| `retryAsync(operation, options?)` | Retries promises with capped exponential backoff. |
| `withTimeout(promise, timeoutMs, message?)` | Rejects a promise if it exceeds `timeoutMs`. |
| `mapConcurrent(items, concurrency, mapper)` | Maps items asynchronously with a concurrency cap. |
| `partitionSettled(promises)` | Splits `Promise.allSettled` results into `fulfilled` and `rejected`. |
| `debounce(callback, waitMs)` | Debounces rapid calls with `.cancel()`. |
| `throttle(callback, intervalMs)` | Throttles maximum execution rate. |

## Usage Examples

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
