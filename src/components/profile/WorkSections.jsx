import { FolderGit2, LayoutGrid, Palette, PenTool } from 'lucide-react';
import ProjectCard from '@/components/profile/ProjectCard';

const GROUPS = [
  {
    key: 'illustration',
    title: 'Illustration',
    icon: PenTool,
    blurb: 'Drawn work — characters, spot art and illustrated campaign visuals.',
  },
  {
    key: 'ui_ux',
    title: 'UI/UX',
    icon: LayoutGrid,
    blurb: 'Interfaces, flows and design systems, from first sketch to shipped screen.',
  },
  {
    key: 'design',
    title: 'Design',
    icon: Palette,
    blurb: 'Editorial, brand and campaign design across print and screen.',
  },
];

function WorkGroup({ group }) {
  const Icon = group.icon;
  return (
    <section id={group.key} className="border-b border-border/70 last:border-b-0">
      <div className="mx-auto w-full max-w-6xl px-5 py-14 sm:px-8 sm:py-16">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-primary">
              <Icon className="h-3.5 w-3.5" />
              {group.title}
              <span className="text-muted-foreground">({group.items.length})</span>
            </span>
            <h2 className="mt-3 font-heading text-2xl font-semibold tracking-tight sm:text-3xl">
              {group.title}
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">{group.blurb}</p>
        </div>

        {group.items.length === 0 ? (
          <p className="mt-8 text-sm text-muted-foreground">Nothing here yet.</p>
        ) : (
          <ul className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {group.items.map((project) => (
              <li key={project.id}>
                <ProjectCard project={project} />
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

export default function WorkSections({ projects }) {
  const groups = GROUPS.map((group) => ({
    ...group,
    items: projects.filter((project) => project.category === group.key),
  }));

  const unsorted = projects.filter(
    (project) => !GROUPS.some((group) => group.key === project.category),
  );

  const sections = unsorted.length
    ? [
        ...groups,
        {
          key: 'other',
          title: 'Other work',
          icon: FolderGit2,
          blurb: 'Pieces that have not been given a section yet.',
          items: unsorted,
        },
      ]
    : groups;

  return (
    <div id="projects">
      {sections.map((group) => (
        <WorkGroup key={group.key} group={group} />
      ))}
    </div>
  );
}