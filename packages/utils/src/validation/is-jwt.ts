const jwtSegmentPattern = /^[A-Za-z0-9_-]+$/;

/**
 * Checks whether a string matches the structural format of a 3-part JWT token.
 * Verifica si una cadena cumple con el formato estructural de un token JWT de 3 partes.
 *
 * @param value - Token string to inspect. / Cadena token a inspeccionar.
 * @returns True if structurally valid JWT. / True si tiene estructura válida de JWT.
 *
 * @example
 * isJwt('eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiIxIn0.signature'); // true
 * isJwt('invalid.token');                                  // false
 */
export function isJwt(value: string): boolean {
  const parts = value.trim().split('.');
  return parts.length === 3 && parts.every((part) => part.length > 0 && jwtSegmentPattern.test(part));
}
