const TOOLS = [
  'Adobe Illustrator',
  'Adobe InDesign',
  'Adobe After Effects',
  'Adobe Premiere Pro',
  'Figma',
  'Canva',
  'CapCut',
  'Blender',
  'WordPress',
  'GitHub',
];

export default function ToolsSection() {
  return (
    <section id="programs">
      <div className="h1">Programs I use</div>
      <div className="flex flex-wrap justify-center gap-3 px-6 pb-16">
        {TOOLS.map((tool) => (
          <span
            key={tool}
            className="rounded-full border border-[#eae6dd]/25 bg-[#18594c]/35 px-5 py-2 font-['Montserrat'] text-[13px] text-[#eae6dd] transition-colors hover:border-[#eae6dd]/60 hover:bg-[#18594c]/60"
          >
            {tool}
          </span>
        ))}
      </div>
    </section>
  );
}