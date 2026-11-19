import { Image } from '@/components/ui/image';
import { TOOL_LOGOS } from '@/components/site/toolLogos';

export default function CardSkills({ skills = [] }) {
  const tools = skills.filter((name) => TOOL_LOGOS[name]);
  if (tools.length === 0) return null;

  return (
    <div className="mt-2 flex items-center justify-center gap-2">
      <span className="[font-family:Montserrat,sans-serif] text-[10px] uppercase tracking-[0.14em] opacity-60">
        Skills used:
      </span>
      {tools.map((name) => (
        <Image
          key={name}
          src={TOOL_LOGOS[name]}
          alt={name}
          fittingType="fit"
          className="h-6 w-6 object-contain"
          loading="lazy"
        />
      ))}
    </div>
  );
}