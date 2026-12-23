/**
 * Checks whether a value is a finite number or a numeric string.
 * Verifica si un valor es un número finito o una cadena numérica válida.
 *
 * @param value - Value to test. / Valor a evaluar.
 * @returns True if finite numeric value. / True si es un valor numérico finito.
 *
 * @example
 * isNumeric(42);      // true
 * isNumeric('3.14');  // true
 * isNumeric('abc');   // false
 */
export function isNumeric(value: unknown): boolean {
  if (typeof value === 'number') {
    return Number.isFinite(value);
  }

  if (typeof value === 'string') {
    const trimmed = value.trim();
    if (trimmed.length === 0) {
      return false;
    }
    return Number.isFinite(Number(trimmed));
  }

  return false;
}
