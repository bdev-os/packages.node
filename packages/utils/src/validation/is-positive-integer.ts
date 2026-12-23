/**
 * Checks whether a value is a finite positive integer (> 0).
 * Verifica si un valor es un entero positivo finito (> 0).
 *
 * @param value - Value to inspect. / Valor a inspeccionar.
 * @returns True if positive integer. / True si es un entero positivo.
 *
 * @example
 * isPositiveInteger(10);  // true
 * isPositiveInteger(0);   // false
 * isPositiveInteger(-3);  // false
 * isPositiveInteger(2.5); // false
 */
export function isPositiveInteger(value: unknown): value is number {
  return typeof value === 'number' && Number.isInteger(value) && value > 0;
}
