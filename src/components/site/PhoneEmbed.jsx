import usePhonePreviewFit from '@/components/site/usePhonePreviewFit';

export default function PhoneEmbed({ src, title }) {
  const { containerRef, captionRef, height } = usePhonePreviewFit(860);

  return (
    <div ref={containerRef} style={{ '--phone-height': `${height}px` }}>
      <div className="mx-auto w-full max-w-[460px]">
        <div className="relative overflow-hidden rounded-[46px] border-[8px] border-[#0d0f12] bg-black shadow-[0_24px_60px_rgba(0,0,0,0.55)] sm:h-[var(--phone-height)]">
          <div className="pointer-events-none absolute left-1/2 top-2 z-10 h-5 w-24 -translate-x-1/2 rounded-full bg-[#0d0f12]" />
          <iframe
            src={src}
            title={title}
            className="block aspect-[390/844] w-full border-0 bg-primary sm:aspect-auto sm:h-full sm:min-h-0"
            loading="lazy"
            allow="fullscreen"
          />
        </div>
      </div>
      <div ref={captionRef} className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 [font-family:Montserrat,sans-serif] text-[12px] text-[#eae6dd]/70">
        <span>Tap around the prototype like it&apos;s on your phone</span>
        <a
          href={src}
          target="_blank"
          rel="noreferrer noopener"
          className="text-[#eae6dd]/80 underline underline-offset-4 hover:text-[#eae6dd]/80"
        >
          Open in a new tab
        </a>
      </div>
    </div>
  );
}