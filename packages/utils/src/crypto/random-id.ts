/**
 * Generates a cryptographically strong UUID v4 using Web Crypto API, with an optional prefix.
 * Genera un UUID v4 criptográficamente seguro usando Web Crypto API, con prefijo opcional.
 *
 * @param prefix - Optional namespace prefix. / Prefijo opcional de espacio de nombres.
 * @returns Generated identifier string. / Identificador generado.
 *
 * @example
 * generateRandomId('usr'); // 'usr_550e8400-e29b-41d4-a716-446655440000'
 */
export function generateRandomId(prefix?: string): string {
  const uuid = globalThis.crypto.randomUUID();
  return prefix ? `${prefix}_${uuid}` : uuid;
}
