/**
 * Delays execution for a given number of milliseconds with optional AbortSignal support.
 * Retrasa la ejecución durante los milisegundos indicados con soporte opcional de AbortSignal.
 *
 * @param milliseconds - Wait duration in ms. / Duración de espera en ms.
 * @param signal - Optional signal to cancel the wait. / Señal opcional para cancelar la espera.
 * @returns Promise that resolves after the delay. / Promesa que se resuelve tras el retraso.
 *
 * @example
 * await sleep(250);
 */
export function sleep(milliseconds: number, signal?: AbortSignal): Promise<void> {
  return new Promise((resolve, reject) => {
    if (signal?.aborted) {
      reject(signal.reason ?? new DOMException('Aborted', 'AbortError'));
      return;
    }

    const timeoutId = setTimeout(() => {
      cleanup();
      resolve();
    }, milliseconds);

    const handleAbort = () => {
      clearTimeout(timeoutId);
      cleanup();
      reject(signal?.reason ?? new DOMException('Aborted', 'AbortError'));
    };

    const cleanup = () => {
      signal?.removeEventListener('abort', handleAbort);
    };

    signal?.addEventListener('abort', handleAbort, { once: true });
  });
}
