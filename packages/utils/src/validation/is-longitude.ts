/**
 * Checks whether a number or numeric string is a valid longitude (-180 to 180).
 * Verifica si un número o cadena numérica es una longitud válida (-180 a 180).
 *
 * @param value - Longitude value. / Valor de longitud.
 * @returns True if valid longitude. / True si es una longitud válida.
 *
 * @example
 * isLongitude(-71.6125); // true
 * isLongitude(181);      // false
 */
export function isLongitude(value: number | string): boolean {
  const numeric = typeof value === 'string' && value.trim() !== '' ? Number(value) : value;
  return typeof numeric === 'number' && Number.isFinite(numeric) && numeric >= -180 && numeric <= 180;
}
