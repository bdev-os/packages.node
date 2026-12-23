const dataUrlPattern =
  /^data:([a-zA-Z0-9!#$&^_.+-]+\/[a-zA-Z0-9!#$&^_.+-]+)?(?:;[a-zA-Z0-9-]+=[a-zA-Z0-9._-]+)*(;base64)?,[a-zA-Z0-9+/=._~:%-]*$/;

/**
 * Validates a Data URL string (e.g. data:image/png;base64,...).
 * Valida una cadena Data URL (ej. data:image/png;base64,...).
 *
 * @param value - Data URL string. / Cadena Data URL.
 * @returns True if valid Data URL. / True si es una Data URL válida.
 *
 * @example
 * isDataUrl('data:text/plain;base64,SGVsbG8='); // true
 */
export function isDataUrl(value: string): boolean {
  return dataUrlPattern.test(value.trim());
}
