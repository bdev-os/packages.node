const basicEmailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Performs a lightweight RFC-length and format check for email addresses.
 * Realiza una validación ligera de longitud y formato básico para correos electrónicos.
 *
 * @param value - Email string to validate. / Cadena de correo a validar.
 * @returns True if valid format. / True si cumple el formato básico.
 *
 * @example
 * isEmail('hello@braco.dev'); // true
 * isEmail('invalid-email');   // false
 */
export function isEmail(value: string): boolean {
  const trimmed = value.trim();

  if (trimmed.length === 0 || trimmed.length > 254) {
    return false;
  }

  return basicEmailPattern.test(trimmed);
}
