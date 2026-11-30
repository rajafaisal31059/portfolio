import { cx } from "@/lib/css";
import { profile } from "@/content/profile";
import styles from "./SiteHeader.module.css";

const navItems = [
  { href: "#work", label: "Work" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
] as const;

export function SiteHeader() {
  return (
    <header className={styles.header}>
      <div className={cx("container", styles.inner)}>
        <a href="#top" className={styles.logo}>
          {profile.firstName}
          <span className="sr-only">, back to top</span>
        </a>
        <nav aria-label="Main" className={styles.nav}>
          <ul role="list" className={styles.links}>
            {navItems.map((item) => (
              <li key={item.href}>
                <a href={item.href} className={styles.link}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a href="#contact" className={styles.cta}>
          Say hello
        </a>
      </div>
    </header>
  );
}
