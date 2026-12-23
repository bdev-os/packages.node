const htmlEscapeMap: Record<string, string> = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
};

/**
 * Escapes special HTML characters to prevent XSS injection.
 * Escapa caracteres especiales de HTML para prevenir inyecciones XSS.
 *
 * @param input - Raw string that may contain HTML. / Cadena sin procesar que puede contener HTML.
 * @returns Escaped HTML-safe string. / Cadena segura con entidades HTML escapadas.
 *
 * @example
 * escapeHtml('<script>alert("xss")</script>');
 */
export function escapeHtml(input: string): string {
  return input.replace(/[&<>"']/g, (character) => htmlEscapeMap[character] ?? character);
}
