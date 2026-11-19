import SkillTile from '@/components/site/SkillTile';

const TOOL_LOGOS = {
  Figma: 'https://api.iconify.design/simple-icons/figma.svg',
  Base44: 'https://media.base44.com/images/public/marketing-site-assets/branded/favicon-branded-v2.png',
};

export default function ProjectSkills({ skills = [] }) {
  const tools = skills.filter((name) => TOOL_LOGOS[name]);
  if (tools.length === 0) return null;

  return (
    <div className="mb-8 flex flex-wrap items-center gap-4">
      <span className="[font-family:Montserrat,sans-serif] text-[11px] uppercase tracking-[0.14em] text-[#eae6dd]/60">
        Skills used:
      </span>
      {tools.map((name) => (
        <SkillTile key={name} name={name} src={TOOL_LOGOS[name]} />
      ))}
    </div>
  );
}