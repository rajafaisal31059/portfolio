import { projects } from "@/content/projects";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { ChipList } from "@/components/ui/ChipList";
import { PaperCard } from "@/components/ui/PaperCard";
import { Section } from "@/components/ui/Section";
import styles from "./Projects.module.css";

export function Projects() {
  return (
    <Section
      id="projects"
      title="Other projects"
      intro="Smaller things I've built. The code is on GitHub."
    >
      <ul role="list" className={styles.grid}>
        {projects.map((project, index) => (
          <PaperCard
            as="li"
            key={project.slug}
            tape={index % 2 === 0 ? "top-left" : "top-right"}
            className={styles.card}
          >
            <h3 className={styles.name}>{project.name}</h3>
            <p className={styles.summary}>{project.summary}</p>
            <ChipList label={`${project.name} tech stack`} items={project.stack} />
            {project.repo && (
              <ButtonLink href={project.repo} external className={styles.link}>
                Code on GitHub
              </ButtonLink>
            )}
          </PaperCard>
        ))}
      </ul>
    </Section>
  );
}
