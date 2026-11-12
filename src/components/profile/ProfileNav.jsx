import { Link } from 'react-router-dom';
import { Pencil } from 'lucide-react';

export default function ProfileNav({ name }) {
  const initials = name
    ? name
        .split(' ')
        .map((part) => part[0])
        .join('')
        .slice(0, 2)
        .toUpperCase()
    : 'DV';

  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
        <Link to="/" className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-card font-mono text-xs font-medium tracking-tight text-primary">
            {initials}
          </span>
          <span className="font-mono text-xs uppercase tracking-[0.22em] text-muted-foreground">
            DevProfile
          </span>
        </Link>

        <nav className="hidden items-center gap-7 text-sm text-muted-foreground md:flex">
          <a className="transition-colors hover:text-foreground" href="/#skills">
            Skills
          </a>
          <a className="transition-colors hover:text-foreground" href="/#projects">
            Projects
          </a>
          <a className="transition-colors hover:text-foreground" href="/#contact">
            Contact
          </a>
        </nav>

        <Link
          to="/edit-profile"
          className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-primary/60 hover:text-primary"
        >
          <Pencil className="h-3.5 w-3.5" />
          Edit profile
        </Link>
      </div>
    </header>
  );
}