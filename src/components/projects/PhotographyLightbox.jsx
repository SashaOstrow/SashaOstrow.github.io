import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

export default function PhotographyLightbox({ photos, index, onClose, onNavigate }) {
  const open = index !== null;

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNavigate(1);
      if (e.key === 'ArrowLeft') onNavigate(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose, onNavigate]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[1000] flex items-center justify-center bg-[#1a1d23]/95 p-4 sm:p-10"
      onClick={onClose}
    >
      <button
        type="button"
        aria-label="Close"
        className="absolute right-4 top-4 z-10 text-[#eae6dd]/70 transition hover:text-[#eae6dd] sm:right-8 sm:top-8"
        onClick={onClose}
      >
        <X className="h-8 w-8" />
      </button>

      <button
        type="button"
        aria-label="Previous photo"
        className="absolute left-2 z-10 p-2 text-[#eae6dd]/60 transition hover:text-[#eae6dd] sm:left-6"
        onClick={(e) => {
          e.stopPropagation();
          onNavigate(-1);
        }}
      >
        <ChevronLeft className="h-9 w-9" />
      </button>

      <img
        src={photos[index]}
        alt="JCOM 241 photography project"
        className="max-h-[88vh] max-w-full object-contain"
        onClick={(e) => e.stopPropagation()}
      />

      <button
        type="button"
        aria-label="Next photo"
        className="absolute right-2 z-10 p-2 text-[#eae6dd]/60 transition hover:text-[#eae6dd] sm:right-6"
        onClick={(e) => {
          e.stopPropagation();
          onNavigate(1);
        }}
      >
        <ChevronRight className="h-9 w-9" />
      </button>

      <span className="absolute bottom-5 left-1/2 -translate-x-1/2 [font-family:Montserrat,sans-serif] text-[11px] uppercase tracking-[0.14em] text-[#eae6dd]/60">
        {index + 1} / {photos.length}
      </span>
    </div>
  );
}