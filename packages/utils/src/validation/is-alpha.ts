const alphaPattern = /^[A-Za-z]+$/;

/**
 * Checks whether a string contains only ASCII letters (A-Z, a-z).
 * Verifica si una cadena contiene únicamente letras ASCII (A-Z, a-z).
 *
 * @param value - String to validate. / Cadena a validar.
 * @returns True if ASCII alphabetic only. / True si solo contiene letras ASCII.
 *
 * @example
 * isAlpha('TypeScript'); // true
 * isAlpha('Node22');     // false
 */
export function isAlpha(value: string): boolean {
  return alphaPattern.test(value);
}
