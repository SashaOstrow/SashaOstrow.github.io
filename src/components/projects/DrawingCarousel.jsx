import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Image } from '@/components/ui/image';

export default function DrawingCarousel({ images = [], children, index, onIndexChange, imageRef }) {
  const [internalIndex, setInternalIndex] = useState(0);
  if (!images.length) return null;

  const active = Math.min(index ?? internalIndex, images.length - 1);
  const setActive = (next) => {
    const value = (next + images.length) % images.length;
    if (index === undefined) setInternalIndex(value);
    onIndexChange?.(value);
  };
  const go = (step) => setActive(active + step);

  return (
    <section>
      <h2 className="[font-family:Georgia,serif] text-[30px] leading-[1.1] text-[#eae6dd] sm:text-[40px]">
        Drawn for the app
      </h2>
      <p className="mt-3 max-w-2xl [font-family:Montserrat,sans-serif] text-[15px] leading-relaxed text-[#eae6dd]/85">
        First made by AI, then finished with a hand drawing.
      </p>
      <p className="mt-3 max-w-2xl [font-family:Montserrat,sans-serif] text-[15px] leading-relaxed text-[#eae6dd]/85">
        Having the option to choose a pet to help you through the adoption process is meant to make the user
        feel a personal connection to the app to make it feel more engaging.
      </p>

      {children && <div className="mt-8">{children}</div>}

      <div ref={imageRef} className="relative mx-auto mt-8 w-full max-w-3xl">
        <div className="overflow-hidden rounded-[10px] border border-white/15 bg-white">
          <Image
            key={images[active]}
            src={images[active]}
            alt={`Digital drawing for the Greenhill app, ${active + 1} of ${images.length}`}
            className="block aspect-[3/2] w-full"
          />
        </div>

        <button
          type="button"
          aria-label="Previous drawing"
          onClick={() => go(-1)}
          className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full border border-white/25 bg-black/40 p-2 text-white/85 transition-colors hover:bg-black/70 hover:text-white"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          aria-label="Next drawing"
          onClick={() => go(1)}
          className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full border border-white/25 bg-black/40 p-2 text-white/85 transition-colors hover:bg-black/70 hover:text-white"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      <div className="mt-5 flex items-center justify-center gap-2.5">
        {images.map((src, i) => (
          <button
            key={src}
            type="button"
            aria-label={`Show drawing ${i + 1}`}
            onClick={() => setActive(i)}
            className={`h-2 w-2 rounded-full transition-colors ${
              i === active ? 'bg-[#eae6dd]' : 'bg-[#eae6dd]/30 hover:bg-[#eae6dd]/60'
            }`}
          />
        ))}
      </div>
    </section>
  );
}