import type { Role } from "./types";

/** Most recent first. */
export const experience: readonly Role[] = [
  {
    id: "eden-crafts",
    title: "IT Business Analyst",
    company: "Eden Crafts",
    location: "London",
    period: { start: { year: 2026, month: 3 }, end: "present" },
    focus: "AI automation and the online store",
    highlights: [
      "I'm also the company's AI automation analyst. I work out which day-to-day tasks AI tools can automate.",
      "Built a customer-facing chatbot that answers customer questions.",
      "Automated business tasks with code that calls the Anthropic Claude API, and with Zapier.",
      "Trained models on the business's day-to-day sales data and shared the findings to guide growth decisions.",
      "Built and launched the Shopify store: 120+ products, payments, shipping and order notifications.",
    ],
    results: [
      { value: "300+", label: "customers in the store's first 6 months" },
      { value: "+40%", label: "monthly online revenue" },
      { value: "2x", label: "conversion rate, from 1.2% to 2.4%" },
      { value: "5 hrs", label: "a week saved on manual reporting" },
    ],
  },
  {
    id: "gitrex",
    title: "Associate Software Engineer",
    company: "GITREX Technologies",
    location: "Islamabad",
    period: { start: { year: 2023, month: 12 }, end: { year: 2024, month: 12 } },
    focus: "React Native apps and Node.js APIs",
    highlights: [
      "Built 5+ cross-platform apps in React Native, with load speed up 30% and UI responsiveness up 25%.",
      "Built REST APIs in Node.js and Express that handle 1,000+ user requests a day.",
      "Added push notifications, and wrote native Android (Kotlin) and iOS (Swift) code.",
      "Wrote tests with React Testing Library and Express API tests.",
      "Ran client calls and demos, worked in Agile sprints and reviewed pull requests.",
    ],
    clients: [
      {
        name: "Funky Food",
        region: "Australia",
        summary: "React Native, Redux and Express.",
      },
      {
        name: "PopBookings",
        region: "United States",
        summary: "Moved the app from Xamarin to React Native, with RTK Query.",
      },
    ],
  },
];
