import type { AnchorHTMLAttributes, ReactNode } from "react";
import { cx } from "@/lib/css";
import { ArrowUpRight, DownloadIcon } from "./icons";
import styles from "./Button.module.css";

interface ButtonLinkProps extends Omit<
  AnchorHTMLAttributes<HTMLAnchorElement>,
  "href" | "download"
> {
  href: string;
  variant?: "primary" | "secondary";
  size?: "md" | "lg";
  /** Opens in a new tab and says so to screen readers. */
  external?: boolean;
  /** Downloads the file under this name instead of opening it. */
  download?: string;
  children: ReactNode;
}

/** A link styled as a chunky paper button that presses down when clicked. */
export function ButtonLink({
  href,
  variant = "secondary",
  size = "md",
  external = false,
  download,
  className,
  children,
  ...rest
}: ButtonLinkProps) {
  return (
    <a
      href={href}
      className={cx(styles.button, styles[variant], styles[size], className)}
      download={download}
      {...(external && { target: "_blank", rel: "noopener noreferrer" })}
      {...rest}
    >
      {download && <DownloadIcon className={styles.icon} />}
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
