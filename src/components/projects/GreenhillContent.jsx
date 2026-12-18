import { useRef, useState } from 'react';
import AppScreenshots from '@/components/site/AppScreenshots';
import DrawingCarousel from '@/components/projects/DrawingCarousel';
import GreenhillCharacters from '@/components/projects/GreenhillCharacters';

export default function GreenhillContent({ project }) {
  const solo = project?.solo_embed_url;
  const drawings = project?.artwork_images || [];
  const [drawingIndex, setDrawingIndex] = useState(0);
  const carouselRef = useRef(null);

  const showCharacter = (slug) => {
    const index = drawings.findIndex((src) => src.toLowerCase().includes(slug));
    if (index === -1) return;
    setDrawingIndex(index);
    carouselRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  return (
    <div className="mt-16 space-y-20">
      {solo && (
        <section>
          <h2 className="[font-family:Georgia,serif] text-[30px] leading-[1.1] text-[#eae6dd] sm:text-[40px]">
            Where it started
          </h2>
          <p className="mt-3 max-w-2xl [font-family:Montserrat,sans-serif] text-[15px] leading-relaxed text-[#eae6dd]/85">
            The three of us each built our own version of the app first, then combined the strongest ideas into
            one. This is the version I made on my own, built as a desktop experience before the team merged them.
          </p>
          <div className="mt-8">
            <AppScreenshots title="My solo version of the Greenhill app" />
          </div>
        </section>
      )}

      <div className="space-y-14">
        <DrawingCarousel
          images={drawings}
          index={drawingIndex}
          onIndexChange={setDrawingIndex}
          imageRef={carouselRef}
        >
          <GreenhillCharacters onSelect={showCharacter} />
        </DrawingCarousel>
      </div>
    </div>
  );
}