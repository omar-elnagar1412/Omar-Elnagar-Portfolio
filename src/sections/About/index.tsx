"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Code2, Globe, Sparkles, Terminal } from "lucide-react";

const highlights = [
  {
    icon: Code2,
    title: "Modern Frontend Architecture",
    description: "Component-driven development using React 19, Next.js App Router, and TypeScript.",
  },
  {
    icon: Globe,
    title: "Production Scale at Travolic",
    description: "Built search features & aggregators handling high-volume real-time travel queries.",
  },
  {
    icon: Sparkles,
    title: "UI / UX & Accessibility",
    description: "Crafting fluid animations, responsive layouts, and WCAG-compliant interactions.",
  },
  {
    icon: Terminal,
    title: "Performance Optimization",
    description: "Laser focus on Core Web Vitals, tree-shaking, code splitting, and Lighthouse scores.",
  },
];

export function About() {
  return (
    <section
      id="about"
      aria-label="About Omar Elnagar"
      className="section-padding relative border-t border-border/50 bg-surface/50"
    >
      <div className="section-container">
        {/* Section header */}
        <div className="flex flex-col gap-2">
          <span className="section-label">01. Overview</span>
          <h2 className="section-heading">About Me</h2>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left bio column */}
          <div className="lg:col-span-6 flex flex-col gap-6 text-base text-muted-foreground leading-relaxed">
            <p>
              I am a dedicated <strong className="text-foreground">Frontend Developer</strong> passionate about bridging design and engineering. With deep focus on modern web ecosystems, I specialize in crafting performant, scalable, and delightful user interfaces.
            </p>
            <p>
              During my time at <strong className="text-foreground">Travolic</strong>, I helped develop customer-facing flight and hotel search engines, dealing with high-frequency API responses, complex filter pipelines, and dynamic client-side interactions.
            </p>
            <p>
              I take pride in writing clean, well-typed TypeScript code, crafting accessible design systems, and constantly optimizing for speed and maintainability.
            </p>

            <div className="pt-4 border-t border-border/60 flex flex-wrap gap-4 text-sm font-mono text-foreground">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-accent" />
                <span>TypeScript First</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-accent" />
                <span>Responsive & Accessible</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-accent" />
                <span>Clean Architecture</span>
              </div>
            </div>
          </div>

          {/* Right feature cards */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {highlights.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="rounded-2xl border border-border bg-surface-elevated p-6 hover:border-accent/40 hover:glow-accent transition-all duration-300 flex flex-col justify-between"
                >
                  <div className="h-10 w-10 rounded-xl bg-accent-muted flex items-center justify-center text-accent mb-4">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground text-sm tracking-tight mb-2">
                      {item.title}
                    </h3>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
