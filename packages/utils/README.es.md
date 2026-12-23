# `@bdev-os/utils`

Colección de **78 utilidades en TypeScript sin dependencias externas**, con compilación dual `ESM`/`CJS` y definiciones `.d.ts`.

[English](./README.md) | [Español](./README.es.md)

## Instalación

```bash
pnpm add @bdev-os/utils
pnpm add @bdev-os/utils --workspace
```

## Uso rápido

```ts
import {
  slugify,
  chunkArray,
  deepMerge,
  retryAsync,
  withTimeout,
  mapConcurrent,
  fetchJson,
  buildQueryString,
  createRegexValidator,
  isEmail,
  isUuid,
  clampNumber,
  generateRandomId,
} from '@bdev-os/utils';

const slug = slugify('Hola Mundo 2026!');
const chunks = chunkArray([1, 2, 3, 4, 5], 2);
const config = deepMerge({ retries: 3 }, { retries: 5 });
const validEmail = isEmail('dev@braco.dev');
const validId = isUuid(generateRandomId());
const bounded = clampNumber(150, 0, 100);

const isOrderCode = createRegexValidator('^ORD-\\d{4,8}$', { trim: true });
isOrderCode(' ORD-2026 ');

const query = buildQueryString({ page: 1, limit: 20 });
const users = await withTimeout(
  retryAsync(() => fetchJson(`[https://api.example.com/users$](https://api.example.com/users$){query}`)),
  5000
);

const processed = await mapConcurrent([1, 2, 3], 2, async (n) => n * 10);
```

## Módulos y exportaciones (78 utilidades)

Consulta el resumen completo en [`src/README.es.md`](./src/README.es.md):

- [Strings](./src/strings/README.es.md) (5) — `slugify`, `toCamelCase`, `toKebabCase`, `truncateText`, `escapeHtml`
- [Arrays](./src/arrays/README.es.md) (4) — `chunkArray`, `uniqueBy`, `groupBy`, `flattenDeep`
- [Objects](./src/objects/README.es.md) (5) — `isPlainObject`, `deepClone`, `deepMerge`, `pickKeys`, `omitKeys`
- [Async](./src/async/README.es.md) (7) — `sleep`, `retryAsync`, `withTimeout`, `mapConcurrent`, `partitionSettled`, `debounce`, `throttle`
- [Fetch](./src/fetch/README.es.md) (3) — `buildQueryString`, `fetchWithTimeout`, `fetchJson`, `HttpResponseError`
- [Validation](./src/validation/README.es.md) (52) — `isEmail`, `isUrl`, `isDataUrl`, `isUuid`, `isJson`, `isEmpty`, `isNumeric`, `isPositiveInteger`, `isBooleanLike`, `isIpv4`, `isIpv6`, `isIp`, `isCidr`, `isDomain`, `isPort`, `isMacAddress`, `isMimeType`, `isSlug`, `isAlpha`, `isAlphanumeric`, `isAscii`, `isLowercase`, `isUppercase`, `isHex`, `isHexColor`, `isRgbColor`, `isHslColor`, `isMd5`, `isSha256`, `isBase64`, `isSemver`, `isJwt`, `isCreditCard`, `isIban`, `isPhoneE164`, `isIsoDate`, `isIsoTimestamp`, `isTime24h`, `isCronExpression`, `isLatitude`, `isLongitude`, `isCoordinates`, `isStrongPassword`, `isValidRegex`, `isRegexFlags`, `isSafeRegex`, `createRegexValidator`, `matchesPattern`, `matchesAllPatterns`, `matchesAnyPattern`, `assertPattern`, `extractRegexMatches`
- [Numbers](./src/numbers/README.es.md) (1) — `clampNumber`
- [Crypto](./src/crypto/README.es.md) (1) — `generateRandomId`

## Scripts

```bash
pnpm --filter @bdev-os/utils build
pnpm --filter @bdev-os/utils test
pnpm --filter @bdev-os/utils lint
```
