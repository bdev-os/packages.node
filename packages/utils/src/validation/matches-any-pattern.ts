import { matchesPattern } from './matches-pattern.js';

/**
 * Checks whether a string matches at least one RegExp or pattern in the provided list.
 * Verifica si una cadena coincide con al menos un RegExp o patrón de la lista.
 *
 * @param value - Input string. / Cadena de entrada.
 * @param patterns - Array of RegExp or pattern strings. / Lista de RegExp o patrones en texto.
 * @param flags - Optional flags applied to string patterns. / Banderas opcionales para patrones en texto.
 * @returns True if any pattern matches. / True si al menos un patrón coincide.
 *
 * @example
 * matchesAnyPattern('v2.1.0', [/^v\d+\.\d+\.\d+$/, /^beta-/]); // true
 */
export function matchesAnyPattern(
  value: string,
  patterns: readonly (RegExp | string)[],
  flags = ''
): boolean {
  return patterns.some((pattern) => matchesPattern(value, pattern, flags));
}
