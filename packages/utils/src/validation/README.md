# Validation (`@bdev-os/utils/validation`)

52 zero-dependency validators covering custom Regex builders/matchers, formats, networking, hashes, colors, banking, security, scheduling, dates, geolocation, and data types.

[English](./README.md) | [Español](./README.es.md) · [← Back to `src`](../README.md)

## Custom Regex Utilities

| Function | Description |
| --- | --- |
| `isValidRegex(pattern, flags?)` | Checks whether a pattern compiles as a valid `RegExp`. |
| `isRegexFlags(flags)` | Validates a JavaScript RegExp flags string with no duplicates. |
| `isSafeRegex(pattern)` | Heuristic check for common ReDoS-prone patterns. |
| `createRegexValidator(pattern, options?)` | Compiles a reusable predicate from a user regex or pattern string. |
| `matchesPattern(value, pattern, flags?)` | Safely tests a string against a single `RegExp` or pattern string. |
| `matchesAllPatterns(value, patterns, flags?)` | Checks that every pattern in a list matches. |
| `matchesAnyPattern(value, patterns, flags?)` | Checks that at least one pattern in a list matches. |
| `assertPattern(value, pattern, message?, flags?)` | Returns `value` if it matches or throws an `Error`. |
| `extractRegexMatches(value, pattern, flags?)` | Safely extracts all matching substrings. |

## Format, Network, Security & Data Validators

`isEmail`, `isUrl`, `isDataUrl`, `isUuid`, `isJson`, `isEmpty`, `isNumeric`, `isPositiveInteger`, `isBooleanLike`, `isIpv4`, `isIpv6`, `isIp`, `isCidr`, `isDomain`, `isPort`, `isMacAddress`, `isMimeType`, `isSlug`, `isAlpha`, `isAlphanumeric`, `isAscii`, `isLowercase`, `isUppercase`, `isHex`, `isHexColor`, `isRgbColor`, `isHslColor`, `isMd5`, `isSha256`, `isBase64`, `isSemver`, `isJwt`, `isCreditCard`, `isIban`, `isPhoneE164`, `isIsoDate`, `isIsoTimestamp`, `isTime24h`, `isCronExpression`, `isLatitude`, `isLongitude`, `isCoordinates`, `isStrongPassword`.

## Custom Regex Usage Examples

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

const code = assertPattern('bdev-01', /^bdev-\d+$/, 'Invalid code');
const tags = extractRegexMatches('Stack: #ts #node #pnpm', '#\\w+');
```
