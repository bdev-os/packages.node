const uuidPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

/**
 * Validates whether a string is a properly formatted UUID (versions 1 through 8).
 * Valida si una cadena es un UUID válido (versiones 1 a 8).
 *
 * @param value - String to check. / Cadena a verificar.
 * @returns True if valid UUID. / True si es un UUID válido.
 *
 * @example
 * isUuid('550e8400-e29b-41d4-a716-446655440000'); // true
 * isUuid('not-a-uuid');                           // false
 */
export function isUuid(value: string): boolean {
  return uuidPattern.test(value.trim());
}
