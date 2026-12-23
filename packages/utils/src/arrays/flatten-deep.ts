type NestedArray<T> = T | readonly NestedArray<T>[];

/**
 * Iteratively flattens nested arrays of arbitrary depth.
 * Aplana de forma iterativa arrays anidados de cualquier profundidad.
 *
 * @template T - Leaf element type. / Tipo de elemento final.
 * @param items - Arbitrarily nested array. / Array con anidamiento arbitrario.
 * @returns Flat array containing all leaf elements. / Array plano con todos los elementos.
 *
 * @example
 * flattenDeep([1, [2, [3, [4]], 5]]); // [1, 2, 3, 4, 5]
 */
export function flattenDeep<T>(items: readonly NestedArray<T>[]): T[] {
  const result: T[] = [];
  const stack: NestedArray<T>[] = [...items];

  while (stack.length > 0) {
    const current = stack.pop() as NestedArray<T>;

    if (Array.isArray(current)) {
      for (let index = 0; index < current.length; index += 1) {
        stack.push(current[index] as NestedArray<T>);
      }
    } else {
      result.push(current as T);
    }
  }

  return result.reverse();
}
