import { describe, expect, it } from "vitest";
import { formatRange, formatYearMonth, toFractionalYear, yearMonthOf } from "./dates";

describe("formatYearMonth", () => {
  it("shows the month when it is known", () => {
    expect(formatYearMonth({ year: 2026, month: 3 })).toBe("Mar 2026");
  });

  it("shows only the year when the month is unknown", () => {
    expect(formatYearMonth({ year: 2019 })).toBe("2019");
  });

  it("rejects an invalid month", () => {
    expect(() => formatYearMonth({ year: 2026, month: 13 })).toThrow(RangeError);
  });
});

describe("formatRange", () => {
  it("formats a closed range", () => {
    expect(formatRange({ start: { year: 2023, month: 12 }, end: { year: 2024, month: 12 } })).toBe(
      "Dec 2023 to Dec 2024",
    );
  });

  it("formats an open range as running to now", () => {
    expect(formatRange({ start: { year: 2026, month: 3 }, end: "present" })).toBe(
      "Mar 2026 to now",
    );
  });
});

describe("toFractionalYear", () => {
  it("places the start of a month at its first day", () => {
    expect(toFractionalYear({ year: 2026, month: 1 }, "start")).toBe(2026);
    expect(toFractionalYear({ year: 2026, month: 7 }, "start")).toBe(2026.5);
  });

  it("places the end of a month at the start of the next", () => {
    expect(toFractionalYear({ year: 2026, month: 12 }, "end")).toBe(2027);
  });

  it("falls back to the UK academic year when only the year is known", () => {
    expect(toFractionalYear({ year: 2019 }, "start")).toBeCloseTo(2019 + 8 / 12);
    expect(toFractionalYear({ year: 2023 }, "end")).toBeCloseTo(2023 + 7 / 12);
  });
});

describe("yearMonthOf", () => {
  it("converts JavaScript's zero-based month", () => {
    expect(yearMonthOf(new Date(2026, 10, 30))).toEqual({ year: 2026, month: 11 });
  });
});
