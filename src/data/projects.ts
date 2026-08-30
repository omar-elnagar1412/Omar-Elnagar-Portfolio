import type { Project } from "@/types";

export const projects: Project[] = [
  {
    id: "travolic",
    slug: "travolic",
    title: "Travolic",
    shortDescription:
      "Global travel search platform aggregating flights and hotels from hundreds of providers worldwide.",
    description:
      "Travolic is a full-scale travel search engine serving users globally. The platform aggregates and compares flights, hotels, and travel packages from hundreds of providers in real time. I worked as a Frontend Developer, responsible for building and maintaining the core search experience, filtering systems, and responsive UI that powers the product.",
    technologies: [
      "React",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "REST APIs",
      "Framer Motion",
    ],
    features: [
      "Real-time flight and hotel search with multi-filter sorting across thousands of results",
      "Responsive, mobile-first UI for all device sizes",
      "Dynamic pricing display and availability indicators",
      "Reusable component library for consistency across the platform",
      "Performance-optimized pages with excellent Core Web Vitals",
    ],
    challenges: [
      "Handling large datasets from multiple APIs with varying response shapes",
      "Keeping search results fast and interactive during real-time updates",
      "Building a component system that scaled across the full product surface",
    ],
    solutions: [
      "Data normalization layer to unify inconsistent API responses",
      "Virtualized lists and debounced filtering for smooth UX with large datasets",
      "Shared design tokens and component patterns documented across the team",
    ],
    liveUrl: "https://travolic.com",
    featured: true,
    accentColor: "#06b6d4",
  },
  {
    id: "project-2",
    slug: "devlinks",
    title: "DevLinks",
    shortDescription:
      "A developer-focused link-in-bio tool with drag-and-drop reordering and live preview.",
    description:
      "A link management app built for developers to showcase their profiles, projects, and social links from a single shareable page. Features real-time preview, drag-and-drop link ordering, and a clean public profile view.",
    technologies: ["React", "TypeScript", "Tailwind CSS", "Framer Motion"],
    features: [
      "Drag-and-drop link reordering with smooth animation",
      "Live preview panel — see changes in real time",
      "Mobile-first public profile page",
      "Form validation with accessible error states",
    ],
    featured: false,
    accentColor: "#8b5cf6",
  },
  {
    id: "project-3",
    slug: "weatherly",
    title: "Weatherly",
    shortDescription:
      "A clean weather dashboard with 7-day forecasts, geolocation, and animated weather icons.",
    description:
      "A modern weather application that provides current conditions and 7-day forecasts using the Open-Meteo API. Features automatic geolocation, city search, and animated weather condition icons.",
    technologies: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Open-Meteo API",
      "Framer Motion",
    ],
    features: [
      "Geolocation-based automatic weather detection",
      "7-day forecast with hourly breakdown",
      "City search with debounced autocomplete",
      "Animated weather condition icons",
    ],
    featured: false,
    accentColor: "#06b6d4",
  },
];
