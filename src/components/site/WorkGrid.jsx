import WorkCard from '@/components/site/WorkCard';
import UShareCard from '@/components/site/UShareCard';

export default function WorkGrid({ projects }) {
  return (
    <div className="mx-auto mt-10 grid w-full max-w-6xl grid-cols-1 gap-6 sm:grid-cols-2">
      {projects.map((project) => (
        project.url === '/projects/u-share' ? (
          <UShareCard key={project.id} project={project} />
        ) : (
          <WorkCard key={project.id} project={project} large />
        )
      ))}
    </div>
  );
}