"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Code2, Globe, Sparkles, Terminal } from "lucide-react";
import { useTranslations } from "next-intl";

export function About() {
const t = useTranslations();
  const highlights = [
  {
    icon: Code2,
    title: t('LQtCX2zFfVUBH54q8CPo9'),
    description: t('gfxpY0JX1fPu1I_SsZ_o1'),
  },
  {
    icon: Globe,
    title: t('zb86bOkwEkNPnk20oj9xa'),
    description: t('8mCDHiVSYJF_R3WFR8cc4'),
  },
  {
    icon: Sparkles,
    title: t('FE7IL3OKoyAhB379BeDUZ'),
    description: t('44fS7a2TI6Q5IJBxgpUlT'),
  },
  {
    icon: Terminal,
    title: t('4ZJ2D1IwjtFPzQrbypOkG'),
    description: t('6rhU4VoB5R0ka1g5LGfe-'),
  },
];

  return (
    <section
      id="about"
      aria-label="About Omar Elnagar"
      className="section-padding relative border-t border-border/50 bg-surface/50"
    >
      <div className="section-container">
        {/* Section header */}
        <div className="flex flex-col gap-2">
          <span className="section-label">{t('YthGUrnHe14eRxM5OpDvx')}</span>
          <h2 className="section-heading">{t('gSEMia2tDW-PigTRrCsN9')}</h2>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left bio column */}
          <div className="lg:col-span-6 flex flex-col gap-6 text-base text-muted-foreground leading-relaxed">
            <p>
              {t('g2jRv2iUWit553XH8Afnw')} <strong className="text-foreground">{t('Hof4VYDGGJ72dK7BoGBmz')}</strong> {t('mDNexazkEjZxBEyxMKgVy')}
            </p>
            <p>
              {t('9PiHj7awkvnSIPwNIcKP4')} <strong className="text-foreground">{t('Qps9jaf7iruTbHiU7FNKb')}</strong>{t('fExiQEVQFMDc5gEmDw1II')}
            </p>
            <p>
              {t('fSRbeke6eggu-2jiIGR1k')}    
            </p>

            <div className="pt-4 border-t border-border/60 flex flex-wrap gap-4 text-sm font-mono text-foreground">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-accent" />
                <span>{t('dPQVf0_4zFfRw-BaBjAOa')}</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-accent" />
                <span>{t('sPF4nhGhbNhTPsSE4VNYg')}</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-accent" />
                <span>{t('Ic31XD3cG8EaoPwV9hSVn')}</span>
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
