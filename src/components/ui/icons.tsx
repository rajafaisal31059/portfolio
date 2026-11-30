import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

/** Decorative arrow for links that leave the site. The link text carries the meaning. */
export function ArrowUpRight(props: IconProps) {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" focusable="false" {...props}>
      <path
        d="M5 11 11 5M6 5h5v5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
