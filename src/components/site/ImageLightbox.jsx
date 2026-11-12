import { useEffect } from 'react';

export default function ImageLightbox({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const onKey = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [project, onClose]);

  if (!project) return null;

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
      <figure className="max-h-full max-w-6xl" onClick={(event) => event.stopPropagation()}>
        <img
          src={project.image}
          alt={project.title}
          className="mx-auto max-h-[84vh] w-auto max-w-full object-contain"
        />
        <figcaption className="mt-4 text-center [font-family:Montserrat,sans-serif] text-[12px] uppercase tracking-[0.16em] text-[#eae6dd]/80">
          {project.title}
        </figcaption>
      </figure>
    </div>
  );
}