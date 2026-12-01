export type RequestDraft = {
  name: string;
  phone: string;
  service: string;
  vehicle: string;
  date: string;
  time: string;
  note: string;
};

export type DraftErrors = Partial<Record<keyof RequestDraft, string>>;

const VEHICLE_IDS = ["car", "suv", "van"] as const;
const UNKNOWN_PREFERENCE = "За уточняване";

function characterCount(value: string): number {
  return Array.from(value).length;
}

function isValidCalendarDate(value: string): boolean {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) return false;

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  if (month < 1 || month > 12) return false;

  const isLeapYear = year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0);
  const daysInMonth = [
    31,
    isLeapYear ? 29 : 28,
    31,
    30,
    31,
    30,
    31,
    31,
    30,
    31,
    30,
    31,
  ][month - 1];
  return day >= 1 && day <= daysInMonth;
}

function isValidPhone(value: string): boolean {
  const trimmed = value.trim();
  if (trimmed === "") return true;
  if (!/^[+\d\s()-]+$/.test(trimmed)) return false;

  const digits = trimmed.replace(/\D/g, "");
  const plusCount = (trimmed.match(/\+/g) ?? []).length;
  return (
    digits.length >= 7 &&
    digits.length <= 15 &&
    plusCount <= 1 &&
    (plusCount === 0 || trimmed.startsWith("+"))
  );
}

function optionalPreference(value: string): string {
  return value.trim() === "" ? UNKNOWN_PREFERENCE : value;
}

export function validateDraft(
  draft: RequestDraft,
  allowedServiceIds: readonly string[],
  today: string
): DraftErrors {
  const errors: DraftErrors = {};

  const trimmedName = draft.name.trim();
  if (characterCount(trimmedName) < 2 || characterCount(trimmedName) > 80) {
    errors.name = "Името трябва да е между 2 и 80 знака.";
  }

  if (!isValidPhone(draft.phone)) {
    errors.phone =
      "Телефонът трябва да съдържа 7–15 цифри и само разрешени разделители.";
  }

  if (!allowedServiceIds.includes(draft.service)) {
    errors.service = "Изберете услуга от каталога.";
  }

  if (!(VEHICLE_IDS as readonly string[]).includes(draft.vehicle)) {
    errors.vehicle = "Изберете валиден тип автомобил.";
  }

  if (
    draft.date !== "" &&
    (!isValidCalendarDate(draft.date) || draft.date < today)
  ) {
    errors.date = "Изберете валидна дата, която не е преди днешната.";
  }

  if (draft.time !== "" && !/^([01]\d|2[0-3]):[0-5]\d$/.test(draft.time)) {
    errors.time = "Часът трябва да е във формат HH:mm.";
  }

  if (characterCount(draft.note) > 1000) {
    errors.note = "Бележката може да съдържа най-много 1000 знака.";
  }

  return errors;
}

export function formatDraft(
  draft: RequestDraft,
  serviceLabel: string,
  vehicleLabel: string
): string {
  return [
    "ЛОКАЛНА ЧЕРНОВА — НЕ Е ИЗПРАТЕНА",
    "",
    "Това е само локална чернова. Нищо не е изпратено.",
    "Това не е потвърден час.",
    "",
    `Име: ${draft.name}`,
    `Телефон: ${optionalPreference(draft.phone)}`,
    `Услуга: ${serviceLabel}`,
    `Автомобил: ${vehicleLabel}`,
    `Дата: ${optionalPreference(draft.date)}`,
    `Час: ${optionalPreference(draft.time)}`,
    `Бележка: ${optionalPreference(draft.note)}`,
  ].join("\n");
}

export function localToday(date: Date = new Date()): string {
  const pad = (part: number): string => String(part).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}
