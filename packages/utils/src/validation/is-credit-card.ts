/**
 * Validates a payment card number using digits length (13-19) and the Luhn checksum algorithm.
 * Valida un número de tarjeta usando longitud de dígitos (13-19) y el algoritmo de Luhn.
 *
 * @param value - Card number string (spaces and hyphens allowed). / Número de tarjeta (acepta espacios y guiones).
 * @returns True if checksum passes. / True si supera la verificación de Luhn.
 *
 * @example
 * isCreditCard('4532 0151 1283 0366'); // true
 * isCreditCard('1234-5678-9012-3456'); // false
 */
export function isCreditCard(value: string): boolean {
  const digits = value.replace(/[\s-]/g, '');
  if (!/^\d{13,19}$/.test(digits)) {
    return false;
  }

  let sum = 0;
  let shouldDouble = false;

  for (let index = digits.length - 1; index >= 0; index -= 1) {
    let digit = Number(digits[index]);

    if (shouldDouble) {
      digit *= 2;
      if (digit > 9) {
        digit -= 9;
      }
    }

    sum += digit;
    shouldDouble = !shouldDouble;
  }

  return sum % 10 === 0;
}
