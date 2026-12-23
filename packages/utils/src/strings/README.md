# Strings (`@bdev-os/utils/strings`)

Pure utilities for string normalization, case conversion, truncation, and HTML escaping.

[English](./README.md) | [Español](./README.es.md) · [← Back to `src`](../README.md)

## Contents

| Function | Description |
| --- | --- |
| `slugify(input, separator?)` | Converts text to a URL-friendly slug. |
| `toCamelCase(input)` | Converts a string to `camelCase`. |
| `toKebabCase(input)` | Converts a string to `kebab-case`. |
| `truncateText(input, maxLength, suffix?)` | Truncates text respecting word boundaries. |
| `escapeHtml(input)` | Escapes unsafe HTML characters. |

## Usage Examples

```ts
import {
  slugify,
  toCamelCase,
  toKebabCase,
  truncateText,
  escapeHtml,
} from '@bdev-os/utils';

slugify('TypeScript Guide 2026!');
toCamelCase('user-profile_name');
toKebabCase('XMLHttpRequest');
truncateText('Reusable TypeScript utilities for Node.js', 24);
escapeHtml('<a href="[https://example.com](https://example.com)">Click</a>');
```
