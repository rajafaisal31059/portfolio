import { describe, expect, it } from "vitest";
import { layoutTimeline, type TimelineEntry } from "./timeline";

const job = (id: string, start: [number, number], end: [number, number] | "present") =>
  ({
    id,
    kind: "work",
    title: id,
    subtitle: "",
    period: {
      start: { year: start[0], month: start[1] },
      end: end === "present" ? "present" : { year: end[0], month: end[1] },
    },
  }) satisfies TimelineEntry;

describe("layoutTimeline", () => {
  it("spans whole calendar years from the earliest start to the year after today", () => {
    const layout = layoutTimeline([job("a", [2020, 1], [2020, 12])], { year: 2021, month: 6 });

    expect(layout.years.map((y) => y.year)).toEqual([2020, 2021]);
    expect(layout.years[0]).toMatchObject({ offset: 0, width: 50 });
    expect(layout.years[1]).toMatchObject({ offset: 50, width: 50 });
  });

  it("converts dates to percentages of the track", () => {
    const layout = layoutTimeline([job("a", [2020, 1], [2020, 12])], { year: 2021, month: 6 });
    const [row] = layout.rows;

    expect(row?.offset).toBe(0);
    expect(row?.width).toBeCloseTo(50);
    expect(layout.now).toBeCloseTo(75);
  });

  it("runs an open entry up to today and marks it as current", () => {
    const layout = layoutTimeline([job("a", [2026, 3], "present")], { year: 2026, month: 11 });
    const [row] = layout.rows;

    expect(row?.current).toBe(true);
    expect(row?.dateLabel).toBe("Mar 2026 to now");
    expect((row?.offset ?? 0) + (row?.width ?? 0)).toBeCloseTo(layout.now);
  });

  it("sorts rows by start date", () => {
    const layout = layoutTimeline(
      [job("later", [2024, 1], [2024, 6]), job("earlier", [2020, 1], [2021, 1])],
      { year: 2025, month: 1 },
    );

    expect(layout.rows.map((r) => r.id)).toEqual(["earlier", "later"]);
  });

  it("rejects an entry that ends before it starts", () => {
    expect(() => layoutTimeline([job("bad", [2024, 6], [2024, 1])], { year: 2025 })).toThrow(
      /ends before it starts/,
    );
  });

  it("rejects an empty list", () => {
    expect(() => layoutTimeline([], { year: 2025 })).toThrow();
  });
});
