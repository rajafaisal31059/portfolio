import Image from "next/image";
import { cx } from "@/lib/css";
import { featuredProject } from "@/content/projects";
import { ChipList } from "@/components/ui/ChipList";
import { PaperCard } from "@/components/ui/PaperCard";
import { Section } from "@/components/ui/Section";
import gameplay from "@/assets/papercue/gameplay.png";
import levelComplete from "@/assets/papercue/level-complete.png";
import styles from "./FeaturedProject.module.css";

const screens = [
  {
    src: levelComplete,
    alt: "papercue's level complete screen: a taped note reading Potted!, with three stars and Solved in 1 shot.",
    className: styles.back,
  },
  {
    src: gameplay,
    alt: "papercue gameplay on level 15: the aim preview traces the cue ball to a red ball, and the red's path into the top-left pocket.",
    className: styles.front,
  },
] as const;

export function FeaturedProject() {
  const { name, status, summary, highlights, stack } = featuredProject;

  return (
    <Section id="work" title="What I'm building" tone="green">
      <PaperCard as="article" tape="top-left" className={styles.card} aria-labelledby="papercue">
        <div className={styles.body}>
          <div className={styles.heading}>
            <h3 id="papercue" className={styles.name}>
              {name}
            </h3>
            <span className={styles.status}>{status}</span>
          </div>
          <p className={styles.summary}>{summary}</p>
          <ul role="list" className={styles.highlights}>
            {highlights.map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>
          <ChipList label="Tech stack" items={stack} />
        </div>
        <div className={styles.screens}>
          {screens.map((screen) => (
            <figure key={screen.alt} className={cx(styles.phone, screen.className)}>
              <Image
                src={screen.src}
                alt={screen.alt}
                sizes="(max-width: 860px) 42vw, 240px"
                placeholder="blur"
              />
            </figure>
          ))}
        </div>
      </PaperCard>
    </Section>
  );
}
