export default function SkillTile({ name, src, light }) {
  return (
    <span
      className={`group relative flex h-14 w-14 items-center justify-center rounded-[18px] liquid-glass${
        light ? ' liquid-glass-light' : ''
      }`}
    >
      <span className="glass-sheen" />
      <img src={src} alt={name} className="relative h-8 w-8 object-contain" loading="lazy" />
      <span className="pointer-events-none absolute -top-9 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#111111] px-2.5 py-1 text-[11px] leading-none text-[#ffffff] opacity-0 shadow-lg transition-opacity duration-200 group-hover:opacity-100">
        {name}
      </span>
    </span>
  );
}