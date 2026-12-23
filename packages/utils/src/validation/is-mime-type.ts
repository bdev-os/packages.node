const mimeTypePattern =
  /^[a-zA-Z0-9][a-zA-Z0-9!#$&^_.+-]{0,126}\/[a-zA-Z0-9][a-zA-Z0-9!#$&^_.+-]{0,126}(?:\s*;\s*[a-zA-Z0-9-]+=[a-zA-Z0-9._-]+)*$/;

/**
 * Validates a standard MIME type string (e.g. application/json, text/plain; charset=utf-8).
 * Valida un tipo MIME estándar (ej. application/json, text/plain; charset=utf-8).
 *
 * @param value - MIME type string. / Cadena de tipo MIME.
 * @returns True if valid MIME type format. / True si tiene formato MIME válido.
 *
 * @example
 * isMimeType('application/json'); // true
 * isMimeType('invalid-mime');     // false
 */
export function isMimeType(value: string): boolean {
  return mimeTypePattern.test(value.trim());
}
