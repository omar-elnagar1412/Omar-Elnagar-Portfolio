"use client";

import { motion } from "framer-motion";
import { useProjects } from "@/data/projects";
import { ExternalLink, Sparkles, Check, ArrowUpRight } from "lucide-react";
import { GithubIcon } from "@/components/icons";
import { useTranslations } from "next-intl";

export function Projects() {
  const t = useTranslations();
  const projects = useProjects();
  const featuredProject = projects.find((p) => p.featured);
  const otherProjects = projects.filter((p) => !p.featured);

  return (
    <section
      id="projects"
      aria-label="Featured Projects"
      className="section-padding relative border-t border-border/50"
    >
      <div className="section-container">
        {/* Section header */}
        <div className="flex flex-col gap-2">
          <span className="section-label">{t('mP_ATpEISpRufL25f3Iws')}</span>
          <h2 className="section-heading">{t('KaO511tyqsemcHWDc8zaR')}</h2>
          <p className="text-muted-foreground text-sm max-w-xl mt-1">
            {t('AZpapTV9lmqQ1n7CL4DGE')}
          </p>
        </div>

        {/* Featured Project Showcase */}
        {featuredProject && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mt-12 rounded-3xl border border-accent/30 bg-gradient-to-b from-surface-elevated/90 to-surface p-8 lg:p-12 relative overflow-hidden group shadow-xl"
          >
            {/* Background ambient light */}
            <div
              aria-hidden="true"
              className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-accent/10 blur-3xl pointer-events-none"
            />

            <div className="flex flex-col lg:flex-row gap-10 items-start justify-between">
              <div className="flex-1 flex flex-col gap-6">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground">
                    <Sparkles className="h-3.5 w-3.5" />
                    {t('9OIjzva_-IWbBXZW8YL7z')}
                  </span>
                  <span className="text-xs font-mono text-muted-foreground">
                   {t('9pua8OCUcyIx3Cq6cldDp')}
                  </span>
                </div>

                <div>
                  <h3 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
                    {featuredProject.title}
                  </h3>
                  <p className="mt-3 text-base text-muted-foreground leading-relaxed">
                    {featuredProject.description}
                  </p>
                </div>

                {/* Key features */}
                <div className="space-y-2">
                  <h4 className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">
                   {t('iAddzy31YMX3MzCnkNV2o')}
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {featuredProject.features.map((feature, i) => (
                      <div key={i} className="flex items-center gap-2 text-sm text-foreground/90">
                        <Check className="h-4 w-4 text-accent shrink-0" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Tech stack */}
                <div className="flex flex-wrap gap-2 pt-2">
                  {featuredProject.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg bg-surface px-3 py-1.5 text-xs font-mono font-medium text-accent border border-accent/20"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Actions */}
                <div className="flex items-center gap-4 pt-4">
                  {featuredProject.liveUrl && (
                    <a
                      href={featuredProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-accent-foreground hover:opacity-90 transition-all duration-200 shadow-md shadow-accent/20"
                    >
                     {t('4orykAW99RmzUMJjoJ-f-')}
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  )}
                  {featuredProject.githubUrl && (
                    <a
                      href={featuredProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-5 py-2.5 text-sm font-medium text-foreground hover:border-accent/40 transition-all duration-200"
                    >
                      <GithubIcon className="h-4 w-4" />
                     {t('4JB-uD97iUJMFOiqSfpnf')}
                    </a>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Additional Projects Grid */}
        {otherProjects.length > 0 && (
          <div className="mt-12">
            <h3 className="text-xl font-bold tracking-tight text-foreground mb-6">
             {t('6M_NFcxjxVJqgJ_QykLRZ')}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {otherProjects.map((project, idx) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                  className="rounded-2xl border border-border bg-surface p-6 flex flex-col justify-between hover:border-accent/40 hover:bg-surface-elevated transition-all duration-300 group"
                >
                  <div>
                    <div className="flex items-start justify-between gap-4 mb-3">
                      <h4 className="text-xl font-bold text-foreground group-hover:text-accent transition-colors">
                        {project.title}
                      </h4>
                      <div className="flex items-center gap-2">
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`GitHub repository for ${project.title}`}
                            className="p-1.5 text-muted-foreground hover:text-foreground transition-colors"
                          >
                            <GithubIcon className="h-4 w-4" />
                          </a>
                        )}
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Live demo for ${project.title}`}
                            className="p-1.5 text-muted-foreground hover:text-accent transition-colors"
                          >
                            <ArrowUpRight className="h-4 w-4" />
                          </a>
                        )}
                      </div>
                    </div>

                    <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                      {project.shortDescription}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2 pt-4 border-t border-border/60">
                    {project.technologies.map((t) => (
                      <span
                        key={t}
                        className="rounded-md bg-background px-2.5 py-1 text-xs font-mono text-muted-foreground border border-border"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
