"use client";

import { motion, type Variants } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";
import { socialLinks } from "@/data/socialLinks";
import { useTranslations } from "next-intl";
import Link from "next/link";
import Image from "next/image";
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
  const t =useTranslations();
  return (
    <section
      id="hero"
      aria-label="Hero — introduction"
      className="relative min-h-screen flex items-center overflow-hidden flex-col"
    >
      <div className="section-container flex flex-col lg:flex-row items-center justify-between w-full pt-28 pb-20">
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
              {t('tzASqgFMFscsTfYeC1yDz')}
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
            {t('LKoWo7vCu-DTEtHhSPzo2')}

          </motion.h1>

          {/* Subheading */}
          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.2}
            className="mt-6 text-lg text-muted-foreground sm:text-xl max-w-xl leading-relaxed"
          >
            {t('v4k3oKAuGaysNSZYLm9Z4')}
            <span className="font-semibold text-foreground">{t('YYJF7ZRLFwm7l5Qry3HhD')}</span>
           {t('0jctMNQnRSXidvECr_hSA')}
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
              className="group cursor-pointer inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-accent-foreground hover:opacity-90 transition-all duration-200 shadow-lg shadow-accent/20"
            >
              {t('5giyiV3_uYoCX_oixdQIg')}
              <ArrowRight
                size={15}
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-1"
              />
            </button>

            <button
              id="hero-contact"
              onClick={() => scrollTo("contact")}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-border bg-surface-elevated px-6 py-3 text-sm font-semibold text-foreground hover:border-accent/40 hover:bg-accent-muted transition-all duration-200"
            >
              {t('2pm9CCaNImCHrnKXOAsqt')}
            </button>

            <Link
              id="hero-resume"
              href="/Omar_Yehia_Elnagar_CV.pdf"
              download
              aria-label="Download CV / Resume"
              className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-accent transition-colors duration-200"
            >
              <Download size={15} aria-hidden="true" />
              {t('QlcGdK0Lc6jdCvK9UJ2kB')}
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
            {t('BCwZPvyXUQU4n64CHAVV8')}
            </span>
            <div className="h-px flex-1 max-w-[48px] bg-border" aria-hidden="true" />
            <div className="flex items-center gap-3">
              {socialLinks.map(({ icon: Icon, label, id, href }) => (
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
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0.5}

          className="relative mt-8 items-baseline"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-accent/10 via-transparent to-blue-500/10 rounded-b-full blur-3xl" />

          <Image
            src={'/images/Omar.jpeg'}
            preload
            className=" relative object-cover border-4 border-accent-muted  rounded-b-full  shadow-2xl shadow-accent/20"
            alt="Omar Elnagar"
            width={445}
            height={593}
            sizes="(max-width: 768px) 90vw, 445px"
          />

        </motion.div>


      </div>

      {/* Scroll indicator */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        animate="visible"
        custom={0.7}
        className=" flex flex-col items-center gap-2 "
        aria-hidden="true"
      >
        <span className="text-[10px] uppercase tracking-widest text-muted-foreground">
        {t('wxoSSb-LeDQ-oXdUxZ6ET')}
        </span>
        <div className="h-10 w-[1px] bg-gradient-to-b from-accent/50 to-transparent animate-pulse" />
      </motion.div>
    </section>
  );
}
