import { useEffect, useState } from 'react';
import { base44 } from '@/api/base44Client';
import useSiteStyles from '@/hooks/useSiteStyles';
import SiteNavbar from '@/components/site/SiteNavbar';
import HeroSection from '@/components/site/HeroSection';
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

      <main className="max-w-none px-0 pt-0 pb-0">
        <HeroSection />
      </main>

      <ToolsSection />

      <WorkTabs projects={projects} />

      <SiteFooter />
    </div>
  );
}