import { matchesPattern } from './matches-pattern.js';

/**
 * Checks whether a string matches every RegExp or pattern in the provided list.
 * Verifica si una cadena coincide con todos los RegExp o patrones de la lista.
 *
 * @param value - Input string. / Cadena de entrada.
 * @param patterns - Array of RegExp or pattern strings. / Lista de RegExp o patrones en texto.
 * @param flags - Optional flags applied to string patterns. / Banderas opcionales para patrones en texto.
 * @returns True if all patterns match. / True si todos los patrones coinciden.
 *
 * @example
 * matchesAllPatterns('Abc123', [/[A-Z]/, /\d{3}/]); // true
 */
export function matchesAllPatterns(
  value: string,
  patterns: readonly (RegExp | string)[],
  flags = ''
): boolean {
  if (patterns.length === 0) {
    return false;
  }

  return patterns.every((pattern) => matchesPattern(value, pattern, flags));
}
