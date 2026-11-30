import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { PaperCard } from "@/components/ui/PaperCard";
import styles from "./not-found.module.css";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <main id="main" className={styles.page}>
      <PaperCard tape="top" className={styles.card}>
        <h1 className={styles.title}>Missed the pocket</h1>
        <p className={styles.text}>There&rsquo;s no page at this address. Try the home page.</p>
        <ButtonLink href="/" variant="primary" size="lg">
          Back to the home page
        </ButtonLink>
      </PaperCard>
    </main>
  );
}
