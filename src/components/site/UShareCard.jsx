import { Link } from 'react-router-dom';
import { Image } from '@/components/ui/image';

export default function UShareCard({ project }) {
  return (
    <div className="h-full rounded-[20px] p-5 text-center shadow-[0_4px_8px_rgba(0,0,0,0.1)]">
      <div className="aspect-[15/16] w-full overflow-hidden rounded-[10px]">
        {project.image ? (
          <Image src={project.image} alt={project.title} className="h-full w-full object-cover" />
        ) : (
          <div className="flex h-full items-center justify-center bg-muted text-sm text-muted-foreground">
            Working progress... see what I&apos;m doing now
          </div>
        )}
      </div>
      <div className="h2">{project.title}</div>
      {project.bio && (
        <p className="mb-4 mt-2 px-2 [font-family:Montserrat,sans-serif] text-[13px] leading-snug text-[#a8aba8]">{project.bio}</p>
      )}
      <Link to="/projects/u-share" className="b1 inline-block">Explore</Link>
    </div>
  );
}