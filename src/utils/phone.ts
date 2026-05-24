export const PHONE_INPUT_PREFIX = "+7 ";
export const PHONE_INPUT_MAX_LENGTH = 16;

const NATIONAL_PHONE_LENGTH = 10;

const getDigits = (value: string) => value.replace(/\D/g, "");

const getNationalDigits = (value: string) => {
  const digits = getDigits(value);
  const trimmedValue = value.trim();
  const hasVisibleCountryCode = trimmedValue.startsWith("+7") || trimmedValue.startsWith("7 ");

  if ((hasVisibleCountryCode || digits.length > NATIONAL_PHONE_LENGTH) && /^[78]/.test(digits)) {
    return digits.slice(1, NATIONAL_PHONE_LENGTH + 1);
  }

  return digits.slice(0, NATIONAL_PHONE_LENGTH);
};

export const formatPhoneInput = (value: string) => {
  const nationalDigits = getNationalDigits(value);
  const first = nationalDigits.slice(0, 3);
  const second = nationalDigits.slice(3, 6);
  const third = nationalDigits.slice(6, 8);
  const fourth = nationalDigits.slice(8, 10);
  const groups = [first, second, third, fourth].filter(Boolean);

  return `${PHONE_INPUT_PREFIX}${groups.join(" ")}`;
};

export const normalizePhone = (value: string) => `7${getNationalDigits(value)}`;

export const isValidPhone = (value: string) => {
  const nationalDigits = getNationalDigits(value);

  return nationalDigits.length === NATIONAL_PHONE_LENGTH && /^[1-9]\d{9}$/.test(nationalDigits);
};
