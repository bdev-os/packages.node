/**
 * Partitioned result returned by partitionSettled.
 * Resultado particionado devuelto por partitionSettled.
 */
export interface SettledPartition<T> {
  /** Resolved values from fulfilled promises. / Valores resueltos de promesas exitosas. */
  fulfilled: T[];
  /** Rejection reasons from rejected promises. / Motivos de rechazo de promesas fallidas. */
  rejected: unknown[];
}

/**
 * Awaits all promises and separates fulfilled values from rejection reasons.
 * Espera todas las promesas y separa los valores resueltos de los errores rechazados.
 *
 * @template T - Resolved value type. / Tipo del valor resuelto.
 * @param promises - Iterable of promises. / Iterable de promesas.
 * @returns Object containing fulfilled and rejected arrays. / Objeto con arrays fulfilled y rejected.
 *
 * @example
 * const { fulfilled, rejected } = await partitionSettled([Promise.resolve(1), Promise.reject('err')]);
 */
export async function partitionSettled<T>(
  promises: Iterable<Promise<T> | T>
): Promise<SettledPartition<T>> {
  const settled = await Promise.allSettled(promises);
  const fulfilled: T[] = [];
  const rejected: unknown[] = [];

  for (const outcome of settled) {
    if (outcome.status === 'fulfilled') {
      fulfilled.push(outcome.value);
    } else {
      rejected.push(outcome.reason);
    }
  }

  return { fulfilled, rejected };
}
