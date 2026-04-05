import { Linkedin } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";

export function ContactSection() {
  return (
    <section id="contact" className="section-shell">
      <div className="rounded-[2rem] border border-border/70 bg-card p-8 shadow-soft md:p-12">
        <div className="grid gap-10 md:grid-cols-[1fr_1fr] md:items-end">
          <Reveal>
            <p className="text-xs uppercase tracking-[0.18em] text-foreground/60">Contact</p>
            <h2 className="mt-4 font-display text-4xl md:text-5xl">
              {"Let's build meaningful impact"}
            </h2>
            <p className="mt-5 max-w-md leading-relaxed text-foreground/75">
              For leadership engagements, speaking, mentorship, and strategic advisory conversations.
            </p>
            <a
              href="https://www.linkedin.com"
              target="_blank"
              rel="noreferrer"
              className="mt-8 inline-flex items-center gap-2 text-sm text-foreground/80 transition hover:text-foreground"
            >
              <Linkedin className="h-4 w-4" aria-hidden />
              LinkedIn
            </a>
          </Reveal>

          <Reveal delay={0.08}>
            <form className="grid gap-4" aria-label="Contact form">
              <label className="sr-only" htmlFor="name">
                Name
              </label>
              <input
                id="name"
                name="name"
                placeholder="Your Name"
                className="rounded-2xl border border-border bg-background px-4 py-3 text-sm outline-none transition focus:border-accent/70"
              />

              <label className="sr-only" htmlFor="email">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="Your Email"
                className="rounded-2xl border border-border bg-background px-4 py-3 text-sm outline-none transition focus:border-accent/70"
              />

              <label className="sr-only" htmlFor="message">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                placeholder="Message"
                rows={4}
                className="rounded-2xl border border-border bg-background px-4 py-3 text-sm outline-none transition focus:border-accent/70"
              />

              <button
                type="button"
                className="mt-2 rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background transition hover:opacity-90"
              >
                Send Message
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
