const validFlagsPattern = /^[dgimsuvy]*$/;

/**
 * Validates a JavaScript RegExp flags string, ensuring all flags are supported and unique.
 * Valida una cadena de banderas RegExp de JavaScript verificando que sean válidas y sin duplicados.
 *
 * @param flags - Flags string (e.g. 'gim'). / Cadena de banderas (ej. 'gim').
 * @returns True if valid and free of duplicates. / True si es válida y no tiene duplicados.
 *
 * @example
 * isRegexFlags('gi');  // true
 * isRegexFlags('gg');  // false
 * isRegexFlags('xyz'); // false
 */
export function isRegexFlags(flags: string): boolean {
  if (!validFlagsPattern.test(flags)) {
    return false;
  }

  return new Set(flags).size === flags.length;
}
