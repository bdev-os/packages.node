/**
 * Safely tests whether a string matches a RegExp instance or pattern string.
 * Evalúa de forma segura si una cadena coincide con un RegExp o patrón en texto.
 *
 * @param value - Input string to test. / Cadena de entrada a evaluar.
 * @param pattern - RegExp object or pattern string. / Objeto RegExp o patrón en texto.
 * @param flags - Optional flags used when pattern is a string. / Banderas opcionales si pattern es string.
 * @returns True if value matches, false on mismatch or invalid pattern. / True si coincide, false si no o si el patrón es inválido.
 *
 * @example
 * matchesPattern('bdev-2026', /^bdev-\d{4}$/); // true
 * matchesPattern('ABC', '^[a-z]+$', 'i');      // true
 */
export function matchesPattern(
  value: string,
  pattern: RegExp | string,
  flags = ''
): boolean {
  try {
    const regex = pattern instanceof RegExp
      ? new RegExp(pattern.source, pattern.flags.replace(/g|y/g, ''))
      : new RegExp(pattern, flags.replace(/g|y/g, ''));

    return regex.test(value);
  } catch {
    return false;
  }
}
