import Image from "next/image";
import { Reveal } from "@/components/ui/reveal";

export function AboutSection() {
  return (
    <section id="about" className="section-shell">
      <div className="grid gap-12 md:grid-cols-[1.2fr_0.8fr] md:items-center">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.18em] text-foreground/60">About</p>
          <h2 className="mt-4 font-display text-4xl md:text-5xl">
            Strategy-led leadership rooted in impact.
          </h2>
          <p className="mt-6 max-w-xl leading-relaxed text-foreground/78">
            Over the last 15+ years, Komal Sen has led people strategy across BFSI, social impact,
            and high-growth environments. Her leadership approach blends boardroom rigor with
            human-centered execution, enabling institutions to scale with clarity, resilience, and
            long-term trust.
          </p>
          <p className="mt-5 max-w-xl leading-relaxed text-foreground/78">
            From strengthening enterprise talent systems to mentoring founders and rural innovators,
            she builds leadership ecosystems that are not only high-performing but deeply meaningful.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="relative mx-auto h-[420px] w-full max-w-sm overflow-hidden rounded-[2rem] border border-border/70 bg-card shadow-soft">
            <Image
              src="/komal.jpeg"
              alt="Komal Sen"
              fill
              priority
              className="object-cover object-[center_22%]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/30 via-transparent to-transparent" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
