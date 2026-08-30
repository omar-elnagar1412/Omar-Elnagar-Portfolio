import { Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/icons";

const socialLinks = [
  {
    icon: GithubIcon,
    label: "GitHub",
    href: "https://github.com/omar-elnagar",
    id: "footer-github",
  },
  {
    icon: LinkedinIcon,
    label: "LinkedIn",
    href: "https://linkedin.com/in/omar-elnagar",
    id: "footer-linkedin",
  },
  {
    icon: Mail,
    label: "Email",
    href: "mailto:omar@example.com",
    id: "footer-email",
  },
];

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-border bg-surface">
      <div className="section-container py-10 flex flex-col sm:flex-row items-center justify-between gap-6">
        {/* Brand */}
        <p className="font-mono text-sm font-bold tracking-tight text-foreground">
          Omar<span className="text-accent">.</span>
        </p>

        {/* Copyright */}
        <p className="text-xs text-muted-foreground order-last sm:order-none">
          © {year} Omar Elnagar. All rights reserved.
        </p>

        {/* Social */}
        <div className="flex items-center gap-3">
          {socialLinks.map(({ icon: Icon, label, href, id }) => (
            <a
              key={id}
              id={id}
              href={href}
              aria-label={label}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
              className="h-8 w-8 flex items-center justify-center rounded-full border border-border text-muted-foreground hover:text-accent hover:border-accent/40 transition-all duration-200"
            >
              <Icon className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
