import { Reveal } from "@/components/ui/reveal";
import { expertise } from "@/lib/content";

export function ExpertiseSection() {
  return (
    <section className="section-shell">
      <Reveal>
        <p className="text-xs uppercase tracking-[0.18em] text-foreground/60">Expertise</p>
        <h2 className="mt-4 font-display text-4xl md:text-5xl">Strategic capabilities</h2>
      </Reveal>

      <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {expertise.map((item, index) => {
          const Icon = item.icon;

          return (
            <Reveal key={item.title} delay={index * 0.05}>
              <article className="h-full rounded-3xl border border-border/70 bg-card p-6 shadow-soft">
                <Icon className="h-5 w-5 text-accent" aria-hidden />
                <h3 className="mt-4 font-display text-2xl">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-foreground/75">{item.body}</p>
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
