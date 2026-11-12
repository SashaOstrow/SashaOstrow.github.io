export default function SkillTile({ name, src, light }) {
  return (
    <span
      className="group relative flex h-14 w-14 cursor-default items-center justify-center rounded-[18px] transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-[1.04]"
      style={{
        background: light
          ? 'linear-gradient(150deg, rgba(255,255,255,0.78) 0%, rgba(255,255,255,0.36) 45%, rgba(255,255,255,0.24) 100%)'
          : 'linear-gradient(150deg, rgba(255,255,255,0.30) 0%, rgba(255,255,255,0.11) 45%, rgba(255,255,255,0.05) 100%)',
        backdropFilter: 'blur(20px) saturate(180%)',
        WebkitBackdropFilter: 'blur(20px) saturate(180%)',
        border: `1px solid ${light ? 'rgba(255,255,255,0.9)' : 'rgba(255,255,255,0.26)'}`,
        boxShadow: light
          ? 'inset 0 1px 0 rgba(255,255,255,0.95), inset 0 -1px 1px rgba(255,255,255,0.6), 0 10px 24px rgba(51,51,51,0.14), 0 2px 6px rgba(51,51,51,0.08)'
          : 'inset 0 1px 0 rgba(255,255,255,0.5), inset 0 -1px 1px rgba(255,255,255,0.16), 0 10px 24px rgba(0,0,0,0.35), 0 2px 6px rgba(0,0,0,0.22)',
      }}
    >
      <span
        className="pointer-events-none absolute inset-0 rounded-[18px]"
        style={{
          background:
            'radial-gradient(80% 60% at 30% 0%, rgba(255,255,255,0.55) 0%, rgba(255,255,255,0) 70%), radial-gradient(70% 50% at 50% 115%, rgba(255,255,255,0.28) 0%, rgba(255,255,255,0) 70%)',
        }}
      />
      <img src={src} alt={name} className="relative h-8 w-8 object-contain" loading="lazy" />
      <span className="pointer-events-none absolute -top-9 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#111111] px-2.5 py-1 text-[11px] leading-none text-[#ffffff] opacity-0 shadow-lg transition-opacity duration-200 group-hover:opacity-100">
        {name}
      </span>
    </span>
  );
}