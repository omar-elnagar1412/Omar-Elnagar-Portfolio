export interface NavLink {
  label: string;
  href: string;
}

export interface SkillItem {
  name: string;
  icon?: string;
}

export interface SkillCategory {
  category: string;
  items: SkillItem[];
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  companyUrl?: string;
  startDate: string;
  endDate: string | "Present";
  location: string;
  type: "Full-time" | "Part-time" | "Freelance" | "Contract";
  description: string;
  responsibilities: string[];
  technologies: string[];
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  technologies: string[];
  features: string[];
  challenges?: string[];
  solutions?: string[];
  liveUrl?: string;
  githubUrl?: string;
  featured: boolean;
  accentColor?: string;
}
export interface SocialLink {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  id: string;
  href: string;
}

export interface ContactForm {
  name: string;
  email: string;
  message: string;
}