export default function PhoneEmbed({ src, title, compact = false }) {
  return (
    <div className={`mx-auto w-full ${compact ? 'max-w-[290px]' : 'max-w-[390px]'}`}>
      <div className="relative overflow-hidden rounded-[46px] border-[10px] border-[#0d0f12] bg-black shadow-[0_24px_60px_rgba(0,0,0,0.55)]">
        <div className="pointer-events-none absolute left-1/2 top-2.5 z-10 h-6 w-28 -translate-x-1/2 rounded-full bg-[#0d0f12]" />
        <div className="aspect-[390/844] w-full">
          <iframe
            src={src}
            title={title}
            className="block h-full w-full border-0 bg-white"
            loading="lazy"
            allow="fullscreen"
          />
        </div>
      </div>
      <div className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 [font-family:Montserrat,sans-serif] text-[12px] text-[#eae6dd]/70">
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