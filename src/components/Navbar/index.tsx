"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { useNavLinks } from "@/data/navigation";
import { useTranslations } from "next-intl";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";
export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const t = useTranslations();
  const navLinks = useNavLinks()
  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Active section tracking via IntersectionObserver
  useEffect(() => {
    const sectionIds = navLinks.map((l) => l.href.slice(1));
    const observers: IntersectionObserver[] = [];

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveSection(id);
        },
        { rootMargin: "-40% 0px -55% 0px" }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach((obs) => obs.disconnect());
  }, []);

  const handleNavClick = (href: string) => {
    setIsMenuOpen(false);
    const el = document.getElementById(href.slice(1));
    el?.scrollIntoView({ behavior: "smooth" });
  };

 return (
  <header
    className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-300 ${
      isScrolled
        ? "border-border bg-background/85 shadow-sm backdrop-blur-md"
        : "border-transparent bg-transparent"
    }`}
  >
    <div className="section-container">
      <div className="flex h-16 items-center justify-between gap-3 md:grid md:grid-cols-[1fr_auto_1fr]">

        {/* Logo */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            document.getElementById("hero")?.scrollIntoView({
              behavior: "smooth",
            });
          }}
          className="shrink-0 text-lg font-bold tracking-tight text-foreground transition-colors hover:text-accent"
        >
          {t("74w7KYY97FRwzyE2XvAPt")}
          <span className="text-accent">.</span>
        </a>

        {/* Desktop Navigation */}
        <nav
          aria-label="Main navigation"
          className="hidden items-center justify-center gap-6 md:flex"
        >
          {navLinks.map((link) => {
            const id = link.href.slice(1);
            const isActive = activeSection === id;

            return (
              <button
                key={link.href}
                type="button"
                onClick={() => handleNavClick(link.href)}
                className={`whitespace-nowrap text-sm transition-colors duration-200 ${
                  isActive
                    ? "font-medium text-accent"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {link.label}
              </button>
            );
          })}
        </nav>

        {/* Right Side Controls */}
        <div className="flex items-center gap-2 sm:gap-3 md:justify-self-end">

          <LanguageSwitcher />

          <ThemeToggle />

          {/* Hire Me */}
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick("#contact");
            }}
            className="hidden items-center gap-2 rounded-full border border-accent/30 bg-accent-muted px-4 py-2 text-sm font-medium text-accent transition-all duration-200 hover:bg-accent hover:text-accent-foreground md:inline-flex"
          >
            {t("bK3ckKvX6FWY3MtmFCbGn")}
          </a>

          {/* Mobile Menu Button */}
          <button
            type="button"
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-all duration-200 hover:border-accent/50 hover:text-foreground md:hidden"
          >
            {isMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>
    </div>

    {/* Mobile Navigation */}
    {isMenuOpen && (
      <div
        id="mobile-navigation"
        className="border-t border-border bg-background/95 backdrop-blur-md md:hidden"
      >
        <nav
          aria-label="Mobile navigation"
          className="section-container flex flex-col gap-1 py-4"
        >
          {navLinks.map((link) => {
            const id = link.href.slice(1);
            const isActive = activeSection === id;

            return (
              <button
                key={link.href}
                type="button"
                onClick={() => handleNavClick(link.href)}
                className={`w-full rounded-lg px-3 py-2.5 text-start text-sm transition-colors ${
                  isActive
                    ? "bg-accent-muted font-medium text-accent"
                    : "text-muted-foreground hover:bg-surface-elevated hover:text-foreground"
                }`}
              >
                {link.label}
              </button>
            );
          })}

          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick("#contact");
            }}
            className="mt-2 w-full rounded-full border border-accent/30 bg-accent-muted px-4 py-2.5 text-center text-sm font-medium text-accent transition-all duration-200 hover:bg-accent hover:text-accent-foreground"
          >
            {t("bK3ckKvX6FWY3MtmFCbGn")}
          </a>
        </nav>
      </div>
    )}
  </header>
);
}