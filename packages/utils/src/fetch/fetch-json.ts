import { fetchWithTimeout, type FetchWithTimeoutOptions } from './fetch-with-timeout.js';

/**
 * HTTP error thrown when fetchJson receives a non-2xx response.
 * Error HTTP lanzado cuando fetchJson recibe una respuesta fuera del rango 2xx.
 */
export class HttpResponseError extends Error {
  public readonly status: number;
  public readonly statusText: string;
  public readonly body: string;

  constructor(response: Response, body: string) {
    super(`HTTP ${response.status} ${response.statusText}`);
    this.name = 'HttpResponseError';
    this.status = response.status;
    this.statusText = response.statusText;
    this.body = body;
  }
}

/**
 * Performs a fetch request with timeout and parses the JSON body, throwing HttpResponseError on non-OK status.
 * Realiza una petición fetch con timeout y parsea el JSON, lanzando HttpResponseError si el estado no es OK.
 *
 * @template T - Expected JSON response type. / Tipo JSON esperado en la respuesta.
 * @param input - Request URL or Request object. / URL o instancia Request.
 * @param options - Fetch options with optional timeoutMs. / Opciones de fetch con timeoutMs opcional.
 * @returns Parsed JSON payload. / Payload JSON parseado.
 *
 * @example
 * const user = await fetchJson<{ id: number; name: string }>('https://api.example.com/user/1');
 */
export async function fetchJson<T>(
  input: string | URL | Request,
  options: FetchWithTimeoutOptions = {}
): Promise<T> {
  const headers = new Headers(options.headers);

  if (!headers.has('Accept')) {
    headers.set('Accept', 'application/json');
  }

  const response = await fetchWithTimeout(input, { ...options, headers });

  if (!response.ok) {
    const errorBody = await response.text().catch(() => '');
    throw new HttpResponseError(response, errorBody);
  }

  return (await response.json()) as T;
}
