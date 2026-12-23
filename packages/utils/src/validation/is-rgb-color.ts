const rgbPattern =
  /^rgba?\(\s*(\d{1,3})\s*,\s*(\d{1,3})\s*,\s*(\d{1,3})(?:\s*,\s*(0|1|0?\.\d+))?\s*\)$/i;

/**
 * Validates a CSS rgb() or rgba() color string.
 * Valida una cadena de color CSS rgb() o rgba().
 *
 * @param value - Color string. / Cadena de color.
 * @returns True if valid rgb/rgba color. / True si es un color rgb/rgba válido.
 *
 * @example
 * isRgbColor('rgb(34, 211, 238)');       // true
 * isRgbColor('rgba(9, 9, 11, 0.8)');     // true
 * isRgbColor('rgb(300, 0, 0)');          // false
 */
export function isRgbColor(value: string): boolean {
  const match = rgbPattern.exec(value.trim());
  if (!match) {
    return false;
  }

  const red = Number(match[1]);
  const green = Number(match[2]);
  const blue = Number(match[3]);

  return red <= 255 && green <= 255 && blue <= 255;
}
