import { ArrowUpRight, Github, Star } from 'lucide-react';

export default function GithubReposSection({ username, repos, loading }) {
  if (!username) return null;

  return (
    <section id="github" className="border-b border-border/70">
      <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-primary">
              <Github className="h-3.5 w-3.5" />
              GitHub
            </span>
            <h2 className="mt-3 font-heading text-2xl font-semibold tracking-tight sm:text-3xl">
              Straight from the repos
            </h2>
          </div>
          <a
            href={`https://github.com/${username}`}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground transition-colors hover:text-primary"
          >
            @{username}
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        {loading ? (
          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {[0, 1, 2].map((i) => (
              <div key={i} className="h-28 animate-pulse rounded-xl border border-border bg-card" />
            ))}
          </div>
        ) : repos.length === 0 ? (
          <p className="mt-8 text-sm text-muted-foreground">No public repositories found.</p>
        ) : (
          <ul className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {repos.map((repo) => (
              <li key={repo.url}>
                <a
                  href={repo.url}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="group flex h-full flex-col justify-between gap-4 rounded-xl border border-border bg-card p-5 transition-colors hover:border-primary/50"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-mono text-sm font-medium text-foreground">{repo.name}</h3>
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-muted-foreground transition-colors group-hover:text-primary" />
                    </div>
                    <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
                      {repo.description || 'No description yet.'}
                    </p>
                  </div>
                  <div className="flex items-center gap-4 font-mono text-[10px] uppercase tracking-[0.1em] text-muted-foreground">
                    {repo.language && <span>{repo.language}</span>}
                    <span className="inline-flex items-center gap-1">
                      <Star className="h-3 w-3" />
                      {repo.stars}
                    </span>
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