import type { FeaturedProject, Project } from "./types";

export const featuredProject: FeaturedProject = {
  slug: "papercue",
  name: "papercue",
  status: "In progress",
  summary:
    "A cosy papercraft pool game for iOS and Android, all about trick shots. The code is in a private repo while I build it.",
  highlights: [
    "I wrote the physics engine myself in TypeScript: friction, ball-to-ball collisions, cushions, pockets and obstacles.",
    "It's deterministic, so the same shot always plays out the same way.",
    "An aim preview shows where the cue ball will hit and where both balls will go.",
    "A solver proves every level can be won, checks that 3 stars are possible, and stores hints.",
    "25 levels in 2 chapters, with sounds, haptics and CI on every pull request.",
  ],
  stack: ["React Native", "Expo", "TypeScript", "Skia", "Jest"],
};

export const projects: readonly Project[] = [
  {
    slug: "house-price-prediction",
    name: "House Price Prediction",
    summary:
      "My MSc dissertation. I trained several AI models to predict house prices and compared how they did across datasets.",
    stack: ["Python", "scikit-learn", "PyTorch", "pandas", "NumPy"],
    repo: "https://github.com/rajafaisal31059/house-pricing",
  },
  {
    slug: "react-news-app",
    name: "React News App",
    summary: "A news reader built on the News API, with category filters and dark mode.",
    stack: ["React", "Axios", "React Router", "News API"],
    repo: "https://github.com/rajafaisal31059/React-News-app",
  },
  {
    slug: "finance-app",
    name: "Finance App",
    summary:
      "A mobile app for tracking expenses and budgets, with spending broken down by category.",
    stack: ["React Native", "AsyncStorage"],
    repo: "https://github.com/rajafaisal31059/financeapp",
  },
];
