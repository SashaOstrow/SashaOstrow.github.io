import { useState } from 'react';
import CanvaSlideshow from '@/components/site/CanvaSlideshow';
import ImageLightbox from '@/components/site/ImageLightbox';
import { Image } from '@/components/ui/image';

const VIEW_URL = 'https://www.canva.com/design/DAHb4FPq2-U/drEm_oYDQXhcE3c6_Mo5Kg/view';

const POSTERS = [
  {
    id: 'ooh-poster-1',
    image:
      'https://base44.app/api/apps/6af504ed95b3945abc36e6b4/files/mp/public/6af504ed95b3945abc36e6b4/90ebe659ab5015bfdd988b18f16095b4_OOH-poster1.png',
    title: 'Out-of-home poster: "Run with us" with a player in a blue cap',
  },
  {
    id: 'ooh-poster-2',
    image:
      'https://base44.app/api/apps/6af504ed95b3945abc36e6b4/files/mp/public/6af504ed95b3945abc36e6b4/c49eef295548533695dd3d20b609a92a_OOH-poster2.png',
    title: 'Out-of-home poster: "Run with us" with a swinging batter',
  },
  {
    id: 'ooh-poster-3',
    image:
      'https://base44.app/api/apps/6af504ed95b3945abc36e6b4/files/mp/public/6af504ed95b3945abc36e6b4/1c3c8c5d983484aaf1961c29f641e154_OOH-poster3.png',
    title: 'Out-of-home poster: "Run with us" with a batter following through',
  },
];

const SLIDES = [
  {
    id: 'slide-5',
    image:
      'https://base44.app/api/apps/6af504ed95b3945abc36e6b4/files/mp/public/6af504ed95b3945abc36e6b4/67417cb7f4d6e022fd8f51b502053f4d_slide-5.png',
    title: 'Deck slide: What We Learned, the four ways the Drifters reach the city',
  },
  {
    id: 'slide-6',
    image:
      'https://base44.app/api/apps/6af504ed95b3945abc36e6b4/files/mp/public/6af504ed95b3945abc36e6b4/9a168724e587f8b16aa5fa9718ad310f_slide-6.png',
    title: 'Deck slide: Our Plan, audience, engagement and outreach',
  },
  {
    id: 'slide-7',
    image:
      'https://base44.app/api/apps/6af504ed95b3945abc36e6b4/files/mp/public/6af504ed95b3945abc36e6b4/1e1b3498977809653961e672cd34368b_slide-7.png',
    title: 'Deck slide: The Insight, it is about more than baseball',
  },
  {
    id: 'slide-8',
    image:
      'https://base44.app/api/apps/6af504ed95b3945abc36e6b4/files/mp/public/6af504ed95b3945abc36e6b4/71fc56e9fed5c23243a78ed41f8a2e3b_slide-8.png',
    title: 'Deck slide: The Line in the City',
  },
];

export default function BlueLineContent({ project }) {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <div className="mb-10">
      <div className="mb-10 grid grid-cols-1 gap-5 sm:grid-cols-3">
        {POSTERS.map((poster, i) => (
          <Image
            key={poster.id}
            src={poster.image}
            alt={poster.title}
            fittingType="fit"
            onClick={() => setOpenIndex(i)}
            className="h-auto w-full cursor-zoom-in rounded-[10px]"
          />
        ))}
      </div>
      <div className="mb-10 grid grid-cols-1 gap-5 sm:grid-cols-2">
        {SLIDES.map((slide) => (
          <Image
            key={slide.id}
            src={slide.image}
            alt={slide.title}
            fittingType="fit"
            className="h-auto w-full rounded-[10px]"
          />
        ))}
      </div>
      <CanvaSlideshow title={project?.title || 'The Springfield Drifters'} viewUrl={VIEW_URL} />
      <ImageLightbox
        projects={POSTERS}
        index={openIndex}
        onIndexChange={(next) => setOpenIndex((next + POSTERS.length) % POSTERS.length)}
        onClose={() => setOpenIndex(null)}
        showCaption={false}
      />
    </div>
  );
}