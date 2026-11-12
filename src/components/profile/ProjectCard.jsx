import { ArrowUpRight } from 'lucide-react';

export default function ProjectCard({ project }) {
  return (
    <a
      href={project.url || '#'}
      target={project.url ? '_blank' : undefined}
      rel={project.url ? 'noreferrer noopener' : undefined}
      className="group flex h-full flex-col justify-between gap-6 rounded-xl border border-border bg-card p-6 transition-colors hover:border-primary/50"
    >
      <div>
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-heading text-lg font-semibold tracking-tight">{project.title}</h3>
          <ArrowUpRight className="h-4 w-4 shrink-0 text-muted-foreground transition-all group-hover:-translate-y-0.5 group-hover:text-primary" />
        </div>
        <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">{project.description}</p>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        {(project.tags || []).map((tag) => (
          <span
            key={tag}
            className="rounded border border-border px-2 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-muted-foreground"
          >
            {tag}
          </span>
        ))}
        {project.year && (
          <span className="ml-auto font-mono text-[11px] text-muted-foreground">{project.year}</span>
        )}
      </div>
    </a>
  );
}