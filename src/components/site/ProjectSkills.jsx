import SkillTile from '@/components/site/SkillTile';

const BASE44_LOGO = 'https://media.base44.com/images/public/marketing-site-assets/branded/favicon-branded-v2.png';

export default function ProjectSkills() {
  return (
    <div className="mb-8 flex items-center gap-4">
      <span className="[font-family:Montserrat,sans-serif] text-[11px] uppercase tracking-[0.14em] text-[#eae6dd]/60">
        Skills used:
      </span>
      <SkillTile name="Base44" src={BASE44_LOGO} />
    </div>
  );
}