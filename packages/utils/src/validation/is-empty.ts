/**
 * Checks whether a value is null, undefined, blank string, empty array/Map/Set, or empty plain object.
 * Verifica si un valor es null, undefined, cadena vacía, array/Map/Set vacío u objeto plano sin claves.
 *
 * @param value - Value to inspect. / Valor a inspeccionar.
 * @returns True if empty. / True si está vacío.
 *
 * @example
 * isEmpty('');   // true
 * isEmpty([]);   // true
 * isEmpty({});   // true
 * isEmpty('hi'); // false
 */
export function isEmpty(value: unknown): boolean {
  if (value === null || value === undefined) {
    return true;
  }

  if (typeof value === 'string') {
    return value.trim().length === 0;
  }

  if (Array.isArray(value)) {
    return value.length === 0;
  }

  if (value instanceof Map || value instanceof Set) {
    return value.size === 0;
  }

  if (typeof value === 'object') {
    return Object.keys(value).length === 0;
  }

  return false;
}
