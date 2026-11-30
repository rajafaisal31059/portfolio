import { cx } from "@/lib/css";
import { buildDate } from "@/lib/site";
import { profile } from "@/content/profile";
import styles from "./SiteFooter.module.css";

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className={cx("container", styles.inner)}>
        <p>
          &copy; {buildDate.getFullYear()} {profile.name}
        </p>
        <p>
          Built with Next.js and TypeScript.{" "}
          <a href={profile.links.source} target="_blank" rel="noopener noreferrer">
            Source on GitHub<span className="sr-only"> (opens in a new tab)</span>
          </a>
        </p>
      </div>
    </footer>
  );
}
