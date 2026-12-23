/**
 * Serializes a plain record into a URL query string, skipping null and undefined values.
 * Serializa un objeto plano en un query string de URL, omitiendo valores null y undefined.
 *
 * @param params - Key-value map of query parameters. / Mapa clave-valor de parámetros.
 * @returns Query string starting with '?' or empty string. / Query string con '?' o cadena vacía.
 *
 * @example
 * buildQueryString({ page: 1, tag: ['ts', 'node'], empty: undefined });
 * // '?page=1&tag=ts&tag=node'
 */
export function buildQueryString(
  params: Record<string, string | number | boolean | null | undefined | ReadonlyArray<string | number | boolean>>
): string {
  const searchParams = new URLSearchParams();

  for (const [key, value] of Object.entries(params)) {
    if (value === null || value === undefined) {
      continue;
    }

    if (Array.isArray(value)) {
      for (const item of value) {
        searchParams.append(key, String(item));
      }
    } else {
      searchParams.append(key, String(value));
    }
  }

  const serialized = searchParams.toString();
  return serialized ? `?${serialized}` : '';
}
