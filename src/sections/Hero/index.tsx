"use client";

import { motion, type Variants } from "framer-motion";
import { ArrowRight, Mail, Download } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/icons";
import Link from "next/link";
const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: (delay: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut", delay },
  }),
};

export function Hero() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      aria-label="Hero — introduction"
      className="relative min-h-screen flex items-center overflow-hidden"
    >

      <div className="section-container w-full pt-28 pb-20">
        <div className="max-w-3xl">
          {/* Availability badge */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0}
            className="mb-8 inline-flex items-center gap-2 rounded-full border border-accent/25 bg-accent-muted px-4 py-1.5"
          >
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full bg-accent animate-pulse"
            />
            <span className="text-xs font-medium text-accent">
              Available for new opportunities
            </span>
          </motion.div>

          {/* Heading */}
          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.1}
            className="text-2xl font-bold tracking-tight leading-[1.1] sm:text-3xl lg:text-5xl"
          >
            Frontend Developer

          </motion.h1>

          {/* Subheading */}
          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.2}
            className="mt-6 text-lg text-muted-foreground sm:text-xl max-w-xl leading-relaxed"
          >
            I&apos;m{" "}
            <span className="font-semibold text-foreground">Omar Elnagar</span>
            — a Frontend Developer building fast, accessible, and
            production-quality web experiences with React, Next.js, and
            TypeScript.
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.3}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <button
              id="hero-view-projects"
              onClick={() => scrollTo("projects")}
              className="group inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-accent-foreground hover:opacity-90 transition-all duration-200 shadow-lg shadow-accent/20"
            >
              View My Work
              <ArrowRight
                size={15}
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-1"
              />
            </button>

            <button
              id="hero-contact"
              onClick={() => scrollTo("contact")}
              className="inline-flex items-center gap-2 rounded-full border border-border bg-surface-elevated px-6 py-3 text-sm font-semibold text-foreground hover:border-accent/40 hover:bg-accent-muted transition-all duration-200"
            >
              Contact Me
            </button>

            <Link
              id="hero-resume"
              href="/Omar_Yehia_Elnagar-CV.pdf"
              download
              aria-label="Download CV / Resume"
              className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-accent transition-colors duration-200"
            >
              <Download size={15} aria-hidden="true" />
              Download CV
            </Link>
          </motion.div>

          {/* Social links */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.4}
            className="mt-12 flex items-center gap-4"
          >
            <span className="text-xs text-muted-foreground uppercase tracking-widest">
              Find me on
            </span>
            <div className="h-px flex-1 max-w-[48px] bg-border" aria-hidden="true" />
            <div className="flex items-center gap-3">
              {[
                {
                  icon: GithubIcon,
                  label: "GitHub",
                  id: "hero-github",
                  href: "https://github.com/omar-elnagar1412",
                },
                {
                  icon: LinkedinIcon,
                  label: "LinkedIn",
                  id: "hero-linkedin",
                  href: "https://www.linkedin.com/in/omar-elnagar1412/",
                },
                {
                  icon: Mail,
                  label: "Email",
                  id: "hero-email",
                  href: "mailto:omaryehiaelnagar@gmail.com",
                },
              ].map(({ icon: Icon, label, id, href }) => (
                <a
                  key={id}
                  id={id}
                  href={href}
                  aria-label={label}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="h-9 w-9 flex items-center justify-center rounded-full border border-border text-muted-foreground hover:text-accent hover:border-accent/40 hover:bg-accent-muted transition-all duration-200"
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </a>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        animate="visible"
        custom={0.7}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        aria-hidden="true"
      >
        <span className="text-[10px] uppercase tracking-widest text-muted-foreground">
          Scroll
        </span>
        <div className="h-10 w-[1px] bg-gradient-to-b from-accent/50 to-transparent animate-pulse" />
      </motion.div>
    </section>
  );
}
