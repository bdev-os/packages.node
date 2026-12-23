/**
 * Converts a string from kebab-case, snake_case, PascalCase, or spaces to camelCase.
 * Convierte una cadena desde kebab-case, snake_case, PascalCase o espacios a camelCase.
 *
 * @param input - Source string. / Cadena de origen.
 * @returns camelCase formatted string. / Cadena formateada en camelCase.
 *
 * @example
 * toCamelCase('hello-world_example'); // 'helloWorldExample'
 * toCamelCase('User Profile Name');   // 'userProfileName'
 */
export function toCamelCase(input: string): string {
  const words = input
    .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
    .replace(/[^a-zA-Z0-9]+/g, ' ')
    .trim()
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean);

  if (words.length === 0) {
    return '';
  }

  return words
    .map((word, index) =>
      index === 0 ? word : `${word.charAt(0).toUpperCase()}${word.slice(1)}`
    )
    .join('');
}
