import { isIpv4 } from './is-ipv4.js';
import { isIpv6 } from './is-ipv6.js';

/**
 * Validates whether a string is a valid IPv4 or IPv6 address.
 * Valida si una cadena es una dirección IPv4 o IPv6 válida.
 *
 * @param value - IP address string. / Cadena de dirección IP.
 * @returns True if valid IPv4 or IPv6. / True si es una IPv4 o IPv6 válida.
 *
 * @example
 * isIp('127.0.0.1'); // true
 * isIp('::1');       // true
 * isIp('invalid');   // false
 */
export function isIp(value: string): boolean {
  return isIpv4(value) || isIpv6(value);
}
