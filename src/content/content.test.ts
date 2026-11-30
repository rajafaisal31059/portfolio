import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { education } from "./education";
import { experience } from "./experience";
import { profile } from "./profile";
import { featuredProject, projects } from "./projects";
import { skills } from "./skills";
import { toFractionalYear } from "@/lib/dates";

/** Every string reachable from a value, so style rules cover all copy. */
function collectStrings(value: unknown): string[] {
  if (typeof value === "string") return [value];
  if (Array.isArray(value)) return value.flatMap(collectStrings);
  if (value && typeof value === "object") return Object.values(value).flatMap(collectStrings);
  return [];
}

const allCopy = collectStrings({
  profile,
  experience,
  education,
  featuredProject,
  projects,
  skills,
});

describe("content style guide", () => {
  it("has no em or en dashes", () => {
    const offenders = allCopy.filter((s) => /[–—]/.test(s));
    expect(offenders).toEqual([]);
  });

  it("avoids buzzwords", () => {
    const banned =
      /\b(passionate|cutting-edge|leverag\w*|seamless\w*|robust|innovative|synerg\w*)\b/i;
    const offenders = allCopy.filter((s) => banned.test(s));
    expect(offenders).toEqual([]);
  });
});

describe("content integrity", () => {
  it("links only to https URLs", () => {
    const urls = allCopy.filter((s) => /^[a-z]+:\/\//i.test(s));
    expect(urls.length).toBeGreaterThan(0);
    for (const url of urls) expect(url).toMatch(/^https:\/\//);
  });

  it("lists experience most recent first", () => {
    const starts = experience.map((role) => toFractionalYear(role.period.start, "start"));
    expect(starts).toEqual(starts.toSorted((a, b) => b - a));
  });

  it("lists education most recent first", () => {
    const starts = education.map((degree) => toFractionalYear(degree.period.start, "start"));
    expect(starts).toEqual(starts.toSorted((a, b) => b - a));
  });

  it("gives every project a stack and a unique slug", () => {
    const all = [featuredProject, ...projects];
    for (const project of all) expect(project.stack.length).toBeGreaterThan(0);
    expect(new Set(all.map((p) => p.slug)).size).toBe(all.length);
  });

  it("links the CV to a file that ships with the site", () => {
    const file = join(process.cwd(), "public", profile.cv.href);
    expect(existsSync(file), `missing ${file}`).toBe(true);
    expect(profile.cv.href).toMatch(/\.pdf$/);
  });

  it("has a valid-looking email address", () => {
    expect(profile.email).toMatch(/^[^\s@]+@[^\s@]+\.[^\s@]+$/);
  });

  it("has no empty skill groups", () => {
    for (const group of skills) expect(group.items.length).toBeGreaterThan(0);
  });
});
