import { Image } from '@/components/ui/image';

function Tile({ project, className = '', imageClassName = '', fittingType = 'fit', onOpen }) {
  return (
    <figure
      className={`relative w-full cursor-zoom-in overflow-hidden rounded-[10px] ${className}`}
      onClick={onOpen}
      data-track-click="Project image"
    >
      <Image
        src={project.image}
        alt={project.title}
        fittingType={fittingType}
        className={imageClassName}
      />
      <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/25 to-transparent p-4 text-center [font-family:Montserrat,sans-serif] text-[12px] uppercase tracking-[0.12em] text-[#eae6dd]">
        {project.title}
        {project.url && (
          <a
            href={project.url}
            target="_blank"
            rel="noreferrer noopener"
            onClick={(event) => event.stopPropagation()}
            className="pointer-events-auto mt-1 block text-[11px] normal-case tracking-normal text-[#eae6dd]/85 underline underline-offset-4 hover:text-[#eae6dd]/85"
          >
            Read the issue
          </a>
        )}
      </figcaption>
    </figure>
  );
}

export default function WorkCollage({ lead, feature, onOpen }) {
  return (
    <div className="mx-auto mt-10 grid w-full max-w-[1200px] grid-cols-1 gap-6 sm:grid-cols-2">
      {lead.map((project, i) => (
        <Tile
          key={project.id}
          project={project}
          className={feature ? 'sm:col-start-1' : 'aspect-[4/3]'}
          imageClassName={feature ? 'block w-full' : 'absolute inset-0 h-full w-full'}
          fittingType={feature ? 'fit' : 'fill'}
          onOpen={() => onOpen(i)}
        />
      ))}
      {feature && (
        <Tile
          key={feature.id}
          project={feature}
          className="aspect-[3/4] sm:col-start-2 sm:row-start-1 sm:row-span-2 sm:aspect-auto sm:h-full"
          imageClassName="absolute inset-0 h-full w-full"
          fittingType="fill"
          onOpen={() => onOpen(lead.length)}
        />
      )}
    </div>
  );
}