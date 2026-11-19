import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { ArrowLeft, ExternalLink, Loader2 } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import WorkInProgress from '@/components/site/WorkInProgress';
import ProjectSkills from '@/components/site/ProjectSkills';
import ProjectContent, { hasProjectContent } from '@/components/projects/ProjectContent';
import SiteFooter from '@/components/site/SiteFooter';
import SiteNavbar from '@/components/site/SiteNavbar';
import useSiteStyles from '@/hooks/useSiteStyles';

export default function ProjectPreview() {
  useSiteStyles();
  const { id } = useParams();
  const { data: project, isPending, error } = useQuery({
    queryKey: ['project', id],
    queryFn: () => base44.entities.Project.get(id),
  });

  useEffect(() => {
    if (isPending || project) return;
    const meta = document.createElement('meta');
    meta.name = 'prerender-status-code';
    meta.content = '404';
    document.head.appendChild(meta);
    return () => meta.remove();
  }, [isPending, project]);

  if (error) throw error;

  return (
    <>
      <SiteNavbar alwaysVisible />
      <main className="min-h-screen max-w-none bg-transparent px-4 py-8 text-foreground sm:px-10 sm:py-12">
        <div className="project-content mx-auto w-full max-w-[1700px] overflow-hidden">
          <Link
            to="/#projects"
            className="liquid-glass fixed bottom-6 left-6 z-50 inline-flex items-center gap-2 rounded-full px-4 py-2.5 [font-family:Montserrat,sans-serif] text-[11px] uppercase tracking-[0.14em] text-[#eae6dd] transition-colors hover:bg-[#eae6dd] hover:text-[#1a1d23]"
          >
            <ArrowLeft className="h-4 w-4" />Back to UI/UX
          </Link>

          {isPending ? (
            <div role="status" className="flex min-h-72 items-center justify-center">
              <Loader2 className="h-6 w-6 animate-spin" />
              <span className="sr-only">Loading project</span>
            </div>
          ) : !project ? (
            <h1 className="font-heading text-3xl">Project not found</h1>
          ) : (
            <>
              <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
                <h1 className="[font-family:Georgia,serif] text-[44px] leading-[1.05] text-[#eae6dd] sm:text-[60px]">{project.title}</h1>
                {project.embed_url && (
                  <a
                    href={project.embed_url}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-2 text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
                  >
                    Open live app<ExternalLink className="h-4 w-4" />
                  </a>
                )}
              </div>

              {project.description && (
                <p className="mb-8 max-w-2xl [font-family:Montserrat,sans-serif] text-[15px] leading-relaxed text-[#eae6dd]/90">{project.description}</p>
              )}

              <ProjectSkills skills={project.skills} />

              {project.in_progress && project.embed_url && (
                <p className="mb-4 [font-family:Georgia,serif] text-[22px] leading-[1.05] text-[#eae6dd] sm:text-[30px]">
                  drafted app
                </p>
              )}

              {project.embed_url ? (
                <div className="overflow-hidden rounded-[10px] border border-border bg-transparent">
                  <iframe
                    src={project.embed_url}
                    title={project.title}
                    className="h-[85vh] w-full"
                    loading="lazy"
                    allow="fullscreen"
                  />
                </div>
              ) : project.in_progress || hasProjectContent(project.title) ? null : (
                <p className="text-muted-foreground">No live preview for this project yet.</p>
              )}

              <ProjectContent title={project.title} />

              {project.in_progress && <WorkInProgress />}
            </>
          )}
        </div>
      </main>
      <SiteFooter />
    </>
  );
}