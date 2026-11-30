import { cx } from "@/lib/css";
import { profile } from "@/content/profile";
import { PoolTable } from "@/components/illustrations/PoolTable";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { PaperCard } from "@/components/ui/PaperCard";
import styles from "./Hero.module.css";

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className={styles.hero}>
      <div className={cx("container", styles.grid)}>
        <div>
          <h1 id="hero-title" className={styles.title}>
            {profile.headline}
          </h1>
          <p className={styles.intro}>{profile.intro}</p>
          <div className={styles.actions}>
            <ButtonLink href="#work" variant="primary">
              See my work
            </ButtonLink>
            <ButtonLink href={profile.cv.href} download={profile.cv.fileName}>
              Download CV
            </ButtonLink>
            <ButtonLink href={profile.links.github} external>
              GitHub
            </ButtonLink>
            <ButtonLink href={profile.links.linkedin} external>
              LinkedIn
            </ButtonLink>
          </div>
        </div>
        <PaperCard tape="top" className={styles.art}>
          <PoolTable />
        </PaperCard>
      </div>
    </section>
  );
}
