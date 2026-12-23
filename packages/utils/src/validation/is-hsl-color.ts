const hslPattern =
  /^hsla?\(\s*(\d{1,3}(?:\.\d+)?)\s*,\s*(\d{1,3}(?:\.\d+)?)%\s*,\s*(\d{1,3}(?:\.\d+)?)%(?:\s*,\s*(0|1|0?\.\d+))?\s*\)$/i;

/**
 * Validates a CSS hsl() or hsla() color string.
 * Valida una cadena de color CSS hsl() o hsla().
 *
 * @param value - Color string. / Cadena de color.
 * @returns True if valid hsl/hsla color. / True si es un color hsl/hsla válido.
 *
 * @example
 * isHslColor('hsl(188, 86%, 53%)');       // true
 * isHslColor('hsla(270, 91%, 65%, 0.5)'); // true
 */
export function isHslColor(value: string): boolean {
  const match = hslPattern.exec(value.trim());
  if (!match) {
    return false;
  }

  const hue = Number(match[1]);
  const saturation = Number(match[2]);
  const lightness = Number(match[3]);

  return hue <= 360 && saturation <= 100 && lightness <= 100;
}
