import { useState } from 'react';
import SlideshowLoader from '@/components/projects/SlideshowLoader';

const USHARE_VIEW = 'https://www.canva.com/design/DAHasBdyHKk/wLTFu0HxsdElXo3vZUe8Ag/view';

export default function CanvaSlideshow({ title, viewUrl = USHARE_VIEW }) {
  const embedUrl = `${viewUrl}?embed`;
  const [loaded, setLoaded] = useState(false);

  return (
    <section aria-label={`${title} slideshow`}>
      <div className="overflow-hidden rounded-[10px] border border-border bg-card">
        <div className="relative aspect-video w-full">
          {!loaded && <SlideshowLoader />}
          <iframe
            src={embedUrl}
            title={`${title} slideshow`}
            className="absolute inset-0 h-full w-full"
            allow="fullscreen"
            allowFullScreen
            loading="lazy"
            onLoad={() => setLoaded(true)}
          />
        </div>
      </div>
      <a
        href={viewUrl}
        target="_blank"
        rel="noreferrer noopener"
        className="mt-6 inline-block text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
      >
        Open the slideshow in Canva
      </a>
    </section>
  );
}