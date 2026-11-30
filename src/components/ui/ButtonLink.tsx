import type { AnchorHTMLAttributes, ReactNode } from "react";
import { cx } from "@/lib/css";
import { ArrowUpRight } from "./icons";
import styles from "./ButtonLink.module.css";

interface ButtonLinkProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> {
  href: string;
  variant?: "primary" | "secondary";
  size?: "md" | "lg";
  /** Opens in a new tab and says so to screen readers. */
  external?: boolean;
  children: ReactNode;
}

/** A link styled as a chunky paper button that presses down when clicked. */
export function ButtonLink({
  href,
  variant = "secondary",
  size = "md",
  external = false,
  className,
  children,
  ...rest
}: ButtonLinkProps) {
  return (
    <a
      href={href}
      className={cx(styles.button, styles[variant], styles[size], className)}
      {...(external && { target: "_blank", rel: "noopener noreferrer" })}
      {...rest}
    >
      {children}
      {external && (
        <>
          <ArrowUpRight className={styles.icon} />
          <span className="sr-only"> (opens in a new tab)</span>
        </>
      )}
    </a>
  );
}
