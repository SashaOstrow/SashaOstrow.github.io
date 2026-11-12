const TOOLS = [
  { name: 'Adobe Illustrator', src: 'https://api.iconify.design/logos/adobe-illustrator.svg' },
  { name: 'Adobe InDesign', src: 'https://api.iconify.design/logos/adobe-indesign.svg' },
  { name: 'Adobe After Effects', src: 'https://api.iconify.design/logos/adobe-after-effects.svg' },
  { name: 'Adobe Premiere Pro', src: 'https://api.iconify.design/logos/adobe-premiere.svg' },
  { name: 'Figma', src: 'https://api.iconify.design/logos/figma.svg' },
  { name: 'Canva', src: 'https://api.iconify.design/simple-icons/canva.svg?color=%2300C4CC' },
  { name: 'CapCut', src: 'https://api.iconify.design/arcticons/capcut.svg?color=%23111111' },
  { name: 'Blender', src: 'https://api.iconify.design/logos/blender.svg' },
  { name: 'WordPress', src: 'https://api.iconify.design/logos/wordpress-icon.svg' },
  { name: 'GitHub', src: 'https://api.iconify.design/logos/github-icon.svg' },
];

export default function ToolsSection() {
  return (
    <section id="programs" className="px-6 py-10">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-8 rounded-2xl border border-[rgba(51,51,51,0.16)] bg-[#eae6dd] px-7 py-9 sm:flex-row sm:items-center sm:gap-10 sm:px-10">
        <div className="sm:w-52 sm:shrink-0">
          <div className="[font-family:Georgia,serif] text-[34px] leading-none text-[#333333]">Skills</div>
          <p className="mt-3 text-[13px] leading-relaxed text-[#777777]">
            The programs I design, edit and build with.
          </p>
        </div>
        <div className="flex flex-1 flex-wrap items-center gap-3">
          {TOOLS.map((tool) => (
            <span
              key={tool.name}
              title={tool.name}
              className="flex h-14 w-14 items-center justify-center rounded-xl border border-[rgba(51,51,51,0.08)] bg-[#f9f9f9] transition-transform hover:-translate-y-1"
            >
              <img src={tool.src} alt={tool.name} className="h-8 w-8 object-contain" loading="lazy" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}