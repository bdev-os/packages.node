import { sleep } from './sleep.js';

/**
 * Configuration options for retryAsync.
 * Opciones de configuración para retryAsync.
 */
export interface RetryOptions {
  /** Maximum attempts before rejecting (default: 3). / Intentos máximos antes de fallar (por defecto: 3). */
  maxAttempts?: number;
  /** Initial delay in ms (default: 200). / Espera inicial en ms (por defecto: 200). */
  initialDelayMs?: number;
  /** Exponential multiplier (default: 2). / Multiplicador exponencial (por defecto: 2). */
  backoffFactor?: number;
  /** Maximum cap for delay in ms (default: 5000). / Límite máximo de espera en ms (por defecto: 5000). */
  maxDelayMs?: number;
  /** Optional abort signal. / Señal opcional de cancelación. */
  signal?: AbortSignal;
}

/**
 * Retries an asynchronous operation with exponential backoff.
 * Reintenta una operación asíncrona aplicando backoff exponencial.
 *
 * @template T - Resolved value type. / Tipo de valor resuelto.
 * @param operation - Async callback receiving the current attempt number (1-based). / Callback asíncrono que recibe el número de intento (desde 1).
 * @param options - Retry configuration. / Configuración de reintentos.
 * @returns Result of the successful attempt. / Resultado del intento exitoso.
 *
 * @example
 * const data = await retryAsync(() => Promise.resolve('ok'), { maxAttempts: 4 });
 */
export async function retryAsync<T>(
  operation: (attempt: number) => Promise<T>,
  options: RetryOptions = {}
): Promise<T> {
  const maxAttempts = options.maxAttempts ?? 3;
  const initialDelayMs = options.initialDelayMs ?? 200;
  const backoffFactor = options.backoffFactor ?? 2;
  const maxDelayMs = options.maxDelayMs ?? 5000;

  let lastError: unknown;

  for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
    try {
      return await operation(attempt);
    } catch (error) {
      lastError = error;

      if (attempt === maxAttempts || options.signal?.aborted) {
        break;
      }

      const calculatedDelay = initialDelayMs * Math.pow(backoffFactor, attempt - 1);
      const boundedDelay = Math.min(calculatedDelay, maxDelayMs);
      await sleep(boundedDelay, options.signal);
    }
  }

  throw lastError;
}
