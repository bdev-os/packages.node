/**
 * Rejects a promise if it does not settle within the given timeout in milliseconds.
 * Rechaza una promesa si no se resuelve dentro del tiempo límite indicado en milisegundos.
 *
 * @template T - Resolved value type. / Tipo del valor resuelto.
 * @param promise - Promise to guard. / Promesa a controlar.
 * @param timeoutMs - Maximum wait time in ms. / Tiempo máximo de espera en ms.
 * @param errorMessage - Custom timeout error message. / Mensaje personalizado de timeout.
 * @returns Original promise result if settled in time. / Resultado original si termina a tiempo.
 *
 * @example
 * const result = await withTimeout(fetchData(), 3000, 'Request timed out');
 */
export function withTimeout<T>(
  promise: Promise<T>,
  timeoutMs: number,
  errorMessage = `Operation timed out after ${timeoutMs}ms`
): Promise<T> {
  let timeoutId: ReturnType<typeof setTimeout> | undefined;

  const timeoutPromise = new Promise<never>((_, reject) => {
    timeoutId = setTimeout(() => {
      reject(new DOMException(errorMessage, 'TimeoutError'));
    }, timeoutMs);
  });

  return Promise.race([promise, timeoutPromise]).finally(() => {
    if (timeoutId !== undefined) {
      clearTimeout(timeoutId);
    }
  });
}
