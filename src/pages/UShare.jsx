import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { ArrowLeft, Loader2 } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import CanvaSlideshow from '@/components/site/CanvaSlideshow';
import ProjectSkills from '@/components/site/ProjectSkills';
import SiteNavbar from '@/components/site/SiteNavbar';
import BackButton from '@/components/site/BackButton';
import useSiteStyles from '@/hooks/useSiteStyles';

export default function UShare() {
  useSiteStyles();
  const { data: project, isPending, error } = useQuery({
    queryKey: ['project', 'u-share'],
    queryFn: async () => {
      const { items } = await base44.entities.Project.filter({ url: '/projects/u-share', category: 'design' }, { limit: 1 });
      return items[0] ?? null;
    },
  });

  useEffect(() => {
    if (isPending || error || project) return;
    const meta = document.createElement('meta');
    meta.name = 'prerender-status-code';
    meta.content = '404';
    document.head.appendChild(meta);
    return () => meta.remove();
  }, [isPending, error, project]);

  if (error) throw error;
  return (
    <>
      <SiteNavbar alwaysVisible />
      <main className="u-share-page min-h-screen text-foreground">
        <div className="mx-auto max-w-6xl">
          <Link to="/#projects" className="mb-8 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"><ArrowLeft className="h-4 w-4" />Back to Design</Link>
          {isPending ? (
            <div role="status" className="flex min-h-72 items-center justify-center"><Loader2 className="h-6 w-6 animate-spin" /><span className="sr-only">Loading u-share</span></div>
          ) : project ? (
            <>
              <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
                <h1 className="h1-small font-normal !text-left !text-foreground">{project.title}</h1>
                <ProjectSkills skills={project.skills} />
              </div>
              <p className="mx-auto mb-10 max-w-3xl text-center [font-family:Montserrat,sans-serif] text-[15px] leading-relaxed text-[#eae6dd]/90">
                During my time abroad in Tokyo, Japan I worked for U-share, a Tokyo-based housing company focused on
                providing accessible housing and shared living experiences for both local and international residents.
                Through its housing services and community-oriented spaces, U-share helps people connect, settle into
                life in Japan, and experience a more welcoming living environment.
              </p>
              <hr className="mx-auto mb-8 max-w-3xl border-0 border-t border-[#eae6dd]/15" />
              <p className="mx-auto mb-10 max-w-3xl text-center [font-family:Montserrat,sans-serif] text-[15px] leading-relaxed text-[#eae6dd]/90">
                Created and edited video content for TikTok and Instagram to support social media engagement and brand
                visibility. Conducted international phone calls, assisted with event hosting, and documented events
                through photo and video content.
              </p>
              <CanvaSlideshow title={project.title} />
              <BackButton />
            </>
          ) : <h1 className="font-heading text-3xl">Project not found</h1>}
        </div>
      </main>
    </>
  );
}