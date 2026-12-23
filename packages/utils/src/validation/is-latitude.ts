/**
 * Checks whether a number or numeric string is a valid latitude (-90 to 90).
 * Verifica si un número o cadena numérica es una latitud válida (-90 a 90).
 *
 * @param value - Latitude value. / Valor de latitud.
 * @returns True if valid latitude. / True si es una latitud válida.
 *
 * @example
 * isLatitude(10.6427);  // true
 * isLatitude('-91.0');  // false
 */
export function isLatitude(value: number | string): boolean {
  const numeric = typeof value === 'string' && value.trim() !== '' ? Number(value) : value;
  return typeof numeric === 'number' && Number.isFinite(numeric) && numeric >= -90 && numeric <= 90;
}
