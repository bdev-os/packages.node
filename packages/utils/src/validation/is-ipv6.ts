/**
 * Validates an IPv6 address (full or compressed notation, optional zone ID excluded).
 * Valida una dirección IPv6 (notación completa o comprimida).
 *
 * @param value - IPv6 address string. / Cadena de dirección IPv6.
 * @returns True if valid IPv6. / True si es una IPv6 válida.
 *
 * @example
 * isIpv6('2001:0db8:85a3:0000:0000:8a2e:0370:7334'); // true
 * isIpv6('::1');                                     // true
 * isIpv6('2001:db8::1');                             // true
 */
export function isIpv6(value: string): boolean {
  const input = value.trim();
  if (!input || input.includes(':::')) {
    return false;
  }

  const doubleColonParts = input.split('::');
  if (doubleColonParts.length > 2) {
    return false;
  }

  const hextetPattern = /^[0-9a-fA-F]{1,4}$/;

  if (doubleColonParts.length === 1) {
    const groups = input.split(':');
    return groups.length === 8 && groups.every((group) => hextetPattern.test(group));
  }

  const left = doubleColonParts[0] ? doubleColonParts[0].split(':') : [];
  const right = doubleColonParts[1] ? doubleColonParts[1].split(':') : [];

  return (
    left.length + right.length < 8 &&
    left.every((group) => hextetPattern.test(group)) &&
    right.every((group) => hextetPattern.test(group))
  );
}
