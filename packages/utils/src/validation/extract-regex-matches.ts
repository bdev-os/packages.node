/**
 * Safely extracts all matching substrings for a user-defined RegExp or pattern string.
 * Extrae de forma segura todas las coincidencias de un RegExp o patrón definido por el usuario.
 *
 * @param value - Input string to scan. / Cadena donde buscar.
 * @param pattern - RegExp or pattern string. / RegExp o patrón en texto.
 * @param flags - Optional flags (global 'g' is added automatically). / Banderas opcionales (se añade 'g' automáticamente).
 * @returns Array of matched strings (empty on invalid pattern or no match). / Array de coincidencias.
 *
 * @example
 * extractRegexMatches('Tags: #ts #node', '#\\w+'); // ['#ts', '#node']
 */
export function extractRegexMatches(
  value: string,
  pattern: RegExp | string,
  flags = ''
): string[] {
  try {
    const baseFlags = pattern instanceof RegExp ? pattern.flags : flags;
    const source = pattern instanceof RegExp ? pattern.source : pattern;
    const globalFlags = baseFlags.includes('g') ? baseFlags : `${baseFlags}g`;
    const regex = new RegExp(source, globalFlags);
    return value.match(regex) ?? [];
  } catch {
    return [];
  }
}
