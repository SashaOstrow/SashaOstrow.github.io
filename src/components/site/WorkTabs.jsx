import { useState } from 'react';
import WorkCard from '@/components/site/WorkCard';

const TABS = [
  { key: 'illustration', label: 'Illustration' },
  { key: 'ui_ux', label: 'UI/UX' },
  { key: 'design', label: 'Design' },
];

export default function WorkTabs({ projects }) {
  const [active, setActive] = useState('illustration');
  const items = projects.filter((project) => project.category === active);

  return (
    <section id="projects" className="w-full px-6 py-14">
      <div className="h1-small">What would you like to see?</div>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        {TABS.map((tab) => {
          const selected = tab.key === active;
          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => setActive(tab.key)}
              className="rounded-full border px-5 py-2 [font-family:Montserrat,sans-serif] text-[14px] transition-colors"
              style={{
                borderColor: selected ? '#eae6dd' : 'rgba(168,171,168,0.45)',
                backgroundColor: selected ? '#eae6dd' : 'transparent',
                color: selected ? '#1a1d23' : '#a8aba8',
              }}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {items.length === 0 ? (
        <div className="h3-extra mt-10">Nothing here yet.</div>
      ) : (
        <div className="cards-container mt-10">
          {items.map((project) => (
            <WorkCard key={project.id} project={project} />
          ))}
        </div>
      )}
    </section>
  );
}