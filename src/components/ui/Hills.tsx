import { cx } from "@/lib/css";
import styles from "./Hills.module.css";

interface HillsProps {
  /** "down" leads from paper into a green band; "up" leads from green back to paper. */
  direction: "down" | "up";
}

/** Rolling paper hills that join two background bands, as on papercue's home screen. */
export function Hills({ direction }: HillsProps) {
  return (
    <svg
      className={cx(styles.hills, styles[direction])}
      viewBox="0 0 1440 120"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      {direction === "down" ? (
        <>
          <path
            d="M0 70C220 8 420 4 640 46S1060 112 1440 30V120H0Z"
            fill="var(--color-hill-light)"
          />
          <path
            d="M0 104C260 58 520 66 780 92S1220 80 1440 88V120H0Z"
            fill="var(--color-hill-dark)"
          />
        </>
      ) : (
        <path d="M0 64C300 116 620 112 900 78S1300 30 1440 56V120H0Z" fill="var(--color-paper)" />
      )}
    </svg>
  );
}
