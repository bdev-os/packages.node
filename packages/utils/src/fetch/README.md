# Fetch (`@bdev-os/utils/fetch`)

Zero-dependency helpers built on top of the native `fetch` and `URLSearchParams` APIs.

[English](./README.md) | [Español](./README.es.md) · [← Back to `src`](../README.md)

## Contents

| Symbol | Description |
| --- | --- |
| `buildQueryString(params)` | Serializes objects/arrays into a safe query string. |
| `fetchWithTimeout(input, options?)` | Wraps native `fetch` with an automatic `AbortController` timeout. |
| `fetchJson<T>(input, options?)` | Fetches and parses JSON, throwing `HttpResponseError` on non-2xx. |
| `HttpResponseError` | Typed HTTP error containing `status`, `statusText`, and `body`. |

## Usage Examples

```ts
import {
  buildQueryString,
  fetchWithTimeout,
  fetchJson,
  HttpResponseError,
} from '@bdev-os/utils';

const qs = buildQueryString({ page: 2, tag: ['node', 'ts'] });
const res = await fetchWithTimeout(`[https://api.example.com/posts$](https://api.example.com/posts$){qs}`, {
  timeoutMs: 4000,
});

try {
  const data = await fetchJson<{ id: number }[]>('[https://api.example.com/users](https://api.example.com/users)', {
    timeoutMs: 5000,
  });
  console.log(data);
} catch (error) {
  if (error instanceof HttpResponseError) {
    console.error(error.status, error.body);
  }
}
```
