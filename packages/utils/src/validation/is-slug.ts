/**
 * Checks whether a string is a valid URL slug separated by a delimiter (default '-').
 * Verifica si una cadena es un slug válido separado por un delimitador (por defecto '-').
 *
 * @param value - Candidate slug string. / Cadena slug candidata.
 * @param separator - Expected separator (default: '-'). / Separador esperado (por defecto: '-').
 * @returns True if valid slug. / True si es un slug válido.
 *
 * @example
 * isSlug('hello-world-2026'); // true
 * isSlug('Hello World!');     // false
 */
export function isSlug(value: string, separator = '-'): boolean {
  const escaped = separator.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const pattern = new RegExp(`^[a-z0-9]+(?:${escaped}[a-z0-9]+)*$`);
  return pattern.test(value);
}
