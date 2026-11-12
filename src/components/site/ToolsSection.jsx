import { useState } from 'react';
import SkillTile from '@/components/site/SkillTile';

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
  {
    name: 'Base44',
    src: 'https://media.base44.com/images/public/marketing-site-assets/branded/favicon-branded-v2.png',
  },
];

const STORAGE_KEY = 'skills_section_color';
const DEFAULT_COLOR = '#1a1a1a';

function isLight(hex) {
  const value = hex.replace('#', '');
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(value.slice(i, i + 2), 16));
  return (r * 299 + g * 587 + b * 114) / 1000 > 150;
}

export default function ToolsSection() {
  const [color, setColor] = useState(() => localStorage.getItem(STORAGE_KEY) || DEFAULT_COLOR);
  const light = isLight(color);

  function updateColor(next) {
    setColor(next);
    localStorage.setItem(STORAGE_KEY, next);
  }

  return (
    <section
      id="programs"
      style={{ backgroundColor: color }}
      className="relative w-full overflow-hidden border-y border-[rgba(255,255,255,0.16)] px-6 py-12"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: light
            ? 'radial-gradient(34% 50% at 18% 10%, rgba(51,51,51,0.10) 0%, rgba(51,51,51,0) 70%), radial-gradient(30% 46% at 80% 88%, rgba(51,51,51,0.08) 0%, rgba(51,51,51,0) 70%), radial-gradient(26% 42% at 52% 46%, rgba(51,51,51,0.05) 0%, rgba(51,51,51,0) 72%)'
            : 'radial-gradient(34% 50% at 18% 10%, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0) 70%), radial-gradient(30% 46% at 80% 88%, rgba(255,255,255,0.14) 0%, rgba(255,255,255,0) 70%), radial-gradient(26% 42% at 52% 46%, rgba(255,255,255,0.09) 0%, rgba(255,255,255,0) 72%)',
        }}
      />
      <div className="relative mx-auto flex w-full max-w-5xl flex-col gap-8 sm:flex-row sm:items-center sm:gap-10">
        <div className="sm:w-52 sm:shrink-0">
          <div
            className="[font-family:Georgia,serif] text-[34px] leading-none"
            style={{ color: light ? '#333333' : '#eae6dd' }}
          >
            Skills
          </div>
          <p
            className="mt-3 text-[13px] leading-relaxed"
            style={{ color: light ? '#5f5b55' : '#a8a39a' }}
          >
            The programs I design, edit and build with.
          </p>
          <label
            className="mt-5 inline-flex cursor-pointer items-center gap-2 rounded-full border px-3 py-1.5"
            style={{
              borderColor: light ? 'rgba(51,51,51,0.25)' : 'rgba(255,255,255,0.22)',
              color: light ? '#5f5b55' : '#a8a39a',
            }}
          >
            <input
              type="color"
              value={color}
              onChange={(event) => updateColor(event.target.value)}
              className="h-5 w-5 cursor-pointer appearance-none rounded-full border-0 bg-transparent p-0"
              aria-label="Section background color"
            />
            <span className="[font-family:monospace] text-[10px] uppercase tracking-[0.14em]">
              Section color
            </span>
          </label>
        </div>
        <div className="flex flex-1 flex-wrap items-center gap-3">
          {TOOLS.map((tool) => (
            <SkillTile key={tool.name} name={tool.name} src={tool.src} light={light} />
          ))}
        </div>
      </div>
    </section>
  );
}