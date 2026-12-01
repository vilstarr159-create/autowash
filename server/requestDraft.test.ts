import { describe, expect, it } from "vitest";
import {
  formatDraft,
  localToday,
  type RequestDraft,
  validateDraft,
} from "../client/src/lib/requestDraft";

const allowedServiceIds = ["wash", "repair"] as const;
const today = "2026-12-01";

function draft(overrides: Partial<RequestDraft> = {}): RequestDraft {
  return {
    name: "Мария Иванова",
    phone: "+359 888 123 456",
    service: "wash",
    vehicle: "car",
    date: "2026-12-02",
    time: "10:30",
    note: "Моля, обърнете внимание на предната броня.",
    ...overrides,
  };
}

describe("validateDraft", () => {
  it("accepts a complete draft with allowed values", () => {
    expect(validateDraft(draft(), allowedServiceIds, today)).toEqual({});
  });

  it("enforces trimmed name length from 2 through 80 characters", () => {
    expect(
      validateDraft(draft({ name: " AB " }), allowedServiceIds, today)
    ).not.toHaveProperty("name");
    expect(
      validateDraft(draft({ name: "A" }), allowedServiceIds, today)
    ).toHaveProperty("name");
    expect(
      validateDraft(draft({ name: "A".repeat(80) }), allowedServiceIds, today)
    ).not.toHaveProperty("name");
    expect(
      validateDraft(draft({ name: "A".repeat(81) }), allowedServiceIds, today)
    ).toHaveProperty("name");
    expect(
      validateDraft(draft({ name: "   " }), allowedServiceIds, today)
    ).toHaveProperty("name");
  });

  it("allows an empty phone but accepts only 7 to 15 digits with permitted separators", () => {
    expect(
      validateDraft(draft({ phone: "" }), allowedServiceIds, today)
    ).not.toHaveProperty("phone");
    expect(
      validateDraft(
        draft({ phone: "  (123) 456-7  " }),
        allowedServiceIds,
        today
      )
    ).not.toHaveProperty("phone");
    expect(
      validateDraft(
        draft({ phone: "+359 888 123 456" }),
        allowedServiceIds,
        today
      )
    ).not.toHaveProperty("phone");
    expect(
      validateDraft(draft({ phone: "123456" }), allowedServiceIds, today)
    ).toHaveProperty("phone");
    expect(
      validateDraft(
        draft({ phone: "1234567890123456" }),
        allowedServiceIds,
        today
      )
    ).toHaveProperty("phone");
    expect(
      validateDraft(draft({ phone: "0888-ABC-123" }), allowedServiceIds, today)
    ).toHaveProperty("phone");
    expect(
      validateDraft(draft({ phone: "123+456789" }), allowedServiceIds, today)
    ).toHaveProperty("phone");
  });

  it("requires a service id from the supplied catalog and a supported vehicle kind", () => {
    expect(
      validateDraft(
        draft({ service: "not-in-catalog" }),
        allowedServiceIds,
        today
      )
    ).toHaveProperty("service");
    expect(
      validateDraft(draft({ service: "repair" }), allowedServiceIds, today)
    ).not.toHaveProperty("service");
    expect(
      validateDraft(draft({ vehicle: "truck" }), allowedServiceIds, today)
    ).toHaveProperty("vehicle");
    expect(
      validateDraft(draft({ vehicle: "suv" }), allowedServiceIds, today)
    ).not.toHaveProperty("vehicle");
  });

  it("accepts optional dates only when they are strict valid calendar dates on or after today", () => {
    expect(
      validateDraft(draft({ date: "" }), allowedServiceIds, today)
    ).not.toHaveProperty("date");
    expect(
      validateDraft(draft({ date: "2026-12-01" }), allowedServiceIds, today)
    ).not.toHaveProperty("date");
    expect(
      validateDraft(draft({ date: "2026-12-02" }), allowedServiceIds, today)
    ).not.toHaveProperty("date");
    expect(
      validateDraft(draft({ date: "2026-11-30" }), allowedServiceIds, today)
    ).toHaveProperty("date");
    expect(
      validateDraft(draft({ date: "2026-2-02" }), allowedServiceIds, today)
    ).toHaveProperty("date");
    expect(
      validateDraft(draft({ date: "2026-11-31" }), allowedServiceIds, today)
    ).toHaveProperty("date");
    expect(
      validateDraft(
        draft({ date: "2023-02-29" }),
        allowedServiceIds,
        "2023-02-28"
      )
    ).toHaveProperty("date");
    expect(
      validateDraft(
        draft({ date: "2024-02-29" }),
        allowedServiceIds,
        "2024-02-28"
      )
    ).not.toHaveProperty("date");
    expect(
      validateDraft(
        draft({ date: "2024-02-30" }),
        allowedServiceIds,
        "2024-02-28"
      )
    ).toHaveProperty("date");
  });

  it("accepts optional times only in exact HH:mm range", () => {
    expect(
      validateDraft(draft({ time: "" }), allowedServiceIds, today)
    ).not.toHaveProperty("time");
    expect(
      validateDraft(draft({ time: "00:00" }), allowedServiceIds, today)
    ).not.toHaveProperty("time");
    expect(
      validateDraft(draft({ time: "23:59" }), allowedServiceIds, today)
    ).not.toHaveProperty("time");
    expect(
      validateDraft(draft({ time: "9:00" }), allowedServiceIds, today)
    ).toHaveProperty("time");
    expect(
      validateDraft(draft({ time: "24:00" }), allowedServiceIds, today)
    ).toHaveProperty("time");
    expect(
      validateDraft(draft({ time: "12:60" }), allowedServiceIds, today)
    ).toHaveProperty("time");
    expect(
      validateDraft(draft({ time: "12:30 " }), allowedServiceIds, today)
    ).toHaveProperty("time");
  });

  it("limits notes to 1000 characters", () => {
    expect(
      validateDraft(draft({ note: "" }), allowedServiceIds, today)
    ).not.toHaveProperty("note");
    expect(
      validateDraft(draft({ note: "N".repeat(1000) }), allowedServiceIds, today)
    ).not.toHaveProperty("note");
    expect(
      validateDraft(draft({ note: "N".repeat(1001) }), allowedServiceIds, today)
    ).toHaveProperty("note");
  });
});

