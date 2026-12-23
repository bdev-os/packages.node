/**
 * Clamps a numeric value within the inclusive range [minimum, maximum].
 * Acota un valor numérico dentro del rango inclusivo [minimum, maximum].
 *
 * @param value - Input number. / Número de entrada.
 * @param minimum - Lower bound. / Límite inferior.
 * @param maximum - Upper bound. / Límite superior.
 * @returns Clamped value. / Valor acotado.
 * @throws {RangeError} If minimum > maximum. / Si minimum es mayor que maximum.
 *
 * @example
 * clampNumber(120, 0, 100); // 100
 */
export function clampNumber(value: number, minimum: number, maximum: number): number {
  if (minimum > maximum) {
    throw new RangeError('minimum cannot be greater than maximum');
  }

  return Math.min(Math.max(value, minimum), maximum);
}
