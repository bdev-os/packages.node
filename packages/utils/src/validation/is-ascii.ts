const asciiPattern = /^[\x00-\x7F]*$/;

/**
 * Checks whether a string contains only standard 7-bit ASCII characters.
 * Verifica si una cadena contiene únicamente caracteres ASCII estándar de 7 bits.
 *
 * @param value - String to inspect. / Cadena a inspeccionar.
 * @returns True if ASCII-only. / True si solo contiene caracteres ASCII.
 *
 * @example
 * isAscii('Hello 2026!'); // true
 * isAscii('Café');        // false
 */
export function isAscii(value: string): boolean {
  return asciiPattern.test(value);
}
