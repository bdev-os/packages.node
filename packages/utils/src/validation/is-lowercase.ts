/**
 * Checks whether a string is already equal to its lowercase form.
 * Verifica si una cadena es igual a su versión en minúsculas.
 *
 * @param value - String to inspect. / Cadena a inspeccionar.
 * @returns True if string has no uppercase characters. / True si no contiene mayúsculas.
 *
 * @example
 * isLowercase('bdev-os'); // true
 * isLowercase('Bdev-OS'); // false
 */
export function isLowercase(value: string): boolean {
  return value === value.toLowerCase();
}
