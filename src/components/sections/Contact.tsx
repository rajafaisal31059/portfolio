import { profile } from "@/content/profile";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { CopyButton } from "@/components/ui/CopyButton";
import { PaperCard } from "@/components/ui/PaperCard";
import styles from "./Contact.module.css";

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className={styles.contact}>
      <div className="container">
        <PaperCard tape="top-right" className={styles.card}>
          <h2 id="contact-title" className={styles.title}>
            Say hello
          </h2>
          <p className={styles.text}>
            Want to talk about apps, AI tools or pool physics? Email me, or message me on LinkedIn.
          </p>
          <div className={styles.emailRow}>
            <a href={`mailto:${profile.email}`} className={styles.email}>
              {profile.email}
            </a>
            <CopyButton
              value={profile.email}
              label="Copy email"
              copiedMessage="Email address copied"
            />
          </div>
          <div className={styles.actions}>
            <ButtonLink
              href={profile.cv.href}
              download={profile.cv.fileName}
              variant="primary"
              size="lg"
            >
              Download my CV
            </ButtonLink>
            <ButtonLink href={profile.links.linkedin} size="lg" external>
              LinkedIn
            </ButtonLink>
            <ButtonLink href={profile.links.github} size="lg" external>
              GitHub
            </ButtonLink>
          </div>
        </PaperCard>
      </div>
    </section>
  );
}
