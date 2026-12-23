/**
 * Options for fetchWithTimeout extending native RequestInit.
 * Opciones para fetchWithTimeout extendiendo RequestInit nativo.
 */
export interface FetchWithTimeoutOptions extends RequestInit {
  /** Timeout in milliseconds (default: 10000). / Tiempo límite en milisegundos (por defecto: 10000). */
  timeoutMs?: number;
}

/**
 * Executes a native fetch request with an automatic AbortController timeout.
 * Ejecuta una petición fetch nativa con timeout automático mediante AbortController.
 *
 * @param input - Request URL or Request object. / URL o instancia Request.
 * @param options - Fetch options with optional timeoutMs. / Opciones de fetch con timeoutMs opcional.
 * @returns Native Fetch Response. / Respuesta nativa de fetch.
 *
 * @example
 * const response = await fetchWithTimeout('https://api.example.com/health', { timeoutMs: 3000 });
 */
export async function fetchWithTimeout(
  input: string | URL | Request,
  options: FetchWithTimeoutOptions = {}
): Promise<Response> {
  const { timeoutMs = 10000, signal: externalSignal, ...requestInit } = options;
  const controller = new AbortController();

  const handleExternalAbort = () => {
    controller.abort(externalSignal?.reason);
  };

  if (externalSignal) {
    if (externalSignal.aborted) {
      controller.abort(externalSignal.reason);
    } else {
      externalSignal.addEventListener('abort', handleExternalAbort, { once: true });
    }
  }

  const timeoutId = setTimeout(() => {
    controller.abort(new DOMException(`Request timed out after ${timeoutMs}ms`, 'TimeoutError'));
  }, timeoutMs);

  try {
    return await fetch(input, { ...requestInit, signal: controller.signal });
  } finally {
    clearTimeout(timeoutId);
    externalSignal?.removeEventListener('abort', handleExternalAbort);
  }
}
