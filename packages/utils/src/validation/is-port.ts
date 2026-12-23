/**
 * Validates a TCP/UDP port number (0 to 65535).
 * Valida un número de puerto TCP/UDP (0 a 65535).
 *
 * @param value - Port number or numeric string. / Número de puerto o cadena numérica.
 * @returns True if valid port. / True si es un puerto válido.
 *
 * @example
 * isPort(3000);   // true
 * isPort('8080'); // true
 * isPort(70000);  // false
 */
export function isPort(value: number | string): boolean {
  const port = typeof value === 'string' && /^\d+$/.test(value.trim())
    ? Number(value.trim())
    : value;

  return typeof port === 'number' && Number.isInteger(port) && port >= 0 && port <= 65535;
}
