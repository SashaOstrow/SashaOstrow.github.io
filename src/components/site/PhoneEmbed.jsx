import { useEffect, useState } from 'react';

const PHONE_W = 390;
const PHONE_H = 844;
const BEZEL = 8;
const FRAME_W = PHONE_W + BEZEL * 2;
const FRAME_H = PHONE_H + BEZEL * 2;
const HEADER_ALLOWANCE = 320;

export default function PhoneEmbed({ src, title }) {
  const [scale, setScale] = useState(0.7);

  useEffect(() => {
    const update = () => {
      const available = window.innerHeight - HEADER_ALLOWANCE;
      setScale(Math.min(1, Math.max(0.45, available / FRAME_H)));
    };
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  return (
    <div>
      <div className="mx-auto" style={{ width: FRAME_W * scale, height: FRAME_H * scale }}>
        <div
          className="relative overflow-hidden rounded-[46px] border-[8px] border-[#0d0f12] bg-black shadow-[0_24px_60px_rgba(0,0,0,0.55)]"
          style={{
            width: FRAME_W,
            height: FRAME_H,
            transform: `scale(${scale})`,
            transformOrigin: 'top left',
          }}
        >
          <div className="pointer-events-none absolute left-1/2 top-2 z-10 h-5 w-24 -translate-x-1/2 rounded-full bg-[#0d0f12]" />
          <iframe
            src={src}
            title={title}
            className="block border-0 bg-white"
            style={{ width: PHONE_W, height: PHONE_H }}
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