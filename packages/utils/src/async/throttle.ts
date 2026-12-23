/**
 * Ensures a callback executes at most once every intervalMs milliseconds.
 * Garantiza que un callback se ejecute como máximo una vez cada intervalMs milisegundos.
 *
 * @template T - Callback type. / Tipo del callback.
 * @param callback - Function to throttle. / Función a limitar.
 * @param intervalMs - Minimum time between calls in ms. / Tiempo mínimo entre ejecuciones en ms.
 * @returns Throttled function. / Función limitada por intervalo.
 *
 * @example
 * const onScroll = throttle(() => console.log('tick'), 200);
 */
export function throttle<T extends (...args: never[]) => unknown>(
  callback: T,
  intervalMs: number
): (...args: Parameters<T>) => void {
  let lastExecutionTime = 0;

  return (...args: Parameters<T>) => {
    const currentTime = Date.now();

    if (currentTime - lastExecutionTime >= intervalMs) {
      lastExecutionTime = currentTime;
      callback(...args);
    }
  };
}
