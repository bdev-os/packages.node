/**
 * Maps an array asynchronously while capping the number of concurrent executions.
 * Mapea un array de forma asíncrona limitando el número máximo de ejecuciones simultáneas.
 *
 * @template T - Input item type. / Tipo del elemento de entrada.
 * @template R - Output item type. / Tipo del elemento de salida.
 * @param items - Input items. / Elementos de entrada.
 * @param concurrency - Maximum parallel workers (positive integer). / Máximo de tareas paralelas (entero positivo).
 * @param mapper - Async transform callback. / Callback asíncrono de transformación.
 * @returns Results preserving the original input order. / Resultados respetando el orden original.
 *
 * @example
 * const results = await mapConcurrent([1, 2, 3, 4], 2, async (n) => n * 2);
 */
export async function mapConcurrent<T, R>(
  items: readonly T[],
  concurrency: number,
  mapper: (item: T, index: number) => Promise<R>
): Promise<R[]> {
  if (!Number.isInteger(concurrency) || concurrency <= 0) {
    throw new RangeError('concurrency must be a positive integer');
  }

  const results = new Array<R>(items.length);
  let nextIndex = 0;

  async function runWorker(): Promise<void> {
    while (nextIndex < items.length) {
      const currentIndex = nextIndex;
      nextIndex += 1;
      results[currentIndex] = await mapper(items[currentIndex] as T, currentIndex);
    }
  }

  const workerCount = Math.min(concurrency, items.length);
  const workers = Array.from({ length: workerCount }, () => runWorker());
  await Promise.all(workers);

  return results;
}
