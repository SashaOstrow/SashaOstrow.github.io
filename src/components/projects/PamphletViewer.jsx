import { ContentLink } from '@/components/projects/ProjectContentBlocks';

export default function PamphletViewer({ title, src }) {
  return (
    <div className="mb-10">
      <p className="mb-3 [font-family:Georgia,serif] text-[18px] leading-tight text-[#eae6dd]">
        {title}
      </p>
      <div className="overflow-hidden rounded-[10px] border border-[#eae6dd]/20 bg-[#eae6dd]">
        <iframe
          src={`${src}#view=FitH`}
          title={title}
          className="h-[70vh] w-full"
          loading="lazy"
        />
      </div>
      <div className="mt-3">
        <ContentLink href={src}>Open {title} in a new tab</ContentLink>
      </div>
    </div>
  );
}