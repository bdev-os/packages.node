/**
 * Converts a string to kebab-case.
 * Convierte una cadena a formato kebab-case.
 *
 * @param input - Source string. / Cadena de origen.
 * @returns kebab-case formatted string. / Cadena formateada en kebab-case.
 *
 * @example
 * toKebabCase('userProfileCard'); // 'user-profile-card'
 * toKebabCase('XMLHttpRequest');  // 'xml-http-request'
 */
export function toKebabCase(input: string): string {
  return input
    .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
    .replace(/([A-Z]+)([A-Z][a-z])/g, '$1-$2')
    .replace(/[^a-zA-Z0-9]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
    .toLowerCase();
}
