import type { ReactNode } from "react";
import { cx } from "@/lib/css";
import styles from "./Section.module.css";

interface SectionProps {
  id: string;
  title: string;
  intro?: string;
  tone?: "paper" | "green";
  children: ReactNode;
}

/** A page section with its own landmark, heading and background band. */
export function Section({ id, title, intro, tone = "paper", children }: SectionProps) {
  const headingId = `${id}-title`;
  return (
    <section id={id} aria-labelledby={headingId} className={cx(styles.section, styles[tone])}>
      <div className="container">
        <header className={styles.header}>
          <h2 id={headingId} className={styles.title}>
            {title}
          </h2>
          {intro && <p className={styles.intro}>{intro}</p>}
        </header>
        {children}
      </div>
    </section>
  );
}
