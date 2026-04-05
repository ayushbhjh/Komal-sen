"use client";

import { motion } from "framer-motion";
import { Reveal } from "@/components/ui/reveal";
import { ventures } from "@/lib/content";

export function VenturesSection() {
  return (
    <section id="ventures" className="section-shell">
      <Reveal>
        <p className="text-xs uppercase tracking-[0.18em] text-foreground/60">Ventures & Impact</p>
        <h2 className="mt-4 font-display text-4xl md:text-5xl">Building beyond the role</h2>
      </Reveal>

      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {ventures.map((venture, index) => (
          <Reveal key={venture.title} delay={index * 0.08}>
            <motion.article
              whileHover={{ y: -8 }}
              className="h-full rounded-3xl border border-border/70 bg-card p-6 shadow-soft"
            >
              <p className="text-xs uppercase tracking-[0.16em] text-accent">{venture.impact}</p>
              <h3 className="mt-4 font-display text-2xl">{venture.title}</h3>
              <p className="mt-4 text-sm leading-relaxed text-foreground/75">{venture.description}</p>
            </motion.article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
