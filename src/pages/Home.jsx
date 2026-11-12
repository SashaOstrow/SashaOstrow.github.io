import { useEffect, useState } from 'react';
import { base44 } from '@/api/base44Client';
import useSiteStyles from '@/hooks/useSiteStyles';
import SiteNavbar from '@/components/site/SiteNavbar';
import SiteFooter from '@/components/site/SiteFooter';
import WorkCard from '@/components/site/WorkCard';
import ToolsSection from '@/components/site/ToolsSection';

const SECTIONS = [
  { key: 'illustration', label: 'Illustration' },
  { key: 'ui_ux', label: 'UI/UX' },
  { key: 'design', label: 'Design' },
];

export default function Home() {
  useSiteStyles();
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    base44.entities.Project.filter({}, { limit: 100 }).then(({ items }) => setProjects(items));
  }, []);

  const sections = SECTIONS.map((section) => ({
    ...section,
    items: projects.filter((project) => project.category === section.key),
  }));

  const unsorted = projects.filter(
    (project) => !SECTIONS.some((section) => section.key === project.category),
  );
  if (unsorted.length) sections.push({ key: 'other', label: 'Other work', items: unsorted });

  return (
    <div>
      <SiteNavbar />

      <main>
        <div className="h1">Sasha Ostrow</div>
        <summary className="slideshow-toggle">
          <a href="#projects" className="jump-button">
            View My Projects
          </a>
        </summary>
        <div className="h2">Welcome to my profolio!</div>
        <div className="h2">
          I'm Sasha Ostrow, a student at the University of Oregon majoring in advertising and a minor in
          computer information technology and business.
        </div>
        <img src="https://sashaostrow.github.io/public/SO_GIF.gif" alt="Gif logo" />
      </main>

      <ToolsSection />

      <section id="projects">
        {sections.map((section) => (
          <div key={section.key}>
            <div className="h1">{section.label}</div>
            {section.items.length === 0 ? (
              <div className="h3-extra">Nothing here yet.</div>
            ) : (
              <div className="cards-container">
                {section.items.map((project) => (
                  <WorkCard key={project.id} project={project} />
                ))}
              </div>
            )}
          </div>
        ))}
      </section>

      <SiteFooter />
    </div>
  );
}