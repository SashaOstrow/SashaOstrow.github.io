import { Layers } from 'lucide-react';

const GROUPS = [
  { key: 'design_skills', label: 'Design & direction', hint: 'UX/UI, art direction' },
  { key: 'engineering_skills', label: 'Tools & build', hint: 'Figma, code, motion' },
  { key: 'foundations', label: 'CS foundations', hint: 'The theory behind it' },
];

export default function SkillsSection({ profile }) {
  const groups = GROUPS.map((group) => ({ ...group, items: profile[group.key] || [] }));
  const hasSkills = groups.some((group) => group.items.length > 0);

  return (
    <section id="skills" className="border-b border-border/70">
      <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-primary">
              <Layers className="h-3.5 w-3.5" />
              Skills
            </span>
            <h2 className="mt-3 font-heading text-2xl font-semibold tracking-tight sm:text-3xl">
              Design craft, backed by computer science
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
            Curious first: design craft, the tools, and the computer science that makes it buildable.
          </p>
        </div>

        {!hasSkills ? (
          <p className="mt-8 text-sm text-muted-foreground">No skills added yet.</p>
        ) : (
          <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {groups.map((group) => (
              <div key={group.key}>
                <div className="flex items-baseline justify-between gap-3 border-b border-border pb-3">
                  <h3 className="font-heading text-sm font-semibold tracking-tight text-foreground">
                    {group.label}
                  </h3>
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                    {group.hint}
                  </span>
                </div>
                {group.items.length === 0 ? (
                  <p className="mt-3 text-xs text-muted-foreground">Nothing added yet.</p>
                ) : (
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="rounded-full border border-border bg-card px-3.5 py-1.5 font-mono text-xs text-foreground/90 transition-colors hover:border-primary/50 hover:text-primary"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}