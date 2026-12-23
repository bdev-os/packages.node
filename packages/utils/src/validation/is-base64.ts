const base64Pattern = /^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/;

/**
 * Validates a standard Base64-encoded string.
 * Valida una cadena codificada en Base64 estándar.
 *
 * @param value - Base64 candidate string. / Cadena Base64 candidata.
 * @returns True if valid Base64. / True si es Base64 válido.
 *
 * @example
 * isBase64('SGVsbG8='); // true
 * isBase64('not!b64');  // false
 */
export function isBase64(value: string): boolean {
  const input = value.trim();
  if (input.length === 0 || input.length % 4 !== 0) {
    return false;
  }

  return base64Pattern.test(input);
}
