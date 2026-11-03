"use client";

import { motion } from "framer-motion";
import { Experiences } from "@/data/experience";
import { Calendar, MapPin, ExternalLink } from "lucide-react";
import { useTranslations } from "next-intl";

export function Experience() {
  const experiences = Experiences();
  const t = useTranslations();
  return (
    <section
      id="experience"
      aria-label="Professional Experience"
      className="section-padding relative border-t border-border/50 bg-surface/30"
    >
      <div className="section-container">
        {/* Section header */}
        <div className="flex flex-col gap-2">
          <span className="section-label">{t('CvZt8JylL71uLkQnHjP_x')}</span>
          <h2 className="section-heading">{t('nPbfBbZfeCP1UYpcGy21B')}</h2>
          <p className="text-muted-foreground text-sm max-w-xl mt-1">
           {t('inoODSlgh2kiZEZjBvxH1')}
          </p>
        </div>

        {/* Timeline */}
        <div className="mt-12 relative flex flex-col gap-8">
          <div
            aria-hidden="true"
            className="absolute left-4 sm:left-6 top-4 bottom-4 w-px bg-border hidden sm:block"
          />

          {experiences.map((exp, index) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative pl-0 sm:pl-16 flex flex-col gap-4"
            >
              {/* Timeline marker */}
              <div
                aria-hidden="true"
                className="absolute left-4 sm:left-[21px] top-6 -translate-x-1/2 h-3.5 w-3.5 rounded-full border-2 border-accent bg-background hidden sm:block ring-4 ring-background"
              />

              <div className="rounded-2xl border border-border bg-surface p-6 sm:p-8 hover:border-accent/40 transition-all duration-300">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-border/60">
                  <div>
                    <h3 className="text-xl font-bold text-foreground flex items-center gap-2">
                      <span>{exp.role}</span>
                      <span className="text-accent">{t('4TSfIkbgT773ds0QlZ111')}</span>
                      {exp.companyUrl ? (
                        <a
                          href={exp.companyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:underline inline-flex items-center gap-1 text-foreground hover:text-accent transition-colors"
                        >
                          {exp.company}
                          <ExternalLink className="h-3.5 w-3.5 text-muted-foreground" />
                        </a>
                      ) : (
                        <span>{exp.company}</span>
                      )}
                    </h3>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground font-mono">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5 text-accent" />
                      {exp.startDate} — {exp.endDate}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5 text-muted-foreground" />
                      {exp.location}
                    </span>
                    <span className="rounded-full bg-accent-muted px-2.5 py-0.5 text-accent font-medium">
                      {exp.type}
                    </span>
                  </div>
                </div>

                <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
                  {exp.description}
                </p>

                <div className="mt-6">
                  <h4 className="text-xs uppercase tracking-wider text-muted-foreground font-semibold mb-3">
                   {t('YQXbn9LasufU06_tEpXpE')}
                  </h4>
                  <ul className="flex flex-col gap-2.5 text-sm text-foreground/90">
                    {exp.responsibilities.map((resp, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <span className="h-1.5 w-1.5 rounded-full bg-accent mt-2 shrink-0" />
                        <span className="leading-relaxed">{resp}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-4 border-t border-border/60 flex flex-wrap gap-2">
                  {exp.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md bg-surface-elevated px-2.5 py-1 text-xs font-mono text-muted-foreground border border-border"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
