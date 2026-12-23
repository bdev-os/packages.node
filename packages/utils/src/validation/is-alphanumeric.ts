const alphanumericPattern = /^[A-Za-z0-9]+$/;

/**
 * Checks whether a string contains only ASCII letters and digits.
 * Verifica si una cadena contiene únicamente letras y dígitos ASCII.
 *
 * @param value - String to validate. / Cadena a validar.
 * @returns True if alphanumeric only. / True si es solo alfanumérica.
 *
 * @example
 * isAlphanumeric('bdev2026'); // true
 * isAlphanumeric('bdev-os');  // false
 */
export function isAlphanumeric(value: string): boolean {
  return alphanumericPattern.test(value);
}
