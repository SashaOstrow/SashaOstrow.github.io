import { Briefcase } from 'lucide-react';

export default function ExperienceSection({ items }) {
  if (!items || items.length === 0) return null;

  return (
    <section id="experience" className="border-b border-border/70">
      <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-primary">
          <Briefcase className="h-3.5 w-3.5" />
          Experience
        </span>
        <h2 className="mt-3 font-heading text-2xl font-semibold tracking-tight sm:text-3xl">
          Where I have worked
        </h2>

        <ol className="mt-10 border-t border-border">
          {items.map((item) => (
            <li
              key={item.id}
              className="grid gap-2 border-b border-border py-6 md:grid-cols-[180px_1fr] md:gap-8"
            >
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                {item.period || '—'}
              </span>
              <div>
                <h3 className="font-heading text-base font-semibold tracking-tight">
                  {item.role}
                  {item.company ? <span className="text-muted-foreground"> · {item.company}</span> : null}
                </h3>
                {item.location && (
                  <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                    {item.location}
                  </p>
                )}
                {item.description && (
                  <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}