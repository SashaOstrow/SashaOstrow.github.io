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
    <section id="programs">
      <div className="h1">Skills</div>
      <div className="flex flex-wrap items-center justify-center gap-4 px-6 pb-16">
        {TOOLS.map((tool) => (
          <span
            key={tool.name}
            title={tool.name}
            className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#eae6dd] shadow-md transition-transform hover:-translate-y-1"
          >
            <img src={tool.src} alt={tool.name} className="h-9 w-9 object-contain" loading="lazy" />
          </span>
        ))}
      </div>
    </section>
  );
}