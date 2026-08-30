import type { Experience } from "@/types";

export const experiences: Experience[] = [
  {
    id: "travolic-frontend",
    role: "Frontend Developer",
    company: "Travolic",
    companyUrl: "https://travolic.com",
    startDate: "2023",
    endDate: "Present",
    location: "Remote",
    type: "Full-time",
    description:
      "Built and maintained the customer-facing web platform for Travolic — a global travel search engine aggregating flights, hotels, and travel deals from hundreds of providers. Focused on delivering fast, accessible, and responsive frontend experiences at scale.",
    responsibilities: [
      "Developed complex flight and hotel search UIs with real-time filtering and sorting across thousands of results",
      "Implemented reusable component library used across the platform, improving development consistency and speed",
      "Optimized frontend performance — reduced bundle size and improved Core Web Vitals scores",
      "Integrated multiple third-party travel data APIs and handled edge cases in data normalization",
      "Built responsive layouts that work seamlessly across mobile, tablet, and desktop devices",
      "Collaborated with design and backend teams to ship features end-to-end",
      "Maintained code quality through thorough code reviews and TypeScript-first development",
    ],
    technologies: [
      "React",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "REST APIs",
      "Framer Motion",
    ],
  },
];
