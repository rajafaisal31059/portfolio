import type { Degree } from "./types";

/** Most recent first. Only the years are confirmed, so no months are set. */
export const education: readonly Degree[] = [
  {
    id: "msc-ai",
    degree: "MSc Artificial Intelligence",
    institution: "Royal Holloway, University of London",
    grade: "2:1",
    period: { start: { year: 2024 }, end: { year: 2025 } },
    modules: ["Machine Learning", "Autonomous Intelligent Systems", "Data Analysis"],
  },
  {
    id: "bsc-se",
    degree: "BSc Software Engineering",
    institution: "IQRA University, Islamabad",
    grade: "First class",
    period: { start: { year: 2019 }, end: { year: 2023 } },
  },
];
