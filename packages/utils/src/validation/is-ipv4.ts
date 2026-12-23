/**
 * Validates an IPv4 address string (0.0.0.0 to 255.255.255.255 without leading zeros).
 * Valida una dirección IPv4 (0.0.0.0 a 255.255.255.255 sin ceros a la izquierda).
 *
 * @param value - IP address string. / Cadena de dirección IP.
 * @returns True if valid IPv4. / True si es una IPv4 válida.
 *
 * @example
 * isIpv4('192.168.1.1'); // true
 * isIpv4('999.0.0.1');   // false
 */
export function isIpv4(value: string): boolean {
  const octets = value.trim().split('.');

  if (octets.length !== 4) {
    return false;
  }

  return octets.every((octet) => {
    if (!/^(0|[1-9]\d{0,2})$/.test(octet)) {
      return false;
    }
    const numeric = Number(octet);
    return numeric >= 0 && numeric <= 255;
  });
}
