"use client";

import { motion } from "framer-motion";
import { Reveal } from "@/components/ui/reveal";
import { articles } from "@/lib/content";

export function ThoughtLeadershipSection() {
  return (
    <section id="thought-leadership" className="section-shell">
      <Reveal>
        <p className="text-xs uppercase tracking-[0.18em] text-foreground/60">Thought Leadership</p>
        <h2 className="mt-4 font-display text-4xl md:text-5xl">Ideas that shape people strategy</h2>
      </Reveal>

      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {articles.map((article, index) => (
          <Reveal key={article.title} delay={index * 0.06}>
            <motion.article
              whileHover={{ y: -6 }}
              className="group rounded-3xl border border-border/70 bg-card p-6 shadow-soft"
            >
              <p className="text-xs uppercase tracking-[0.16em] text-accent">{article.category}</p>
              <h3 className="mt-4 font-display text-2xl leading-snug">{article.title}</h3>
              <p className="mt-5 text-sm text-foreground/60">{article.readTime}</p>
              <button className="mt-8 text-sm text-foreground/80 transition group-hover:text-foreground">
                Read Insight {"->"}
              </button>
            </motion.article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
