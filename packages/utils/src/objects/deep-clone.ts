/**
 * Creates a deep clone of a value using the native structuredClone API.
 * Crea una copia profunda de un valor usando la API nativa structuredClone.
 *
 * @template T - Value type. / Tipo del valor.
 * @param value - Value to clone. / Valor a clonar.
 * @returns Deeply cloned value. / Valor clonado profundamente.
 *
 * @example
 * const copy = deepClone({ nested: { list: [1, 2, 3] } });
 */
export function deepClone<T>(value: T): T {
  return structuredClone(value);
}
