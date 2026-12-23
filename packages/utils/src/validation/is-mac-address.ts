const macPattern = /^(?:[0-9a-fA-F]{2}([-:]))(?:[0-9a-fA-F]{2}\1){4}[0-9a-fA-F]{2}$/;

/**
 * Validates a MAC address using colon (:) or hyphen (-) delimiters consistently.
 * Valida una dirección MAC usando delimitadores consistentes de dos puntos (:) o guion (-).
 *
 * @param value - MAC address string. / Cadena de dirección MAC.
 * @returns True if valid MAC address. / True si es una dirección MAC válida.
 *
 * @example
 * isMacAddress('00:1A:2B:3C:4D:5E'); // true
 * isMacAddress('00-1A-2B-3C-4D-5E'); // true
 * isMacAddress('00:1A-2B:3C:4D:5E'); // false
 */
export function isMacAddress(value: string): boolean {
  return macPattern.test(value.trim());
}
