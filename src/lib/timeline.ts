import type { DateRange, YearMonth } from "@/content/types";
import { formatRange, toFractionalYear } from "./dates";

export type TimelineKind = "education" | "work";

export interface TimelineEntry {
  id: string;
  kind: TimelineKind;
  title: string;
  subtitle: string;
  period: DateRange;
}

export interface TimelineRow extends TimelineEntry {
  /** Left edge of the bar, as a percentage of the track. */
  offset: number;
  /** Width of the bar, as a percentage of the track. */
  width: number;
  dateLabel: string;
  current: boolean;
}

export interface TimelineLayout {
  rows: TimelineRow[];
  /** One entry per calendar year shown on the ruler, with its share of the track. */
  years: { year: number; offset: number; width: number }[];
  /** Position of "now" as a percentage of the track. */
  now: number;
}

/**
 * Lays out entries on a shared time axis that runs from 1 January of the
 * earliest year to 1 January after the latest point (including today), so
 * every year on the ruler is a whole, equal segment.
 */
export function layoutTimeline(
  entries: readonly TimelineEntry[],
  today: YearMonth,
): TimelineLayout {
  if (entries.length === 0) throw new Error("layoutTimeline needs at least one entry");

  const nowPoint = toFractionalYear(today, "end");
  const spans = entries.map((entry) => {
    const start = toFractionalYear(entry.period.start, "start");
    const end =
      entry.period.end === "present" ? nowPoint : toFractionalYear(entry.period.end, "end");
    if (end < start) throw new RangeError(`Entry "${entry.id}" ends before it starts`);
    return { entry, start, end };
  });

  const firstYear = Math.floor(Math.min(...spans.map((s) => s.start)));
  const lastPoint = Math.max(nowPoint, ...spans.map((s) => s.end));
  const endYear = Math.floor(lastPoint) + 1;
  const total = endYear - firstYear;
  const toPercent = (point: number) => ((point - firstYear) / total) * 100;

  const rows = spans
    .toSorted((a, b) => a.start - b.start)
    .map(({ entry, start, end }) => ({
      ...entry,
      offset: toPercent(start),
      width: toPercent(end) - toPercent(start),
      dateLabel: formatRange(entry.period),
      current: entry.period.end === "present",
    }));

  const years = Array.from({ length: total }, (_, i) => ({
    year: firstYear + i,
    offset: (i / total) * 100,
    width: 100 / total,
  }));

  return { rows, years, now: toPercent(nowPoint) };
}
