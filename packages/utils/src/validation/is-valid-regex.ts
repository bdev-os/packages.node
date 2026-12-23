/**
 * Checks whether a pattern string (and optional flags) compiles as a valid JavaScript RegExp.
 * Verifica si un patrón (y banderas opcionales) compila como una expresión regular válida en JS.
 *
 * @param pattern - Regex pattern string. / Patrón de expresión regular.
 * @param flags - Optional RegExp flags (e.g. 'gi'). / Banderas opcionales de RegExp (ej. 'gi').
 * @returns True if the pattern compiles cleanly. / True si el patrón compila sin errores.
 *
 * @example
 * isValidRegex('^[a-z0-9-]+$', 'i'); // true
 * isValidRegex('[unclosed');          // false
 */
export function isValidRegex(pattern: string, flags = ''): boolean {
  try {
    new RegExp(pattern, flags);
    return true;
  } catch {
    return false;
  }
}
