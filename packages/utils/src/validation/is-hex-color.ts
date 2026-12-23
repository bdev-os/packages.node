const hexColorPattern = /^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{4}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/;

/**
 * Validates a CSS hexadecimal color string (#RGB, #RGBA, #RRGGBB, or #RRGGBBAA).
 * Valida un color hexadecimal CSS (#RGB, #RGBA, #RRGGBB o #RRGGBBAA).
 *
 * @param value - Hex color string. / Cadena de color hexadecimal.
 * @returns True if valid hex color. / True si es un color hexadecimal válido.
 *
 * @example
 * isHexColor('#22d3ee'); // true
 * isHexColor('#fff');    // true
 * isHexColor('22d3ee');  // false
 */
export function isHexColor(value: string): boolean {
  return hexColorPattern.test(value.trim());
}
