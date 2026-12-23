/**
 * Policy options for password strength validation.
 * Opciones de política para validación de contraseñas seguras.
 */
export interface StrongPasswordOptions {
  /** Minimum length (default: 8). / Longitud mínima (por defecto: 8). */
  minLength?: number;
  /** Require uppercase letter (default: true). / Requiere mayúscula (por defecto: true). */
  requireUppercase?: boolean;
  /** Require lowercase letter (default: true). / Requiere minúscula (por defecto: true). */
  requireLowercase?: boolean;
  /** Require digit (default: true). / Requiere número (por defecto: true). */
  requireNumber?: boolean;
  /** Require symbol (default: true). / Requiere símbolo (por defecto: true). */
  requireSymbol?: boolean;
}

/**
 * Validates a password against configurable complexity rules.
 * Valida una contraseña según reglas configurables de complejidad.
 *
 * @param value - Password string. / Cadena de contraseña.
 * @param options - Complexity policy options. / Opciones de política de complejidad.
 * @returns True if password satisfies all rules. / True si cumple todas las reglas.
 *
 * @example
 * isStrongPassword('Bdev#2026'); // true
 * isStrongPassword('weak123');   // false
 */
export function isStrongPassword(
  value: string,
  options: StrongPasswordOptions = {}
): boolean {
  const {
    minLength = 8,
    requireUppercase = true,
    requireLowercase = true,
    requireNumber = true,
    requireSymbol = true,
  } = options;

  if (value.length < minLength) {
    return false;
  }

  if (requireUppercase && !/[A-Z]/.test(value)) {
    return false;
  }

  if (requireLowercase && !/[a-z]/.test(value)) {
    return false;
  }

  if (requireNumber && !/\d/.test(value)) {
    return false;
  }

  if (requireSymbol && !/[^A-Za-z0-9\s]/.test(value)) {
    return false;
  }

  return true;
}
