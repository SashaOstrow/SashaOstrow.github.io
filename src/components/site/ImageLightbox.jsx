import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import LightboxViewport from '@/components/site/LightboxViewport';

const MAX_ZOOM = 4;
const clampZoom = (value) => Math.min(MAX_ZOOM, Math.max(1, value));

export default function ImageLightbox({ projects = [], index = null, onIndexChange, onClose, showCaption = true }) {
  const open = index !== null && projects[index];
  const lastWheel = useRef(0);
  const dragStart = useRef(null);
  const dragged = useRef(false);
  const frameRef = useRef(null);
  const imgRef = useRef(null);
  const scrollRef = useRef(null);
  const [view, setView] = useState({ zoom: 1, x: 0, y: 0 });

  // Pointer position relative to the centre of the displayed image.
  const pointerOffset = (clientX, clientY) => {
    const rect = frameRef.current?.getBoundingClientRect();
    if (!rect) return { x: 0, y: 0 };
    return {
      x: clientX - (rect.left + rect.width / 2),
      y: clientY - (rect.top + rect.height / 2),
    };
  };

  // Zoom around a point so whatever sits under it stays put.
  const zoomTo = (nextZoom, offset = { x: 0, y: 0 }) => {
    setView((current) => {
      const zoom = clampZoom(nextZoom);
      if (zoom === current.zoom) return current;
      if (zoom === 1) return { zoom: 1, x: 0, y: 0 };
      const ratio = zoom / current.zoom;
      return {
        zoom,
        x: offset.x - ratio * (offset.x - current.x),
        y: offset.y - ratio * (offset.y - current.y),
      };
    });
  };

  // Keep the piece reachable: never let it be dragged clear of the frame.
  const clampPan = (next) => {
    const node = imgRef.current;
    if (!node || next.zoom <= 1) return next;
    const maxX = ((next.zoom - 1) * node.offsetWidth) / 2;
    const maxY = ((next.zoom - 1) * node.offsetHeight) / 2;
    return {
      ...next,
      x: Math.min(maxX, Math.max(-maxX, next.x)),
      y: Math.min(maxY, Math.max(-maxY, next.y)),
    };
  };

  const startDrag = (event) => {
    dragged.current = false;
    if (view.zoom === 1) return;
    dragStart.current = {
      x: event.clientX - view.x,
      y: event.clientY - view.y,
      originX: event.clientX,
      originY: event.clientY,
    };
    event.preventDefault();
    event.currentTarget.setPointerCapture?.(event.pointerId);
  };

  const moveDrag = (event) => {
    if (!dragStart.current) return;
    if (
      Math.abs(event.clientX - dragStart.current.originX) > 4 ||
      Math.abs(event.clientY - dragStart.current.originY) > 4
    ) {
      dragged.current = true;
    }
    setView((current) =>
      clampPan({
        ...current,
        x: event.clientX - dragStart.current.x,
        y: event.clientY - dragStart.current.y,
      })
    );
  };

  // A click zooms in on that spot, and a click while zoomed brings the whole piece back.
  const toggleZoom = (event) => {
    if (dragged.current) {
      dragged.current = false;
      return;
    }
    zoomTo(view.zoom > 1 ? 1 : 2.5, pointerOffset(event.clientX, event.clientY));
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
    setView({ zoom: 1, x: 0, y: 0 });
  }, [index]);

  // Hold the page still while the viewer is open so nothing behind it scrolls.
  useEffect(() => {
    if (!open) return;
    const { overflow, paddingRight } = document.body.style;
    const gap = window.innerWidth - document.documentElement.clientWidth;
    document.body.style.overflow = 'hidden';
    if (gap > 0) document.body.style.paddingRight = `${gap}px`;
    return () => {
      document.body.style.overflow = overflow;
      document.body.style.paddingRight = paddingRight;
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onWheel = (event) => {
      // Trackpad pinch arrives as a wheel event with ctrlKey held: zoom instead of paging.
      if (event.ctrlKey || event.metaKey) {
        event.preventDefault();
        const offset = pointerOffset(event.clientX, event.clientY);
        setView((current) => {
          const target = clampZoom(current.zoom * (event.deltaY < 0 ? 1.12 : 0.89));
          if (target === current.zoom) return current;
          if (target === 1) return { zoom: 1, x: 0, y: 0 };
          const ratio = target / current.zoom;
          return {
            zoom: target,
            x: offset.x - ratio * (offset.x - current.x),
            y: offset.y - ratio * (offset.y - current.y),
          };
        });
        return;
      }
      // While zoomed, the wheel moves around the piece instead of scrolling anything.
      if (view.zoom > 1) {
        event.preventDefault();
        setView((current) =>
          clampPan({
            ...current,
            x: current.x - event.deltaX,
            y: current.y - event.deltaY,
          })
        );
        return;
      }
      // Let the viewer scroll a tall piece instead of paging when it overflows.
      const scroller = scrollRef.current;
      if (scroller && scroller.contains(event.target) && scroller.scrollHeight > scroller.clientHeight + 1) {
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
  }, [open, index, onIndexChange, projects.length, view.zoom]);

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
        className="absolute right-5 top-4 z-20 [font-family:Montserrat,sans-serif] text-[30px] leading-none text-white/70 transition-colors hover:text-white"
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
            className="absolute left-3 top-1/2 z-20 -translate-y-1/2 rounded-full border border-white/25 bg-black/30 p-2.5 text-white/80 transition-colors hover:bg-white/15 hover:text-white sm:left-6"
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
            className="absolute right-3 top-1/2 z-20 -translate-y-1/2 rounded-full border border-white/25 bg-black/30 p-2.5 text-white/80 transition-colors hover:bg-white/15 hover:text-white sm:right-6"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        </>
      )}

      <figure
        className="flex max-h-full min-h-0 max-w-6xl flex-col"
        onClick={(event) => event.stopPropagation()}
      >
        <LightboxViewport key={project.id} scrollRef={scrollRef} showCue={Boolean(project.detail_image)}>
          <div ref={frameRef} className="flex max-h-[84vh] w-full items-center justify-center overflow-hidden">
            <img
              key={project.id}
              ref={imgRef}
              src={project.image}
              alt={project.title}
              onPointerDown={startDrag}
              onPointerMove={moveDrag}
              onPointerUp={endDrag}
              onPointerCancel={endDrag}
              onClick={toggleZoom}
              draggable={false}
              className={`max-h-[84vh] w-auto max-w-full select-none object-contain ${
                view.zoom > 1 ? 'cursor-grab active:cursor-grabbing' : 'cursor-zoom-in'
              }`}
              style={{
                transform: `translate(${view.x}px, ${view.y}px) scale(${view.zoom})`,
                touchAction: view.zoom > 1 ? 'none' : undefined,
              }}
            />
          </div>
          {project.detail_image && (
            <img
              src={project.detail_image}
              alt={`${project.title} spread`}
              draggable={false}
              className="mx-auto mt-4 w-full select-none object-contain"
            />
          )}
        </LightboxViewport>
        {showCaption && (
          <figcaption className="mt-4 shrink-0 text-center [font-family:Montserrat,sans-serif] text-[12px] uppercase tracking-[0.16em] text-[#eae6dd]/80">
            {project.title}
            {loop && (
              <span className="ml-3 text-[#eae6dd]/50">
                {index + 1} / {projects.length}
              </span>
            )}
            {project.url && (
              <a
                href={project.url}
                target="_blank"
                rel="noreferrer noopener"
                onClick={(event) => event.stopPropagation()}
                className="mt-2 block text-[11px] normal-case tracking-normal text-[#eae6dd]/80 underline underline-offset-4 hover:text-[#eae6dd]/80"
              >
                Read the issue
              </a>
            )}
          </figcaption>
        )}
      </figure>
    </div>
  );
}