import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { ArrowLeft, ExternalLink, Loader2 } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import WorkInProgress from '@/components/site/WorkInProgress';
import SiteFooter from '@/components/site/SiteFooter';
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
      <main className="min-h-screen bg-white px-4 py-8 text-[#111111] sm:px-10 sm:py-12">
        <div className="mx-auto max-w-6xl">
          <Link to="/#projects" className="mb-8 inline-flex items-center gap-2 text-sm text-[#737373] hover:text-[#111111]">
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
                <h1 className="font-heading text-4xl font-semibold sm:text-5xl">{project.title}</h1>
                {project.embed_url && (
                  <a
                    href={project.embed_url}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-2 text-sm text-[#737373] underline-offset-4 hover:text-[#111111] hover:underline"
                  >
                    Open live app<ExternalLink className="h-4 w-4" />
                  </a>
                )}
              </div>

              {project.description && (
                <p className="mb-8 max-w-2xl text-[#555555]">{project.description}</p>
              )}

              {project.embed_url ? (
                <div className="overflow-hidden rounded-[10px] border border-[#dadada] bg-white">
                  <iframe
                    src={project.embed_url}
                    title={project.title}
                    className="h-[75vh] w-full"
                    loading="lazy"
                    allow="fullscreen"
                  />
                </div>
              ) : (
                <p className="text-[#737373]">No live preview for this project yet.</p>
              )}

              {project.title === 'Greenhill Humane Society' && <WorkInProgress />}
            </>
          )}
        </div>
      </main>
      <SiteFooter />
    </>
  );
}