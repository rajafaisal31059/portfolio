import type { TimelineEntry } from "@/lib/timeline";
import { education } from "./education";
import { experience } from "./experience";

/** Degrees and jobs on one axis, for the "My path so far" chart. */
export const timelineEntries: readonly TimelineEntry[] = [
  ...education.map((degree): TimelineEntry => ({
    id: degree.id,
    kind: "education",
    title: degree.degree,
    subtitle: degree.institution,
    period: degree.period,
  })),
  ...experience.map((role): TimelineEntry => ({
    id: role.id,
    kind: "work",
    title: role.company,
    subtitle: role.title,
    period: role.period,
  })),
];
