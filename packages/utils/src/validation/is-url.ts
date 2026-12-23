/**
 * Validates a URL string using the native URL parser and allowed protocols.
 * Valida una URL usando el parser nativo URL y una lista de protocolos permitidos.
 *
 * @param value - URL string to validate. / Cadena URL a validar.
 * @param allowedProtocols - Permitted protocols (default: ['http:', 'https:']). / Protocolos permitidos (por defecto: ['http:', 'https:']).
 * @returns True if valid URL with an allowed protocol. / True si es válida y usa un protocolo permitido.
 *
 * @example
 * isUrl('https://os.braco.dev');             // true
 * isUrl('javascript:alert(1)');              // false
 */
export function isUrl(
  value: string,
  allowedProtocols: readonly string[] = ['http:', 'https:']
): boolean {
  try {
    const parsedUrl = new URL(value);
    return allowedProtocols.includes(parsedUrl.protocol);
  } catch {
    return false;
  }
}
