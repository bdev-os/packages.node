const e164Pattern = /^\+[1-9]\d{6,14}$/;

/**
 * Validates an international phone number in strict E.164 format (+countrycode and 7-15 digits total).
 * Valida un número telefónico internacional en formato estricto E.164.
 *
 * @param value - Phone number string. / Número telefónico.
 * @returns True if valid E.164 phone number. / True si es un teléfono E.164 válido.
 *
 * @example
 * isPhoneE164('+584141234567'); // true
 * isPhoneE164('04141234567');   // false
 */
export function isPhoneE164(value: string): boolean {
  return e164Pattern.test(value.trim());
}
