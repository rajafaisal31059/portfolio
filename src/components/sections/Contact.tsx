import { profile } from "@/content/profile";
import { ButtonLink } from "@/components/ui/ButtonLink";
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
            Want to talk about apps, AI tools or pool physics? Message me on LinkedIn, or look
            through my code on GitHub.
          </p>
          <div className={styles.actions}>
            <ButtonLink href={profile.links.linkedin} variant="primary" size="lg" external>
              Message me on LinkedIn
            </ButtonLink>
            <ButtonLink href={profile.links.github} size="lg" external>
              See my GitHub
            </ButtonLink>
          </div>
        </PaperCard>
      </div>
    </section>
  );
}
