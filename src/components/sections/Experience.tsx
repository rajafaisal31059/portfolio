import { formatRange } from "@/lib/dates";
import { education } from "@/content/education";
import { experience } from "@/content/experience";
import type { Degree, Role } from "@/content/types";
import { ChipList } from "@/components/ui/ChipList";
import { PaperCard } from "@/components/ui/PaperCard";
import { Section } from "@/components/ui/Section";
import { CareerTimeline } from "./CareerTimeline";
import styles from "./Experience.module.css";

function RoleCard({ role }: { role: Role }) {
  const headingId = `role-${role.id}`;
  return (
    <PaperCard as="article" className={styles.role} aria-labelledby={headingId}>
      <header className={styles.roleHeader}>
        <div>
          <h4 id={headingId} className={styles.roleTitle}>
            {role.title}
          </h4>
          <p className={styles.org}>
            {role.company}, {role.location}
          </p>
        </div>
        <p className={styles.dates}>{formatRange(role.period)}</p>
      </header>

      <div className={styles.roleBody}>
        <ul role="list" className={styles.highlights}>
          {role.highlights.map((highlight) => (
            <li key={highlight}>{highlight}</li>
          ))}
        </ul>

        {role.results && (
          <div>
            <h5 className={styles.asideTitle}>Results</h5>
            <ul role="list" className={styles.stats}>
              {role.results.map((stat) => (
                <li key={stat.label} className={styles.stat}>
                  <span className={styles.statValue}>{stat.value}</span>
                  <span className={styles.statLabel}>{stat.label}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {role.clients && (
          <div>
            <h5 className={styles.asideTitle}>Client projects</h5>
            <ul role="list" className={styles.clients}>
              {role.clients.map((client) => (
                <li key={client.name} className={styles.client}>
                  <span className={styles.clientName}>
                    {client.name} <span className={styles.clientRegion}>({client.region})</span>
                  </span>
                  {client.summary}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </PaperCard>
  );
}

function DegreeCard({ degree }: { degree: Degree }) {
  const headingId = `degree-${degree.id}`;
  return (
    <PaperCard as="article" className={styles.degree} aria-labelledby={headingId}>
      <h4 id={headingId} className={styles.roleTitle}>
        {degree.degree}
      </h4>
      <p className={styles.org}>{degree.institution}</p>
      <p className={styles.degreeMeta}>
        <span className={styles.dates}>{formatRange(degree.period)}</span>
        <span className={styles.grade}>{degree.grade}</span>
      </p>
      {degree.modules && <ChipList label="Modules" items={degree.modules} />}
    </PaperCard>
  );
}

export function Experience() {
  return (
    <Section
      id="experience"
      title="My path so far"
      intro="Where I've studied and worked, on one timeline. The details are below."
    >
      <CareerTimeline />

      <h3 className={styles.subheading}>Work</h3>
      <div className={styles.roles}>
        {experience.map((role) => (
          <RoleCard key={role.id} role={role} />
        ))}
      </div>

      <h3 className={styles.subheading}>Education</h3>
      <div className={styles.degrees}>
        {education.map((degree) => (
          <DegreeCard key={degree.id} degree={degree} />
        ))}
      </div>
    </Section>
  );
}
