/**
 * Shapes for everything the site says about me. Components only render these;
 * all copy lives in src/content so it can be reviewed (and tested) in one place.
 */

/** A calendar month. `month` is 1 to 12 and is omitted when only the year is known. */
export interface YearMonth {
  year: number;
  month?: number;
}

export interface DateRange {
  start: YearMonth;
  end: YearMonth | "present";
}

export interface ExternalLink {
  label: string;
  href: string;
}

export interface Stat {
  value: string;
  label: string;
}

export interface ClientProject {
  name: string;
  region: string;
  summary: string;
}

export interface Role {
  id: string;
  title: string;
  company: string;
  location: string;
  period: DateRange;
  /** One-line summary used by the career timeline. */
  focus: string;
  highlights: readonly string[];
  results?: readonly Stat[];
  clients?: readonly ClientProject[];
}

export interface Degree {
  id: string;
  degree: string;
  institution: string;
  grade: string;
  period: DateRange;
  modules?: readonly string[];
}

export interface Project {
  slug: string;
  name: string;
  summary: string;
  stack: readonly string[];
  repo?: string;
}

export interface FeaturedProject extends Project {
  status: string;
  highlights: readonly string[];
}

export interface SkillGroup {
  name: string;
  items: readonly string[];
}
