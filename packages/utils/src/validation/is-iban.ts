const ibanFormatPattern = /^[A-Z]{2}\d{2}[A-Z0-9]{11,30}$/;

/**
 * Validates an International Bank Account Number (IBAN) using format and mod-97 checksum.
 * Valida un número de cuenta bancaria internacional (IBAN) mediante formato y suma de control mod-97.
 *
 * @param value - IBAN string (spaces allowed). / Cadena IBAN (admite espacios).
 * @returns True if valid IBAN checksum. / True si el IBAN es válido.
 *
 * @example
 * isIban('DE89 3704 0044 0532 0130 00'); // true
 * isIban('DE00 3704 0044 0532 0130 00'); // false
 */
export function isIban(value: string): boolean {
  const normalized = value.replace(/\s+/g, '').toUpperCase();
  if (!ibanFormatPattern.test(normalized)) {
    return false;
  }

  const rearranged = `${normalized.slice(4)}${normalized.slice(0, 4)}`;
  const numeric = rearranged.replace(/[A-Z]/g, (letter) => String(letter.charCodeAt(0) - 55));

  let remainder = 0;
  for (let index = 0; index < numeric.length; index += 1) {
    remainder = (remainder * 10 + Number(numeric[index])) % 97;
  }

  return remainder === 1;
}
