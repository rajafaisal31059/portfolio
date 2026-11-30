import { cssVars, cx } from "@/lib/css";
import { yearMonthOf } from "@/lib/dates";
import { buildDate } from "@/lib/site";
import { layoutTimeline } from "@/lib/timeline";
import { timelineEntries } from "@/content/timeline";
import { PaperCard } from "@/components/ui/PaperCard";
import styles from "./CareerTimeline.module.css";

const percent = (value: number) => `${value.toFixed(3)}%`;

/**
 * Degrees and jobs as paper strips on a shared year ruler, with a pin at today.
 * The list underneath is real text, so it reads in order without the chart.
 */
export function CareerTimeline() {
  const { rows, years, now } = layoutTimeline(timelineEntries, yearMonthOf(buildDate));
  const firstYear = years[0]?.year;

  return (
    <PaperCard as="div" className={styles.card}>
      <figure className={styles.figure}>
        <figcaption className={styles.legend}>
          <span className="sr-only">
            My education and work from {firstYear} to today, oldest first.
          </span>
          <span className={styles.key} aria-hidden="true">
            <i className={cx(styles.swatch, styles.education)} />
            Education
          </span>
          <span className={styles.key} aria-hidden="true">
            <i className={cx(styles.swatch, styles.work)} />
            Work
          </span>
        </figcaption>

        <div
          className={styles.plot}
          style={cssVars({ "--years": years.length, "--now": percent(now) })}
        >
          <div className={styles.area}>
            <div className={styles.yearLines} aria-hidden="true" />
            <ol role="list" className={styles.rows}>
              {rows.map((row) => (
                <li key={row.id} className={styles.row}>
                  <div className={styles.label}>
                    <span className={styles.title}>{row.title}</span>
                    <span className={styles.subtitle}>{row.subtitle}</span>
                    <span className={styles.date}>{row.dateLabel}</span>
                  </div>
                  <div className={styles.track} aria-hidden="true">
                    <span
                      className={cx(styles.bar, styles[row.kind])}
                      style={cssVars({
                        "--offset": percent(row.offset),
                        "--width": percent(row.width),
                      })}
                    />
                  </div>
                </li>
              ))}
            </ol>
            <div className={styles.nowLayer} aria-hidden="true">
              <span className={styles.nowLine} />
              <span className={styles.nowPin}>Now</span>
            </div>
          </div>

          <div className={styles.ruler} aria-hidden="true">
            {years.map(({ year, offset, width }) => (
              <span
                key={year}
                className={styles.year}
                style={cssVars({ "--offset": percent(offset), "--width": percent(width) })}
              >
                <span className={styles.yearFull}>{year}</span>
                <span className={styles.yearShort}>&rsquo;{String(year).slice(-2)}</span>
              </span>
            ))}
          </div>
        </div>
      </figure>
    </PaperCard>
  );
}
