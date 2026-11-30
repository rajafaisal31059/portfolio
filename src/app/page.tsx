import { experience } from "@/content/experience";
import { profile } from "@/content/profile";
import { siteUrl } from "@/lib/site";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { Contact } from "@/components/sections/Contact";
import { Experience } from "@/components/sections/Experience";
import { FeaturedProject } from "@/components/sections/FeaturedProject";
import { Hero } from "@/components/sections/Hero";
import { Projects } from "@/components/sections/Projects";
import { Skills } from "@/components/sections/Skills";
import { Hills } from "@/components/ui/Hills";

const currentRole = experience.find((role) => role.period.end === "present");

/** Structured data so search engines can show a profile card for me. */
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  url: siteUrl,
  email: `mailto:${profile.email}`,
  jobTitle: currentRole?.title,
  worksFor: currentRole && { "@type": "Organization", name: currentRole.company },
  address: { "@type": "PostalAddress", addressLocality: "London", addressCountry: "GB" },
  alumniOf: [
    { "@type": "CollegeOrUniversity", name: "Royal Holloway, University of London" },
    { "@type": "CollegeOrUniversity", name: "IQRA University" },
  ],
  sameAs: [profile.links.github, profile.links.linkedin],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        // Escape "<" so the JSON can never close the script tag early.
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <div id="top" />
      <SiteHeader />
      <main id="main">
        <Hero />
        <Hills direction="down" />
        <FeaturedProject />
        <Hills direction="up" />
        <Experience />
        <Projects />
        <Skills />
        <Hills direction="down" />
        <Contact />
      </main>
      <SiteFooter />
    </>
  );
}
