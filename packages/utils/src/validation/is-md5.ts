const md5Pattern = /^[0-9a-fA-F]{32}$/;

/**
 * Validates a 32-character hexadecimal MD5 hash string.
 * Valida un hash MD5 hexadecimal de 32 caracteres.
 *
 * @param value - Hash string. / Cadena hash.
 * @returns True if valid MD5 format. / True si tiene formato MD5 válido.
 *
 * @example
 * isMd5('d41d8cd98f00b204e9800998ecf8427e'); // true
 * isMd5('short-hash');                       // false
 */
export function isMd5(value: string): boolean {
  return md5Pattern.test(value.trim());
}
