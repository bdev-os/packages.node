# Fetch (`@bdev-os/utils/fetch`)

Utilidades sin dependencias construidas sobre las APIs nativas `fetch` y `URLSearchParams`.

[English](./README.md) | [Español](./README.es.md) · [← Volver a `src`](../README.es.md)

## Contenido

| Símbolo | Descripción |
| --- | --- |
| `buildQueryString(params)` | Serializa objetos y arrays en un query string seguro. |
| `fetchWithTimeout(input, options?)` | Envuelve `fetch` nativo con timeout automático vía `AbortController`. |
| `fetchJson<T>(input, options?)` | Obtiene y parsea JSON lanzando `HttpResponseError` en respuestas no-2xx. |
| `HttpResponseError` | Error HTTP tipado con `status`, `statusText` y `body`. |

## Ejemplos de uso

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
