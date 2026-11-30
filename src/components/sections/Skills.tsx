import { skills } from "@/content/skills";
import { ChipList } from "@/components/ui/ChipList";
import { PaperCard } from "@/components/ui/PaperCard";
import { Section } from "@/components/ui/Section";
import styles from "./Skills.module.css";

export function Skills() {
  return (
    <Section id="skills" title="What I work with">
      <ul role="list" className={styles.grid}>
        {skills.map((group) => (
          <PaperCard as="li" key={group.name} className={styles.group}>
            <h3 className={styles.name}>{group.name}</h3>
            <ChipList label={group.name} items={group.items} />
          </PaperCard>
        ))}
      </ul>
    </Section>
  );
}
