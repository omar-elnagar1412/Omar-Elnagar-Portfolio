import type { SocialLink } from "@/types";
import { GithubIcon, LinkedinIcon } from "@/components/icons";
import { Mail } from "lucide-react";

export const socialLinks: SocialLink[] = [
    {
        icon: GithubIcon,
        label: "GitHub",
        href: "https://github.com/omar-elnagar1412",
        id: "footer-github",
    },
    {
        icon: LinkedinIcon,
        label: "LinkedIn",
        href: "https://linkedin.com/in/omar-elnagar1412",
        id: "footer-linkedin",
    },
    {
        icon: Mail,
        label: "Email",
        href: "mailto:omaryehiaelnagar@gmail.com",
        id: "footer-email",
    },
];