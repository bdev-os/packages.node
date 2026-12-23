/**
 * Checks whether a string is already equal to its uppercase form.
 * Verifica si una cadena es igual a su versión en mayúsculas.
 *
 * @param value - String to inspect. / Cadena a inspeccionar.
 * @returns True if string has no lowercase characters. / True si no contiene minúsculas.
 *
 * @example
 * isUppercase('BRACODEV'); // true
 * isUppercase('BracoDev'); // false
 */
export function isUppercase(value: string): boolean {
  return value === value.toUpperCase();
}
