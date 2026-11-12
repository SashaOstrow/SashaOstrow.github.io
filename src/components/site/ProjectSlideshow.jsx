import { useCallback, useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Loader2 } from 'lucide-react';
import { Image } from '@/components/ui/image';

export default function ProjectSlideshow({ images = [], title }) {
  const [index, setIndex] = useState(0);
  const [loadedSource, setLoadedSource] = useState(null);
  const step = useCallback((delta) => {
    setIndex((current) => (current + delta + images.length) % images.length);
  }, [images.length]);

  useEffect(() => {
    if (images.length < 2) return;
    const onKey = (event) => {
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
      event.preventDefault();
      step(event.key === 'ArrowLeft' ? -1 : 1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [images.length, step]);

  if (!images.length) return (
    <div className="flex min-h-72 items-center justify-center rounded-lg border border-border bg-card p-8 text-center text-muted-foreground">
      Slideshow images for u-share haven’t been added yet.
    </div>
  );

  const source = images[index];
  return (
    <section aria-label={`${title} slideshow`}>
      <div className="relative overflow-hidden rounded-lg border border-border bg-card">
        {loadedSource !== source && <div role="status" className="absolute inset-0 flex items-center justify-center"><Loader2 className="h-6 w-6 animate-spin" /><span className="sr-only">Loading slide</span></div>}
        <Image key={source} src={source} alt={`${title}, slide ${index + 1}`} fittingType="fit" className="h-[65vh] w-full object-contain" onLoad={() => setLoadedSource(source)} />
      </div>
      <div className="mt-6 flex items-center justify-between gap-4">
        <button type="button" aria-label="Previous slide" disabled={images.length < 2} onClick={() => step(-1)} className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-3 text-foreground hover:bg-accent disabled:opacity-40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-ring"><ChevronLeft className="h-5 w-5" /><span className="hidden sm:inline">Previous</span></button>
        <p aria-live="polite" aria-atomic="true" className="text-sm text-muted-foreground">{index + 1} / {images.length}</p>
        <button type="button" aria-label="Next slide" disabled={images.length < 2} onClick={() => step(1)} className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-3 text-foreground hover:bg-accent disabled:opacity-40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-ring"><span className="hidden sm:inline">Next</span><ChevronRight className="h-5 w-5" /></button>
      </div>
    </section>
  );
}