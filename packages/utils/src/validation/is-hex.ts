const hexPattern = /^[0-9a-fA-F]+$/;

/**
 * Checks whether a string contains only hexadecimal characters (0-9, a-f, A-F).
 * Verifica si una cadena contiene únicamente caracteres hexadecimales (0-9, a-f, A-F).
 *
 * @param value - String to validate. / Cadena a validar.
 * @returns True if valid hexadecimal string. / True si es una cadena hexadecimal válida.
 *
 * @example
 * isHex('deadBEEF'); // true
 * isHex('xyz123');   // false
 */
export function isHex(value: string): boolean {
  return hexPattern.test(value.trim());
}
