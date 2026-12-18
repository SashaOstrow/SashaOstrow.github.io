import WorkCard from '@/components/site/WorkCard';
import UShareCard from '@/components/site/UShareCard';

const ORDER = [
  'Magazine',
  'The Springfield Drifters',
  'Black Flow Reality',
  "Randell's Reptiles",
  'Writing Design Concepts',
  'Photography',
  'u-share',
];

const rank = (project) => {
  const index = ORDER.indexOf(project.title);
  return index === -1 ? ORDER.length : index;
};

export default function WorkGrid({ projects }) {
  const ordered = [...projects].sort((a, b) => rank(a) - rank(b));

  return (
    <div className="mx-auto mt-10 grid w-full max-w-6xl grid-cols-1 gap-6 sm:grid-cols-2">
      {ordered.map((project) => (
        project.url === '/projects/u-share' ? (
          <UShareCard key={project.id} project={project} />
        ) : (
          <WorkCard key={project.id} project={project} large />
        )
      ))}
    </div>
  );
}