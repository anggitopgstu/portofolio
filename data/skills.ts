export interface SkillCategory {
  id: string;
  category: string;
  badge: string;
  items: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: "frontend",
    category: "FRONTEND DEVELOPMENT",
    badge: "LVL 99 • UI/UX ENGINE",
    items: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "TypeScript",
      "React.js",
      "Next.js",
      "Tailwind CSS",
    ],
  },
  {
    id: "tools",
    category: "DEVELOPMENT TOOLS",
    badge: "EQUIPPED • WORKFLOW",
    items: [
      "Visual Studio Code",
      "Antigravity",
      "Git",
      "GitHub",
      "Vercel",
      "Figma",
      "npm",
    ],
  },
  {
    id: "ai-video",
    category: "AI CREATOR & VIDEO EDITING",
    badge: "SPECIAL • CREATIVE LAB",
    items: [
      "ChatGPT",
      "Google Flow",
      "AI Video Generation",
      "Canva",
      "CapCut",
      "Video Editing",
      "Creative Content Development",
    ],
  },
];