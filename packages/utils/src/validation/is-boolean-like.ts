const booleanLiterals = new Set(['true', 'false', '1', '0', 'yes', 'no']);

/**
 * Checks whether a value represents a boolean or common boolean literal string/number.
 * Verifica si un valor representa un booleano o un literal booleano común.
 *
 * @param value - Value to evaluate. / Valor a evaluar.
 * @returns True if boolean-like. / True si equivale a un booleano.
 *
 * @example
 * isBooleanLike(true);  // true
 * isBooleanLike('yes'); // true
 * isBooleanLike(0);     // true
 * isBooleanLike('abc'); // false
 */
export function isBooleanLike(value: unknown): boolean {
  if (typeof value === 'boolean') {
    return true;
  }

  if (typeof value === 'number') {
    return value === 0 || value === 1;
  }

  if (typeof value === 'string') {
    return booleanLiterals.has(value.trim().toLowerCase());
  }

  return false;
}
