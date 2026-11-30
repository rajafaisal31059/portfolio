import type { CSSProperties } from "react";

type ClassValue = string | false | null | undefined;

/** Joins class names, skipping falsy values. */
export function cx(...classes: ClassValue[]): string {
  return classes.filter(Boolean).join(" ");
}

/** Typed inline CSS custom properties, e.g. cssVars({ "--offset": "10%" }). */
export function cssVars(vars: Record<`--${string}`, string | number>): CSSProperties {
  return vars as CSSProperties;
}
