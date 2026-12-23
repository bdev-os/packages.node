const nestedQuantifierPattern = /\((?:[^()\\]|\\.)*[+*](?:[^()\\]|\\.)*\)[+*?]/;
const overlappingQuantifierPattern = /([+*])\s*\1|\{\d+,?\d*\}\s*\{/;
const excessiveRepeatPattern = /\{(\d{4,})(?:,\d*)?\}/;

/**
 * Performs a lightweight heuristic check to flag common ReDoS-prone regex patterns.
 * Realiza una validación heurística ligera para detectar patrones Regex propensos a ReDoS.
 *
 * @param pattern - Regex object or pattern string. / Objeto RegExp o patrón en texto.
 * @returns True if valid and free of common catastrophic backtracking patterns. / True si es válido y no presenta patrones comunes de backtracking catastrófico.
 *
 * @example
 * isSafeRegex('^[a-z0-9_-]{3,16}$'); // true
 * isSafeRegex('(a+)+$');             // false
 */
export function isSafeRegex(pattern: RegExp | string): boolean {
  const source = pattern instanceof RegExp ? pattern.source : pattern;

  try {
    new RegExp(source);
  } catch {
    return false;
  }

  if (nestedQuantifierPattern.test(source)) {
    return false;
  }

  if (overlappingQuantifierPattern.test(source)) {
    return false;
  }

  if (excessiveRepeatPattern.test(source)) {
    return false;
  }

  return true;
}
