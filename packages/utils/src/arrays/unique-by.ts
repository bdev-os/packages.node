/**
 * Removes duplicate items based on a selector function, keeping the first occurrence.
 * Elimina elementos duplicados según una función selectora, conservando la primera aparición.
 *
 * @template T - Element type. / Tipo de elemento.
 * @template K - Key type used for uniqueness. / Tipo de clave usada para unicidad.
 * @param items - Input array. / Array de entrada.
 * @param keySelector - Function returning the comparison key. / Función que devuelve la clave de comparación.
 * @returns Deduplicated array. / Array sin duplicados.
 *
 * @example
 * uniqueBy([{ id: 1 }, { id: 2 }, { id: 1 }], (user) => user.id);
 */
export function uniqueBy<T, K>(
  items: readonly T[],
  keySelector: (item: T) => K
): T[] {
  const seenKeys = new Set<K>();
  const uniqueItems: T[] = [];

  for (const item of items) {
    const key = keySelector(item);

    if (!seenKeys.has(key)) {
      seenKeys.add(key);
      uniqueItems.push(item);
    }
  }

  return uniqueItems;
}
