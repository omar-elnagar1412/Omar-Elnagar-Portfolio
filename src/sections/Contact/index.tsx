"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Send, CheckCircle2 } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/icons";
import { sendContactMessageRequest } from "@/service/contact/contact.service";

export function Contact() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle");
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setStatus("submitting");

    const response = await sendContactMessageRequest(formData);

    if (response?.success) {
      setStatus("success");
      setFormData({
        name: "",
        email: "",
        message: "",
      });
    } else {
      setStatus("idle");
    }
  };

  return (
    <section
      id="contact"
      aria-label="Contact Omar Elnagar"
      className="section-padding relative border-t border-border/50 bg-surface/40"
    >
      <div className="section-container">
        {/* Section header */}
        <div className="flex flex-col gap-2 text-center max-w-2xl mx-auto">
          <span className="section-label">05. Connect</span>
          <h2 className="section-heading">Get In Touch</h2>
          <p className="text-muted-foreground text-base mt-2">
            Interested in working together or have a question? Feel free to reach out directly or send a message below.
          </p>
        </div>

        <div className="mt-14 max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Contact info column */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-8">
            <div className="flex flex-col gap-6">
              <div className="flex items-start gap-4">
                <div className="h-10 w-10 rounded-xl bg-accent-muted flex items-center justify-center text-accent shrink-0">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground text-sm">Direct Email</h3>
                  <a
                    href="mailto:omaryehiaelnagar@gmail.com"
                    className="text-muted-foreground hover:text-accent text-sm transition-colors"
                  >
                    omaryehiaelnagar@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="h-10 w-10 rounded-xl bg-accent-muted flex items-center justify-center text-accent shrink-0">
                  <LinkedinIcon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground text-sm">LinkedIn</h3>
                  <a
                    href="https://www.linkedin.com/in/omar-elnagar1412/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-accent text-sm transition-colors"
                  >
                    https://www.linkedin.com/in/omar-elnagar1412/
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="h-10 w-10 rounded-xl bg-accent-muted flex items-center justify-center text-accent shrink-0">
                  <GithubIcon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground text-sm">GitHub</h3>
                  <a
                    href="https://github.com/omar-elnagar1412"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-accent text-sm transition-colors"
                  >
                    https://github.com/omar-elnagar1412
                  </a>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-border bg-surface p-6">
              <div className="flex items-center gap-2 text-accent font-semibold text-sm mb-1">
                <span className="h-2 w-2 rounded-full bg-accent animate-ping" />
                <span>Open for work</span>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Available for full-time frontend engineering roles and select contract opportunities.
              </p>
            </div>
          </div>

          {/* Contact form column */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-border bg-surface p-6 sm:p-8">
              {status === "success" ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-12 flex flex-col items-center justify-center text-center gap-3"
                >
                  <div className="h-12 w-12 rounded-full bg-accent-muted text-accent flex items-center justify-center">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <h4 className="text-xl font-bold text-foreground">Message Sent!</h4>
                  <p className="text-sm text-muted-foreground max-w-sm">
                    Thank you for reaching out. I will get back to you as soon as possible.
                  </p>
                  <button
                    onClick={() => setStatus("idle")}
                    className="mt-4 rounded-full border border-border bg-surface-elevated px-5 py-2 text-xs font-semibold text-foreground hover:border-accent/40 transition-all"
                  >
                    Send another message
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      placeholder="e.g. Alex Smith"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-accent focus:ring-1 focus:ring-accent transition-all"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
                      Your Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      placeholder="alex@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-accent focus:ring-1 focus:ring-accent transition-all"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      placeholder="Tell me about your project or inquiry..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-accent focus:ring-1 focus:ring-accent transition-all resize-none"
                    />
                  </div>

                  <button
                    id="contact-submit"
                    type="submit"
                    disabled={status === "submitting"}
                    className="mt-2 cursor-pointer inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-6 py-3 text-sm font-semibold text-accent-foreground hover:opacity-90 transition-all duration-200 shadow-md shadow-accent/20 disabled:opacity-50"
                  >
                    {status === "submitting" ? (
                      <span>Sending...</span>
                    ) : (
                      <>
                        <span>Send Message</span>
                        <Send className="h-4 w-4" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
