const domainPattern =
  /^(?=.{1,253}$)(?:[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?\.)+[a-zA-Z]{2,63}$/;

/**
 * Validates a fully qualified domain name (FQDN).
 * Valida un nombre de dominio completo (FQDN).
 *
 * @param value - Domain string without protocol or path. / Dominio sin protocolo ni ruta.
 * @returns True if valid domain. / True si es un dominio válido.
 *
 * @example
 * isDomain('os.braco.dev'); // true
 * isDomain('localhost');    // false
 */
export function isDomain(value: string): boolean {
  return domainPattern.test(value.trim());
}
