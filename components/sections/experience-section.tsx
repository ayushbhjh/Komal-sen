"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { experience } from "@/lib/content";
import { Reveal } from "@/components/ui/reveal";

export function ExperienceSection() {
  const [active, setActive] = useState(0);

  return (
    <section id="experience" className="section-shell">
      <Reveal>
        <p className="text-xs uppercase tracking-[0.18em] text-foreground/60">Experience</p>
        <h2 className="mt-4 font-display text-4xl md:text-5xl">Leadership Timeline</h2>
      </Reveal>

      <div className="relative mt-12 grid gap-6 md:ml-8">
        <div aria-hidden className="absolute left-0 top-2 hidden h-[calc(100%-0.5rem)] w-px bg-border md:block" />
        {experience.map((item, index) => {
          const isActive = active === index;

          return (
            <Reveal key={item.company} delay={index * 0.06}>
              <motion.button
                type="button"
                onMouseEnter={() => setActive(index)}
                onFocus={() => setActive(index)}
                onClick={() => setActive(index)}
                className="group relative w-full rounded-3xl border border-border/70 bg-card p-6 text-left shadow-soft transition"
                animate={{
                  scale: isActive ? 1.01 : 1,
                  borderColor: isActive ? "hsl(var(--accent) / 0.55)" : "hsl(var(--border))",
                }}
              >
                <span className="absolute -left-[2.3rem] top-10 hidden h-3 w-3 rounded-full border border-accent/60 bg-background md:block" />
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h3 className="font-display text-2xl">{item.company}</h3>
                  <p className="text-sm text-foreground/60">{item.period}</p>
                </div>
                <p className="mt-1 text-sm font-medium text-accent">{item.role}</p>
                <p className="mt-4 text-sm leading-relaxed text-foreground/75">{item.summary}</p>

                <motion.ul
                  initial={false}
                  animate={{
                    height: isActive ? "auto" : 0,
                    opacity: isActive ? 1 : 0,
                    marginTop: isActive ? 16 : 0,
                  }}
                  className="space-y-2 overflow-hidden text-sm text-foreground/75"
                >
                  {item.highlights.map((point) => (
                    <li key={point}>- {point}</li>
                  ))}
                </motion.ul>
              </motion.button>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