describe("formatDraft", () => {
  it("renders Bulgarian labels and user data without implying sending or confirmation", () => {
    const formatted = formatDraft(
      draft({ phone: "+359 888 123 456", note: "Има драскотина отляво." }),
      "Пълно вътрешно почистване",
      "Лек автомобил"
    );

    expect(formatted).toContain("ЛОКАЛНА ЧЕРНОВА — НЕ Е ИЗПРАТЕНА");
    expect(formatted).toContain("Това не е потвърден час.");
    expect(formatted).toContain("Мария Иванова");
    expect(formatted).toContain("+359 888 123 456");
    expect(formatted).toContain("Пълно вътрешно почистване");
    expect(formatted).toContain("Лек автомобил");
    expect(formatted).toContain("2026-12-02");
    expect(formatted).toContain("10:30");
    expect(formatted).toContain("Има драскотина отляво.");
    expect(formatted).not.toMatch(/получихме|получена|приета/i);
  });

  it("marks optional blank preferences as За уточняване", () => {
    const formatted = formatDraft(
      draft({ phone: "", date: "", time: "", note: "" }),
      "Почистване",
      "SUV"
    );

    expect(formatted).toContain("Телефон: За уточняване");
    expect(formatted).toContain("Дата: За уточняване");
    expect(formatted).toContain("Час: За уточняване");
    expect(formatted).toContain("Бележка: За уточняване");
  });
});

describe("localToday", () => {
  it("formats the supplied Date from local date parts rather than its UTC ISO date", () => {
    const dateWithDifferentLocalParts = {
      getFullYear: () => 2024,
      getMonth: () => 1,
      getDate: () => 29,
    } as unknown as Date;

    expect(localToday(dateWithDifferentLocalParts)).toBe("2024-02-29");
  });
});
