/**
 * Truncates text to a maximum length while trying to preserve whole words.
 * Recorta un texto a una longitud máxima intentando preservar palabras completas.
 *
 * @param input - Original text. / Texto original.
 * @param maxLength - Maximum allowed length including suffix. / Longitud máxima permitida incluyendo el sufijo.
 * @param suffix - Trailing indicator (default: '...'). / Indicador final (por defecto: '...').
 * @returns Truncated string. / Cadena recortada.
 *
 * @example
 * truncateText('Reusable TypeScript utilities for Node.js', 24); // 'Reusable TypeScript...'
 */
export function truncateText(
  input: string,
  maxLength: number,
  suffix = '...'
): string {
  if (maxLength <= 0) {
    return '';
  }

  if (input.length <= maxLength) {
    return input;
  }

  const availableLength = maxLength - suffix.length;

  if (availableLength <= 0) {
    return suffix.slice(0, maxLength);
  }

  const trimmed = input.slice(0, availableLength);
  const lastSpaceIndex = trimmed.lastIndexOf(' ');
  const cutoff = lastSpaceIndex > 0 ? trimmed.slice(0, lastSpaceIndex) : trimmed;

  return `${cutoff.trimEnd()}${suffix}`;
}
