import { isSafeRegex } from './is-safe-regex.js';

/**
 * Options for createRegexValidator.
 * Opciones para createRegexValidator.
 */
export interface RegexValidatorOptions {
  /** Optional flags when passing a string pattern. / Banderas opcionales cuando se pasa un patrón en texto. */
  flags?: string;
  /** Reject common ReDoS-prone patterns (default: true). / Rechaza patrones comunes propensos a ReDoS (por defecto: true). */
  checkSafety?: boolean;
  /** Trim input before matching (default: false). / Recorta espacios antes de evaluar (por defecto: false). */
  trim?: boolean;
}

/**
 * Compiles a user-provided RegExp or pattern string into a reusable validator predicate.
 * Compila un RegExp o patrón de texto del usuario en una función validadora reutilizable.
 *
 * @param pattern - User-defined RegExp or pattern string. / RegExp o patrón definido por el usuario.
 * @param options - Optional compiler and safety settings. / Opciones de compilación y seguridad.
 * @returns Predicate function returning true when input matches. / Función predicado que devuelve true si coincide.
 * @throws {SyntaxError} If pattern is invalid. / Si el patrón no es válido.
 * @throws {Error} If checkSafety is true and pattern looks ReDoS-prone. / Si checkSafety es true y el patrón parece inseguro.
 *
 * @example
 * const isOrderCode = createRegexValidator('^ORD-\\d{4,8}$', { trim: true });
 * isOrderCode(' ORD-1234 '); // true
 */
export function createRegexValidator(
  pattern: RegExp | string,
  options: RegexValidatorOptions = {}
): (value: string) => boolean {
  const { flags = '', checkSafety = true, trim = false } = options;

  const source = pattern instanceof RegExp ? pattern.source : pattern;
  const normalizedFlags = (pattern instanceof RegExp ? pattern.flags : flags).replace(/g|y/g, '');
  const compiled = new RegExp(source, normalizedFlags);

  if (checkSafety && !isSafeRegex(compiled)) {
    throw new Error('Unsafe regex pattern detected');
  }

  return (value: string): boolean => {
    const candidate = trim ? value.trim() : value;
    return compiled.test(candidate);
  };
}
