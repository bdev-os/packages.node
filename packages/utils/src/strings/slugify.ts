/**
 * Converts a string into a URL-friendly slug.
 * Convierte una cadena en un slug amigable para URLs.
 *
 * @param input - Text to normalize. / Texto a normalizar.
 * @param separator - Word separator (default: '-'). / Separador de palabras (por defecto: '-').
 * @returns Normalized slug string. / Cadena slug normalizada.
 *
 * @example
 * slugify('Hello World: Guide 2026!'); // 'hello-world-guide-2026'
 * slugify('Café con Leche', '_');      // 'cafe_con_leche'
 */
export function slugify(input: string, separator = '-'): string {
  const normalized = input
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();

  const escapedSeparator = separator.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const duplicatePattern = new RegExp(`${escapedSeparator}+`, 'g');

  return normalized
    .replace(/[^a-z0-9]+/g, separator)
    .replace(duplicatePattern, separator)
    .replace(new RegExp(`^${escapedSeparator}|${escapedSeparator}$`, 'g'), '');
}
