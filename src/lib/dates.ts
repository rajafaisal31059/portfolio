import type { DateRange, YearMonth } from "@/content/types";

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
] as const;

/**
 * When only the year is known, place the range on a UK academic year
 * (September to July). This only affects where a bar sits on the timeline;
 * the visible labels still show the year alone.
 */
export const YEAR_ONLY_START_MONTH = 9;
export const YEAR_ONLY_END_MONTH = 7;

export function formatYearMonth({ year, month }: YearMonth): string {
  if (month === undefined) return String(year);
  const name = MONTHS[month - 1];
  if (name === undefined) throw new RangeError(`Invalid month ${month} for ${year}`);
  return `${name} ${year}`;
}

export function formatRange({ start, end }: DateRange): string {
  const to = end === "present" ? "now" : formatYearMonth(end);
  return `${formatYearMonth(start)} to ${to}`;
}

/** The current month as a YearMonth. */
export function yearMonthOf(date: Date): Required<YearMonth> {
  return { year: date.getFullYear(), month: date.getMonth() + 1 };
}

/**
 * A point in time as a fractional year, e.g. the start of March 2026 is 2026.1667.
 * `edge` picks the start or the end of the month, so a one-month range has width.
 */
export function toFractionalYear(date: YearMonth, edge: "start" | "end"): number {
  const fallback = edge === "start" ? YEAR_ONLY_START_MONTH : YEAR_ONLY_END_MONTH;
  const month = date.month ?? fallback;
  if (month < 1 || month > 12) throw new RangeError(`Invalid month ${month} for ${date.year}`);
  return date.year + (edge === "start" ? month - 1 : month) / 12;
}
