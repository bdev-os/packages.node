/**
 * Groups array items into a dictionary keyed by a selector function.
 * Agrupa los elementos de un array en un diccionario indexado por una función selectora.
 *
 * @template T - Element type. / Tipo de elemento.
 * @template K - Property key type. / Tipo de clave de propiedad.
 * @param items - Input array. / Array de entrada.
 * @param keySelector - Function returning the group key. / Función que devuelve la clave de grupo.
 * @returns Record mapping each key to its items. / Objeto que mapea cada clave con sus elementos.
 *
 * @example
 * groupBy([{ role: 'admin' }, { role: 'user' }], (u) => u.role);
 */
export function groupBy<T, K extends PropertyKey>(
  items: readonly T[],
  keySelector: (item: T) => K
): Record<K, T[]> {
  const grouped = {} as Record<K, T[]>;

  for (const item of items) {
    const key = keySelector(item);

    if (!Object.prototype.hasOwnProperty.call(grouped, key)) {
      grouped[key] = [];
    }

    grouped[key].push(item);
  }

  return grouped;
}
