import { matchesPattern } from './matches-pattern.js';

/**
 * Returns the input string if it matches the given pattern, otherwise throws an Error.
 * Devuelve la cadena si coincide con el patrón indicado; de lo contrario lanza un Error.
 *
 * @param value - Input string. / Cadena de entrada.
 * @param pattern - RegExp or pattern string. / RegExp o patrón en texto.
 * @param errorMessage - Custom error message on failure. / Mensaje de error personalizado.
 * @param flags - Optional flags for string patterns. / Banderas opcionales para patrones en texto.
 * @returns The validated input string. / La cadena validada.
 * @throws {Error} When the value does not match. / Cuando el valor no coincide.
 *
 * @example
 * assertPattern('bdev-01', /^bdev-\d+$/, 'Invalid project code'); // 'bdev-01'
 */
export function assertPattern(
  value: string,
  pattern: RegExp | string,
  errorMessage = 'Value does not match the required pattern',
  flags = ''
): string {
  if (!matchesPattern(value, pattern, flags)) {
    throw new Error(errorMessage);
  }

  return value;
}
