/**
 * Debounced function signature with cancellation support.
 * Firma de una función con debounce y soporte de cancelación.
 */
export interface DebouncedFunction<T extends (...args: never[]) => unknown> {
  (...args: Parameters<T>): void;
  /** Cancels any pending execution. / Cancela cualquier ejecución pendiente. */
  cancel: () => void;
}

/**
 * Delays invoking a callback until waitMs have elapsed since the last call.
 * Retrasa la ejecución de un callback hasta que pasen waitMs desde la última llamada.
 *
 * @template T - Callback type. / Tipo del callback.
 * @param callback - Function to debounce. / Función a controlar.
 * @param waitMs - Wait window in milliseconds. / Ventana de espera en milisegundos.
 * @returns Debounced function with cancel(). / Función con debounce y método cancel().
 *
 * @example
 * const search = debounce((query: string) => console.log(query), 300);
 * search('ts');
 * search.cancel();
 */
export function debounce<T extends (...args: never[]) => unknown>(
  callback: T,
  waitMs: number
): DebouncedFunction<T> {
  let timeoutId: ReturnType<typeof setTimeout> | undefined;

  const debounced = (...args: Parameters<T>) => {
    if (timeoutId !== undefined) {
      clearTimeout(timeoutId);
    }

    timeoutId = setTimeout(() => {
      timeoutId = undefined;
      callback(...args);
    }, waitMs);
  };

  debounced.cancel = () => {
    if (timeoutId !== undefined) {
      clearTimeout(timeoutId);
      timeoutId = undefined;
    }
  };

  return debounced;
}
