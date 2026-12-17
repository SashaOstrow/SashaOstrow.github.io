const USHARE_VIEW = 'https://www.canva.com/design/DAHasBdyHKk/wLTFu0HxsdElXo3vZUe8Ag/view';

export default function CanvaSlideshow({ title, viewUrl = USHARE_VIEW }) {
  const embedUrl = `${viewUrl}?embed`;

  return (
    <section aria-label={`${title} slideshow`}>
      <div className="overflow-hidden rounded-[10px] border border-border bg-card">
        <div className="relative aspect-video w-full">
          <iframe
            src={embedUrl}
            title={`${title} slideshow`}
            className="absolute inset-0 h-full w-full"
            allow="fullscreen"
            allowFullScreen
            loading="lazy"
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