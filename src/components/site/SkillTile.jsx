import { Image } from '@/components/ui/image';

export default function SkillTile({ name, src, light }) {
  return (
    <span
      className={`group relative flex h-14 w-14 shrink-0 items-center justify-center rounded-[14px] liquid-glass${
        light ? ' liquid-glass-light' : ''
      }`}
    >
      <Image
        src={src}
        alt={name}
        fittingType="fit"
        className={`skill-logo${name === 'Base44' ? ' skill-logo-brand' : ''}`}
        loading="lazy"
      />
      <span className="pointer-events-none absolute -top-9 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded-full bg-background px-2.5 py-1 text-[11px] leading-none text-foreground opacity-0 shadow-lg transition-opacity duration-200 group-hover:opacity-100">
        {name}
      </span>
    </span>
  );
}