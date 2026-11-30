export const profile = {
  name: "Faisal Ashfaq Raja",
  firstName: "Faisal",
  location: "London, UK",
  headline: "Hi, I'm Faisal. I build apps and AI tools.",
  /** Short line for link previews and the social card. */
  tagline: "I build apps and AI tools in London.",
  intro:
    "I'm a developer in London with an MSc in AI. I've shipped React Native apps for clients, built a customer chatbot, and right now I'm making papercue, a pool game with a physics engine I wrote myself.",
  /** Used for search results and link previews. */
  description:
    "Faisal Ashfaq Raja is a software and AI developer in London. Mobile apps, web apps and AI tools, plus papercue, a pool game with its own physics engine.",
  email: "rajafaisal499@gmail.com",
  /** Served from public/, so the path is relative to the site root. */
  cv: {
    href: "/Faisal-Ashfaq-Raja-CV.pdf",
    fileName: "Faisal-Ashfaq-Raja-CV.pdf",
  },
  links: {
    github: "https://github.com/rajafaisal31059",
    linkedin: "https://www.linkedin.com/in/faisal-ashfaq-611bb314a",
    source: "https://github.com/rajafaisal31059/rajafaisal31059.github.io",
  },
} as const;
