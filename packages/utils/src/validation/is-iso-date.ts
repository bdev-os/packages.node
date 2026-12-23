const isoDatePattern = /^(\d{4})-(\d{2})-(\d{2})$/;

/**
 * Validates a strict calendar date in ISO 8601 format (YYYY-MM-DD).
 * Valida una fecha estricta de calendario en formato ISO 8601 (YYYY-MM-DD).
 *
 * @param value - Date string to validate. / Cadena de fecha a validar.
 * @returns True if valid calendar date. / True si es una fecha válida del calendario.
 *
 * @example
 * isIsoDate('2026-12-23'); // true
 * isIsoDate('2026-02-30'); // false
 */
export function isIsoDate(value: string): boolean {
  const match = isoDatePattern.exec(value.trim());
  if (!match) {
    return false;
  }

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);

  const parsedDate = new Date(Date.UTC(year, month - 1, day));

  return (
    parsedDate.getUTCFullYear() === year &&
    parsedDate.getUTCMonth() === month - 1 &&
    parsedDate.getUTCDate() === day
  );
}
