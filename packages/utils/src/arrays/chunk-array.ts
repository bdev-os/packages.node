/**
 * Splits an array into smaller chunks of a fixed size.
 * Divide un array en subarrays más pequeños de tamaño fijo.
 *
 * @template T - Element type. / Tipo de elemento.
 * @param items - Input array. / Array de entrada.
 * @param chunkSize - Positive integer size per chunk. / Entero positivo para el tamaño de cada bloque.
 * @returns Array of chunked arrays. / Array de subarrays divididos.
 * @throws {RangeError} If chunkSize is not a positive integer. / Si chunkSize no es un entero positivo.
 *
 * @example
 * chunkArray([1, 2, 3, 4, 5], 2); // [[1, 2], [3, 4], [5]]
 */
export function chunkArray<T>(items: readonly T[], chunkSize: number): T[][] {
  if (!Number.isInteger(chunkSize) || chunkSize <= 0) {
    throw new RangeError('chunkSize must be a positive integer');
  }

  const chunks: T[][] = [];

  for (let index = 0; index < items.length; index += chunkSize) {
    chunks.push(items.slice(index, index + chunkSize));
  }

  return chunks;
}
