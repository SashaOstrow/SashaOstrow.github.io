export default function DesktopEmbed({ src, title }) {
  const host = src.replace(/^https?:\/\//, '').replace(/\/$/, '');

  return (
    <div className="mx-auto w-full max-w-4xl">
      <div className="overflow-hidden rounded-[10px] border border-border bg-transparent">
        <div className="flex items-center gap-2 border-b border-border px-4 py-2.5">
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          <span className="ml-3 truncate [font-family:Montserrat,sans-serif] text-[11px] text-[#eae6dd]/55">
            {host}
          </span>
        </div>
        <div className="aspect-[16/10] w-full">
          <iframe
            src={src}
            title={title}
            className="block h-full w-full border-0 bg-white"
            loading="lazy"
            allow="fullscreen"
          />
        </div>
      </div>
      <div className="mt-5 flex justify-center [font-family:Montserrat,sans-serif] text-[12px] text-[#eae6dd]/70">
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