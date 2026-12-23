const cronFieldPatterns = [
  /^(?:\*|(?:\*\/[1-5]?\d)|(?:[0-5]?\d(?:-[0-5]?\d)?(?:\/\d+)?(?:,[0-5]?\d(?:-[0-5]?\d)?(?:\/\d+)?)*))$/,
  /^(?:\*|(?:\*\/(?:[1-9]|1\d|2[0-3]))|(?:(?:[01]?\d|2[0-3])(?:-(?:[01]?\d|2[0-3]))?(?:\/\d+)?(?:,(?:[01]?\d|2[0-3])(?:-(?:[01]?\d|2[0-3]))?(?:\/\d+)?)*))$/,
  /^(?:\*|(?:\*\/(?:[1-9]|[12]\d|3[01]))|(?:(?:[1-9]|[12]\d|3[01])(?:-(?:[1-9]|[12]\d|3[01]))?(?:\/\d+)?(?:,(?:[1-9]|[12]\d|3[01])(?:-(?:[1-9]|[12]\d|3[01]))?(?:\/\d+)?)*))$/,
  /^(?:\*|(?:\*\/(?:[1-9]|1[0-2]))|(?:(?:[1-9]|1[0-2])(?:-(?:[1-9]|1[0-2]))?(?:\/\d+)?(?:,(?:[1-9]|1[0-2])(?:-(?:[1-9]|1[0-2]))?(?:\/\d+)?)*))$/,
  /^(?:\*|(?:\*\/[1-7])|(?:[0-7](?:-[0-7])?(?:\/\d+)?(?:,[0-7](?:-[0-7])?(?:\/\d+)?)*))$/,
];

/**
 * Validates a standard 5-field cron expression (minute hour day-of-month month day-of-week).
 * Valida una expresión cron estándar de 5 campos.
 *
 * @param value - Cron expression string. / Expresión cron.
 * @returns True if valid 5-field cron expression. / True si es una expresión cron válida.
 *
 * @example
 * isCronExpression('0 9 * * 1-5'); // true
 * isCronExpression('61 * * * *');  // false
 */
export function isCronExpression(value: string): boolean {
  const fields = value.trim().split(/\s+/);
  if (fields.length !== 5) {
    return false;
  }

  return cronFieldPatterns.every((pattern, index) => pattern.test(fields[index] ?? ''));
}
