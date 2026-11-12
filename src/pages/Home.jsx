import { useEffect, useState } from 'react';
import { base44 } from '@/api/base44Client';
import useSiteStyles from '@/hooks/useSiteStyles';
import SiteNavbar from '@/components/site/SiteNavbar';
import SiteFooter from '@/components/site/SiteFooter';
import ToolsSection from '@/components/site/ToolsSection';
import WorkTabs from '@/components/site/WorkTabs';

export default function Home() {
  useSiteStyles();
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    base44.entities.Project.filter({}, { limit: 100 }).then(({ items }) => setProjects(items));
  }, []);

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

      <WorkTabs projects={projects} />

      <SiteFooter />
    </div>
  );
}