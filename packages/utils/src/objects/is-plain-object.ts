/**
 * Checks whether a value is a plain object literal or created via Object.create(null).
 * Verifica si un valor es un objeto plano literal o creado con Object.create(null).
 *
 * @param value - Value to inspect. / Valor a inspeccionar.
 * @returns True if plain object. / True si es un objeto plano.
 *
 * @example
 * isPlainObject({ a: 1 }); // true
 * isPlainObject([1, 2]);   // false
 */
export function isPlainObject(value: unknown): value is Record<string, unknown> {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const prototype = Object.getPrototypeOf(value);
  return prototype === Object.prototype || prototype === null;
}
