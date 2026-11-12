import WorkCard from '@/components/site/WorkCard';

export default function WorkGrid({ projects, onOpen }) {
  return (
    <div className="mx-auto mt-10 grid w-full max-w-6xl grid-cols-1 gap-6 sm:grid-cols-2">
      {projects.map((project, i) => (
        <WorkCard
          key={project.id}
          project={project}
          large
          onView={onOpen ? () => onOpen(i) : undefined}
        />
      ))}
    </div>
  );
}