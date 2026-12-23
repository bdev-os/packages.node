/**
 * Creates a shallow object excluding the specified keys.
 * Crea un objeto superficial excluyendo las claves indicadas.
 *
 * @template T - Source object type. / Tipo del objeto origen.
 * @template K - Keys to omit. / Claves a omitir.
 * @param source - Source object. / Objeto origen.
 * @param keys - List of keys to exclude. / Lista de claves a excluir.
 * @returns New object without omitted keys. / Nuevo objeto sin las claves omitidas.
 *
 * @example
 * omitKeys({ id: 1, name: 'Ana', password: '123' }, ['password']);
 */
export function omitKeys<T extends object, K extends keyof T>(
  source: T,
  keys: readonly K[]
): Omit<T, K> {
  const excludedKeys = new Set<PropertyKey>(keys);
  const result: Record<PropertyKey, unknown> = {};

  for (const [key, value] of Object.entries(source)) {
    if (!excludedKeys.has(key)) {
      result[key] = value;
    }
  }

  return result as Omit<T, K>;
}
