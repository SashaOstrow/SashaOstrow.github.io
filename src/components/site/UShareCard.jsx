import { Link } from 'react-router-dom';
import { Image } from '@/components/ui/image';

export default function UShareCard({ project }) {
  return (
    <div className="h-full rounded-[20px] p-5 text-center shadow-[0_4px_8px_rgba(0,0,0,0.1)]">
      <div className="aspect-[4/3] w-full overflow-hidden rounded-[10px]">
        {project.image ? (
          <Image src={project.image} alt={project.title} className="h-full w-full object-cover" />
        ) : (
          <div className="flex h-full items-center justify-center bg-muted text-sm text-muted-foreground">
            Project images to be added
          </div>
        )}
      </div>
      <div className="h2" style={{ fontFamily: 'Georgia, serif' }}>{project.title}</div>
      <Link to="/projects/u-share" className="b1 inline-block">Explore</Link>
    </div>
  );
}