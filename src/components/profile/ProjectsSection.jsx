import { ArrowUpRight, FolderGit2 } from 'lucide-react';

export default function ProjectsSection({ projects }) {
  return (
    <section id="projects" className="border-b border-border/70">
      <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-primary">
              <FolderGit2 className="h-3.5 w-3.5" />
              Selected work
            </span>
            <h2 className="mt-3 font-heading text-2xl font-semibold tracking-tight sm:text-3xl">
              Projects
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
            Experiments I designed, built, and still keep tinkering with.
          </p>
        </div>

        {projects.length === 0 ? (
          <p className="mt-8 text-sm text-muted-foreground">No projects added yet.</p>
        ) : (
          <ul className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <li key={project.id}>
                <a
                  href={project.url || '#'}
                  target={project.url ? '_blank' : undefined}
                  rel={project.url ? 'noreferrer noopener' : undefined}
                  className="group flex h-full flex-col justify-between gap-6 rounded-xl border border-border bg-card p-6 transition-colors hover:border-primary/50"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-heading text-lg font-semibold tracking-tight">
                        {project.title}
                      </h3>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-muted-foreground transition-all group-hover:-translate-y-0.5 group-hover:text-primary" />
                    </div>
                    <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                      {project.description}
                    </p>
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
                      <span className="ml-auto font-mono text-[11px] text-muted-foreground">
                        {project.year}
                      </span>
                    )}
                  </div>
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}