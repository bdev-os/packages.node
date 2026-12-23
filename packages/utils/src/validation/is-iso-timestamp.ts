const isoTimestampPattern =
  /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d{1,9})?(?:Z|[+-]\d{2}:\d{2})$/;

/**
 * Validates a strict ISO 8601 date-time timestamp with timezone offset or Z.
 * Valida una marca de tiempo ISO 8601 estricta con zona horaria o Z.
 *
 * @param value - Timestamp string. / Cadena de fecha y hora.
 * @returns True if valid ISO 8601 timestamp. / True si es una marca ISO 8601 válida.
 *
 * @example
 * isIsoTimestamp('2026-12-23T18:30:00Z');      // true
 * isIsoTimestamp('2026-12-23T18:30:00-04:00'); // true
 * isIsoTimestamp('2026-12-23');                // false
 */
export function isIsoTimestamp(value: string): boolean {
  const input = value.trim();
  if (!isoTimestampPattern.test(input)) {
    return false;
  }

  return !Number.isNaN(Date.parse(input));
}
