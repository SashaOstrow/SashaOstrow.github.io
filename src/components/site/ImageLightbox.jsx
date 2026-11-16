import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Minus, Plus } from 'lucide-react';

const MAX_ZOOM = 4;

export default function ImageLightbox({ projects = [], index = null, onIndexChange, onClose }) {
  const open = index !== null && projects[index];
  const lastWheel = useRef(0);
  const dragStart = useRef(null);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });

  const applyZoom = (next) => {
    const clamped = Math.min(MAX_ZOOM, Math.max(1, next));
    setZoom(clamped);
    if (clamped === 1) setPan({ x: 0, y: 0 });
  };

  const startDrag = (event) => {
    if (zoom === 1) return;
    dragStart.current = { x: event.clientX - pan.x, y: event.clientY - pan.y };
    event.currentTarget.setPointerCapture?.(event.pointerId);
  };

  const moveDrag = (event) => {
    if (!dragStart.current) return;
    setPan({ x: event.clientX - dragStart.current.x, y: event.clientY - dragStart.current.y });
  };

  const endDrag = () => {
    dragStart.current = null;
  };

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
    setZoom(1);
    setPan({ x: 0, y: 0 });
  }, [index]);

  useEffect(() => {
    if (!open) return;
    const onWheel = (event) => {
      // Trackpad pinch arrives as a wheel event with ctrlKey held: zoom instead of paging.
      if (event.ctrlKey || event.metaKey) {
        event.preventDefault();
        setZoom((current) => {
          const next = Math.min(MAX_ZOOM, Math.max(1, current * (event.deltaY < 0 ? 1.12 : 0.89)));
          if (next === 1) setPan({ x: 0, y: 0 });
          return next;
        });
        return;
      }
      if (projects.length < 2) return;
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

      <div className="absolute left-5 top-4 flex items-center gap-2" onClick={(event) => event.stopPropagation()}>
        <button
          type="button"
          aria-label="Zoom out"
          onClick={() => applyZoom(zoom / 1.4)}
          className="rounded-full border border-white/25 bg-black/30 p-2 text-white/80 transition-colors hover:bg-white/15 hover:text-white"
        >
          <Minus className="h-4 w-4" />
        </button>
        <button
          type="button"
          aria-label="Zoom in"
          onClick={() => applyZoom(zoom * 1.4)}
          className="rounded-full border border-white/25 bg-black/30 p-2 text-white/80 transition-colors hover:bg-white/15 hover:text-white"
        >
          <Plus className="h-4 w-4" />
        </button>
      </div>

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

      <figure
        className="max-h-full max-w-6xl"
        onClick={(event) => event.stopPropagation()}
        onDoubleClick={() => applyZoom(zoom > 1 ? 1 : 2)}
      >
        <div className="flex max-h-[84vh] items-center justify-center overflow-hidden">
          <img
            key={project.id}
            src={project.image}
            alt={project.title}
            onPointerDown={startDrag}
            onPointerMove={moveDrag}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
            draggable={false}
            className={`max-h-[84vh] w-auto max-w-full select-none object-contain ${
              zoom > 1 ? 'cursor-grab active:cursor-grabbing' : 'cursor-zoom-in'
            }`}
            style={{ transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})` }}
          />
        </div>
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