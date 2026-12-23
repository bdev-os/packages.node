const time24hPattern = /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d)?$/;

/**
 * Validates a 24-hour clock time string (HH:MM or HH:MM:SS).
 * Valida una hora en formato de 24 horas (HH:MM o HH:MM:SS).
 *
 * @param value - Time string. / Cadena de hora.
 * @returns True if valid 24-hour time. / True si es una hora válida en formato 24h.
 *
 * @example
 * isTime24h('18:45');    // true
 * isTime24h('23:59:59'); // true
 * isTime24h('24:00');    // false
 */
export function isTime24h(value: string): boolean {
  return time24hPattern.test(value.trim());
}
