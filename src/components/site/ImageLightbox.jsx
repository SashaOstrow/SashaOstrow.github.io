import { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function ImageLightbox({ projects = [], index = null, onIndexChange, onClose }) {
  const open = index !== null && projects[index];
  const lastWheel = useRef(0);

  useEffect(() => {
    if (!open) return;
    const onKey = (event) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowLeft') onIndexChange(index - 1);
      if (event.key === 'ArrowRight') onIndexChange(index + 1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, index, onClose, onIndexChange]);

  useEffect(() => {
    if (!open || projects.length < 2) return;
    const onWheel = (event) => {
      event.preventDefault();
      if (Math.abs(event.deltaY) < 8) return;
      const now = Date.now();
      if (now - lastWheel.current < 450) return;
      lastWheel.current = now;
      onIndexChange(index + (event.deltaY > 0 ? 1 : -1));
    };
    window.addEventListener('wheel', onWheel, { passive: false });
    return () => window.removeEventListener('wheel', onWheel);
  }, [open, index, onIndexChange, projects.length]);

  if (!open) return null;

  const project = projects[index];
  const loop = projects.length > 1;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
      onClick={onClose}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-6 backdrop-blur-sm"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close"
        className="absolute right-5 top-4 [font-family:Montserrat,sans-serif] text-[30px] leading-none text-white/70 transition-colors hover:text-white"
      >
        &times;
      </button>

      {loop && (
        <>
          <button
            type="button"
            aria-label="Previous image"
            onClick={(event) => {
              event.stopPropagation();
              onIndexChange(index - 1);
            }}
            className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full border border-white/25 bg-black/30 p-2.5 text-white/80 transition-colors hover:bg-white/15 hover:text-white sm:left-6"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          <button
            type="button"
            aria-label="Next image"
            onClick={(event) => {
              event.stopPropagation();
              onIndexChange(index + 1);
            }}
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full border border-white/25 bg-black/30 p-2.5 text-white/80 transition-colors hover:bg-white/15 hover:text-white sm:right-6"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        </>
      )}

      <figure className="max-h-full max-w-6xl" onClick={(event) => event.stopPropagation()}>
        <img
          key={project.id}
          src={project.image}
          alt={project.title}
          className="mx-auto max-h-[84vh] w-auto max-w-full object-contain"
        />
        <figcaption className="mt-4 text-center [font-family:Montserrat,sans-serif] text-[12px] uppercase tracking-[0.16em] text-[#eae6dd]/80">
          {project.title}
          {loop && (
            <span className="ml-3 text-[#eae6dd]/50">
              {index + 1} / {projects.length}
            </span>
          )}
        </figcaption>
      </figure>
    </div>
  );
}