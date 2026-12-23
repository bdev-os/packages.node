const sha256Pattern = /^[0-9a-fA-F]{64}$/;

/**
 * Validates a 64-character hexadecimal SHA-256 hash string.
 * Valida un hash SHA-256 hexadecimal de 64 caracteres.
 *
 * @param value - Hash string. / Cadena hash.
 * @returns True if valid SHA-256 format. / True si tiene formato SHA-256 válido.
 *
 * @example
 * isSha256('e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855'); // true
 */
export function isSha256(value: string): boolean {
  return sha256Pattern.test(value.trim());
}
