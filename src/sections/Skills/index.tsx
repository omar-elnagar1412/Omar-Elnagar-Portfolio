"use client";

import { motion } from "framer-motion";
import { useSkills } from "@/data/skills";
import { Cpu, Layers, Database, Wrench, Gauge, Rocket } from "lucide-react";
import { useTranslations } from "next-intl";



export function Skills() {
  const t = useTranslations();
  const categoryIcons: Record<string, typeof Cpu> = {
  [t('JsKv-JqVCL0lvZ3Xl2MBe')]: Cpu,
  [t('W0vSxwFapkO_rNBj6AX9V')]: Layers,
  [t('LyfVHKDEUmvO2beAIy_wQ')]: Database,
  [t('LhgQgIMnILYQqYPYWYdBo')]: Wrench,
  [t('-b_sgh1JNQwFy2RQHMv9H')]: Gauge,
  [t('LQEwG3887o5qgmGT06SbH')]: Rocket,
};
  const skills = useSkills();
  
  return (
    <section
      id="skills"
      aria-label="Skills & Technologies"
      className="section-padding relative border-t border-border/50"
    >
      <div className="section-container">
        {/* Section header */}
        <div className="flex flex-col gap-2">
          <span className="section-label">{t('hoeVOmL4khYRkFDYVMIPf')}</span>
          <h2 className="section-heading">{t('6VPxxcfVPLENamS3APWrx')}</h2>
          <p className="text-muted-foreground text-sm max-w-xl mt-1">
          {t('ke88RtDKi7g75nGZo0GMZ')}
          </p>
        </div>

        {/* Skills Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((cat, catIdx) => {
            const Icon = categoryIcons[cat.category] || Cpu;
            return (
              <motion.div
                key={cat.category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: catIdx * 0.08 }}
                className="group rounded-2xl border border-border bg-surface p-6 hover:border-accent/40 hover:bg-surface-elevated transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-3 mb-5">
                    <div className="h-9 w-9 rounded-lg bg-accent-muted flex items-center justify-center text-accent group-hover:scale-105 transition-transform duration-200">
                      <Icon className="h-4 w-4" />
                    </div>
                    <h3 className="font-semibold text-foreground text-base tracking-tight">
                      {cat.category}
                    </h3>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {cat.items.map((skill) => (
                      <span
                        key={skill.name}
                        className="inline-flex items-center rounded-lg border border-border/80 bg-background/80 px-3 py-1.5 text-xs font-medium text-foreground/90 transition-colors group-hover:border-accent/20 group-hover:text-foreground"
                      >
                        {skill.name}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
