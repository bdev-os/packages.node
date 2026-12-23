# Strings (`@bdev-os/utils/strings`)

Utilidades puras para normalización, conversión de formato, recorte y escape HTML de cadenas de texto.

[English](./README.md) | [Español](./README.es.md) · [← Volver a `src`](../README.es.md)

## Contenido

| Función | Descripción |
| --- | --- |
| `slugify(input, separator?)` | Convierte texto a un slug amigable para URLs. |
| `toCamelCase(input)` | Convierte una cadena a `camelCase`. |
| `toKebabCase(input)` | Convierte una cadena a `kebab-case`. |
| `truncateText(input, maxLength, suffix?)` | Recorta texto respetando palabras completas. |
| `escapeHtml(input)` | Escapa caracteres peligrosos de HTML. |

## Ejemplos de uso

```ts
import {
  slugify,
  toCamelCase,
  toKebabCase,
  truncateText,
  escapeHtml,
} from '@bdev-os/utils';

slugify('Guía de TypeScript 2026!');
toCamelCase('user-profile_name');
toKebabCase('XMLHttpRequest');
truncateText('Reusable TypeScript utilities for Node.js', 24);
escapeHtml('<a href="[https://example.com](https://example.com)">Click</a>');
```
