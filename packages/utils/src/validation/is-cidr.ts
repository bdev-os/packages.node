import { isIpv4 } from './is-ipv4.js';

/**
 * Validates an IPv4 CIDR block notation (e.g. 192.168.1.0/24).
 * Valida una notación de bloque CIDR IPv4 (ej. 192.168.1.0/24).
 *
 * @param value - CIDR notation string. / Cadena en notación CIDR.
 * @returns True if valid IPv4 CIDR block. / True si es un bloque CIDR IPv4 válido.
 *
 * @example
 * isCidr('10.0.0.0/8');     // true
 * isCidr('192.168.1.0/33'); // false
 */
export function isCidr(value: string): boolean {
  const parts = value.trim().split('/');
  if (parts.length !== 2) {
    return false;
  }

  const [ipPart, prefixPart] = parts;
  if (!ipPart || !prefixPart || !/^(0|[1-9]\d?)$/.test(prefixPart)) {
    return false;
  }

  const prefix = Number(prefixPart);
  return prefix >= 0 && prefix <= 32 && isIpv4(ipPart);
}
