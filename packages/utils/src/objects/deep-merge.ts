import { isPlainObject } from './is-plain-object.js';

/**
 * Recursively merges plain objects while protecting against prototype pollution.
 * Fusiona objetos planos recursivamente protegiendo contra contaminación de prototipo.
 *
 * @template T - Target object type. / Tipo del objeto destino.
 * @param target - Base object. / Objeto base.
 * @param sources - Objects to merge into target. / Objetos a fusionar en el destino.
 * @returns New merged object. / Nuevo objeto fusionado.
 *
 * @example
 * deepMerge({ a: 1, nested: { x: 10 } }, { nested: { y: 20 } });
 */
export function deepMerge<T extends Record<string, unknown>>(
  target: T,
  ...sources: Array<Partial<Record<string, unknown>>>
): T {
  const result: Record<string, unknown> = { ...target };

  for (const source of sources) {
    if (!isPlainObject(source)) {
      continue;
    }

    for (const [key, sourceValue] of Object.entries(source)) {
      if (key === '__proto__' || key === 'constructor' || key === 'prototype') {
        continue;
      }

      const targetValue = result[key];

      if (isPlainObject(targetValue) && isPlainObject(sourceValue)) {
        result[key] = deepMerge(targetValue, sourceValue);
      } else {
        result[key] = sourceValue;
      }
    }
  }

  return result as T;
}
