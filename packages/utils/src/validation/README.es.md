# Validation (`@bdev-os/utils/validation`)

52 validadores sin dependencias que cubren utilidades para Regex personalizadas, formatos, redes, hashes, colores, banca, seguridad, programación cron, fechas, geolocalización y tipos de datos.

[English](./README.md) | [Español](./README.es.md) · [← Volver a `src`](../README.es.md)

## Utilidades para Regex personalizadas

| Función | Descripción |
| --- | --- |
| `isValidRegex(pattern, flags?)` | Verifica si un patrón compila como un `RegExp` válido. |
| `isRegexFlags(flags)` | Valida banderas de RegExp en JS sin duplicados. |
| `isSafeRegex(pattern)` | Validación heurística contra patrones propensos a ReDoS. |
| `createRegexValidator(pattern, options?)` | Compila un predicado reutilizable desde un regex o texto. |
| `matchesPattern(value, pattern, flags?)` | Evalúa de forma segura una cadena contra un patrón. |
| `matchesAllPatterns(value, patterns, flags?)` | Verifica que coincidan todos los patrones de la lista. |
| `matchesAnyPattern(value, patterns, flags?)` | Verifica que coincida al menos un patrón de la lista. |
| `assertPattern(value, pattern, message?, flags?)` | Devuelve `value` si coincide o lanza un `Error`. |
| `extractRegexMatches(value, pattern, flags?)` | Extrae de forma segura todas las coincidencias. |

## Validadores de formato, red, seguridad y datos

`isEmail`, `isUrl`, `isDataUrl`, `isUuid`, `isJson`, `isEmpty`, `isNumeric`, `isPositiveInteger`, `isBooleanLike`, `isIpv4`, `isIpv6`, `isIp`, `isCidr`, `isDomain`, `isPort`, `isMacAddress`, `isMimeType`, `isSlug`, `isAlpha`, `isAlphanumeric`, `isAscii`, `isLowercase`, `isUppercase`, `isHex`, `isHexColor`, `isRgbColor`, `isHslColor`, `isMd5`, `isSha256`, `isBase64`, `isSemver`, `isJwt`, `isCreditCard`, `isIban`, `isPhoneE164`, `isIsoDate`, `isIsoTimestamp`, `isTime24h`, `isCronExpression`, `isLatitude`, `isLongitude`, `isCoordinates`, `isStrongPassword`.

## Ejemplos con Regex personalizadas

```ts
import {
  createRegexValidator,
  matchesAllPatterns,
  matchesAnyPattern,
  assertPattern,
  extractRegexMatches,
  isRegexFlags,
} from '@bdev-os/utils';

isRegexFlags('gim'); // true

const isOrderCode = createRegexValidator('^ORD-\\d{4,8}$', { trim: true });
isOrderCode(' ORD-2026 '); // true

matchesAllPatterns('Bdev#2026', [/[A-Z]/, /\d{4}/, /[^A-Za-z0-9]/]); // true
matchesAnyPattern('v1.2.3', [/^v\d+\.\d+\.\d+$/, /^release-/]); // true

const code = assertPattern('bdev-01', /^bdev-\d+$/, 'Código inválido');
const tags = extractRegexMatches('Stack: #ts #node #pnpm', '#\\w+');
```
