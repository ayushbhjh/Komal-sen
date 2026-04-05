"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Reveal } from "@/components/ui/reveal";
import { testimonials } from "@/lib/content";

export function TestimonialsSection() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % testimonials.length);
    }, 4500);

    return () => clearInterval(timer);
  }, []);

  const active = testimonials[index];

  return (
    <section className="section-shell">
      <Reveal>
        <p className="text-xs uppercase tracking-[0.18em] text-foreground/60">Testimonials</p>
        <h2 className="mt-4 font-display text-4xl md:text-5xl">Trusted by leaders</h2>
      </Reveal>

      <div className="mt-12 rounded-[2rem] border border-border/70 bg-card p-8 shadow-soft md:p-12">
        <motion.blockquote
          key={active.quote}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="max-w-4xl"
        >
          <p className="font-display text-3xl leading-tight md:text-4xl">
            &quot;{active.quote}&quot;
          </p>
          <footer className="mt-6 text-sm uppercase tracking-[0.14em] text-foreground/60">
            {active.name}
          </footer>
        </motion.blockquote>

        <div className="mt-8 flex gap-2">
          {testimonials.map((item, dotIndex) => (
            <button
              key={item.name}
              aria-label={`View testimonial ${dotIndex + 1}`}
              onClick={() => setIndex(dotIndex)}
              className={`h-1.5 rounded-full transition ${
                dotIndex === index ? "w-9 bg-accent" : "w-4 bg-border"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
