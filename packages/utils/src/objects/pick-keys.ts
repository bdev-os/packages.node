/**
 * Creates a shallow object containing only the specified own keys.
 * Crea un objeto superficial conteniendo únicamente las claves propias indicadas.
 *
 * @template T - Source object type. / Tipo del objeto origen.
 * @template K - Keys to pick. / Claves a seleccionar.
 * @param source - Source object. / Objeto origen.
 * @param keys - List of keys to include. / Lista de claves a incluir.
 * @returns Subset object with picked keys. / Subconjunto con las claves seleccionadas.
 *
 * @example
 * pickKeys({ id: 1, name: 'Ana', secret: 'x' }, ['id', 'name']);
 */
export function pickKeys<T extends object, K extends keyof T>(
  source: T,
  keys: readonly K[]
): Pick<T, K> {
  const result = {} as Pick<T, K>;

  for (const key of keys) {
    if (Object.prototype.hasOwnProperty.call(source, key)) {
      result[key] = source[key];
    }
  }

  return result;
}
