import SkillTile from '@/components/site/SkillTile';
import { TOOL_LOGOS } from '@/components/site/toolLogos';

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