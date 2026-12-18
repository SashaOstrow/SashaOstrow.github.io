import { Link } from 'react-router-dom';
import { hasProjectContent } from '@/components/projects/ProjectContent';

export default function WorkCard({ project, large = false, onOpen }) {
  const hasOwnPage = project.title === 'Photography';
  const hasPage = hasOwnPage || hasProjectContent(project.title);
  const pagePath = hasOwnPage ? '/projects/photography' : `/projects/preview/${project.id}`;

  return (
    <div className="h-full rounded-[20px] p-5 text-center shadow-[0_4px_8px_rgba(0,0,0,0.1)]">
      {project.image &&
        (large ? (
          <div
            className="aspect-[15/16] w-full cursor-zoom-in overflow-hidden rounded-[10px]"
            onClick={onOpen}
          >
            <img
              src={project.image}
              alt={project.title}
              className="h-full w-full object-cover object-top"
            />
          </div>
        ) : (
          <img
            src={project.image}
            alt={project.title}
            onClick={onOpen}
            className={onOpen ? 'cursor-zoom-in' : undefined}
            style={{ width: '100%', height: 'auto', margin: 0, borderRadius: '10px' }}
          />
        ))}
      {!project.image && (
        <div className="flex aspect-[15/16] w-full items-center justify-center rounded-[10px] bg-muted text-sm text-muted-foreground">
          Working progress... see what I&apos;m doing now
        </div>
      )}
      <div className="h2">{project.title}</div>
      {project.bio && (
        <p className="mb-4 mt-2 px-2 [font-family:Montserrat,sans-serif] text-[13px] leading-snug text-[#a8aba8]">{project.bio}</p>
      )}
      {project.embed_url || project.in_progress || project.skills?.length || hasPage ? (
        <Link to={pagePath} className="b1 inline-block">
          Explore
        </Link>
      ) : (
        project.url && (
          <a href={project.url} target="_blank" rel="noreferrer noopener">
            <button className="b1" type="button">
              Explore
            </button>
          </a>
        )
      )}
    </div>
  );
}