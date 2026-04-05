"use client";

import { motion } from "framer-motion";

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center bg-hero-radial pt-28"
      aria-label="Hero section"
    >
      <div className="section-shell w-full py-24 md:py-32">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="mb-6 inline-flex rounded-full border border-border/70 bg-background/70 px-4 py-2 text-xs uppercase tracking-[0.22em] text-foreground/75"
        >
          Executive Portfolio
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-4xl font-display text-5xl leading-tight tracking-tight md:text-7xl"
        >
          Building People, <span className="gradient-text">Powering Impact</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="mt-7 max-w-2xl text-base text-foreground/80 md:text-xl"
        >
          Deputy Head - HR | Founder | Talent Strategist
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.18 }}
          className="mt-12 flex flex-wrap gap-4"
        >
          <a
            href="#experience"
            className="rounded-full bg-foreground px-7 py-3 text-sm font-medium text-background transition hover:opacity-90"
          >
            View Work
          </a>
          <a
            href="#contact"
            className="rounded-full border border-border bg-background/70 px-7 py-3 text-sm font-medium text-foreground transition hover:border-accent/60"
          >
            Connect
          </a>
        </motion.div>
      </div>
    </section>
  );
}
