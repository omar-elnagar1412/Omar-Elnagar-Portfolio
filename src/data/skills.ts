import type { SkillCategory } from "@/types";

export const skills: SkillCategory[] = [
  {
    category: "Frontend",
    items: [
      { name: "React" },
      { name: "Next.js" },
      { name: "TypeScript" },
      { name: "JavaScript (ES2024+)" },
      { name: "HTML5 / Semantic HTML" },
    ],
  },
  {
    category: "Styling & UI",
    items: [
      { name: "Tailwind CSS" },
      { name: "CSS3 / Custom Properties" },
      { name: "Framer Motion" },
      { name: "Responsive Design" },
      { name: "shadcn/ui" },
    ],
  },
  {
    category: "State & Data",
    items: [
      { name: "React Query" },
      { name: "Zustand" },
      { name: "REST APIs" },
      { name: "GraphQL" },
    ],
  },
  {
    category: "Tools & Workflow",
    items: [
      { name: "Git / GitHub" },
      { name: "Vite" },
      { name: "pnpm" },
      { name: "ESLint / Prettier" },
      { name: "VS Code" },
    ],
  },
  {
    category: "Performance & SEO",
    items: [
      { name: "Core Web Vitals" },
      { name: "Lighthouse Optimization" },
      { name: "Lazy Loading" },
      { name: "Next.js Image Optimization" },
      { name: "Metadata & Open Graph" },
    ],
  },
  {
    category: "Deployment",
    items: [
      { name: "Vercel" },
      { name: "Netlify" },
      { name: "GitHub Actions" },
    ],
  },
];
