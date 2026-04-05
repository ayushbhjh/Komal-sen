"use client";

import { motion } from "framer-motion";
import { ThemeToggle } from "@/components/ui/theme-toggle";

const items = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Ventures", href: "#ventures" },
  { label: "Insights", href: "#thought-leadership" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  return (
    <motion.header
      initial={{ y: -18, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-x-0 top-0 z-50 mx-auto w-full max-w-7xl px-4 py-4"
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between rounded-full border border-border/80 bg-background/75 px-5 py-3 shadow-soft backdrop-blur-lg">
        <a href="#home" className="font-display text-lg tracking-wide text-foreground">
          Komal Sen
        </a>
        <nav aria-label="Main navigation" className="hidden items-center gap-6 md:flex">
          {items.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-sm text-foreground/80 transition hover:text-foreground"
            >
              {item.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <a
            href="#contact"
            className="hidden rounded-full bg-foreground px-4 py-2 text-xs font-medium text-background transition hover:opacity-90 md:inline-flex"
          >
            Connect
          </a>
        </div>
      </div>
    </motion.header>
  );
}
