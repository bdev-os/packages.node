import { isLatitude } from './is-latitude.js';
import { isLongitude } from './is-longitude.js';

/**
 * Validates a comma-separated "latitude,longitude" coordinate string.
 * Valida una cadena de coordenadas separadas por coma "latitud,longitud".
 *
 * @param value - Coordinate string. / Cadena de coordenadas.
 * @returns True if valid latitude,longitude pair. / True si es un par válido.
 *
 * @example
 * isCoordinates('10.6427, -71.6125'); // true
 * isCoordinates('95, 200');           // false
 */
export function isCoordinates(value: string): boolean {
  const parts = value.trim().split(',');
  if (parts.length !== 2) {
    return false;
  }

  const [lat, lng] = parts;
  if (!lat || !lng) {
    return false;
  }

  return isLatitude(lat) && isLongitude(lng);
}
