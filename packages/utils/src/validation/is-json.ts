/**
 * Checks whether a string contains valid JSON syntax.
 * Verifica si una cadena contiene sintaxis JSON válida.
 *
 * @param value - Raw string to parse. / Cadena a evaluar.
 * @returns True if valid JSON. / True si es JSON válido.
 *
 * @example
 * isJson('{"ok":true}'); // true
 * isJson('{broken}');    // false
 */
export function isJson(value: string): boolean {
  try {
    JSON.parse(value);
    return true;
  } catch {
    return false;
  }
}
