import type { SkillGroup } from "./types";

export const skills: readonly SkillGroup[] = [
  {
    name: "Languages",
    items: ["JavaScript", "TypeScript", "Python", "SQL", "Kotlin", "Swift"],
  },
  {
    name: "Web and mobile",
    items: ["React", "React Native", "Node.js", "Express", "Redux", "Firebase"],
  },
  {
    name: "Python and ML",
    items: [
      "Flask",
      "FastAPI",
      "Django",
      "pandas",
      "NumPy",
      "scikit-learn",
      "PyTorch",
      "TensorFlow/Keras",
    ],
  },
  {
    name: "AI",
    items: ["LLM APIs (Anthropic Claude)", "Prompt engineering", "Chatbots"],
  },
  {
    name: "Data, cloud and tools",
    items: ["PostgreSQL", "Docker", "AWS", "Google Cloud", "Git", "Zapier", "Vercel", "Netlify"],
  },
];
