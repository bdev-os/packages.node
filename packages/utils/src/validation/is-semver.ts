const semverPattern =
  /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)(?:-((?:0|[1-9]\d*|\d*[a-zA-Z-][0-9a-zA-Z-]*)(?:\.(?:0|[1-9]\d*|\d*[a-zA-Z-][0-9a-zA-Z-]*))*))?(?:\+([0-9a-zA-Z-]+(?:\.[0-9a-zA-Z-]+)*))?$/;

/**
 * Validates a Semantic Versioning 2.0.0 string (major.minor.patch with optional pre-release/build).
 * Valida una versión semántica SemVer 2.0.0 (major.minor.patch con pre-release/build opcional).
 *
 * @param value - Version string. / Cadena de versión.
 * @returns True if valid SemVer. / True si es un SemVer válido.
 *
 * @example
 * isSemver('1.2.3-beta.1+build.42'); // true
 * isSemver('v1.2.3');                // false
 */
export function isSemver(value: string): boolean {
  return semverPattern.test(value.trim());
}
