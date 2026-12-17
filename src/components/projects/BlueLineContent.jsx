import CanvaSlideshow from '@/components/site/CanvaSlideshow';
import { Image } from '@/components/ui/image';

const VIEW_URL = 'https://www.canva.com/design/DAHb4FPq2-U/drEm_oYDQXhcE3c6_Mo5Kg/view';

const POSTERS = [
  {
    src: 'https://base44.app/api/apps/6af504ed95b3945abc36e6b4/files/mp/public/6af504ed95b3945abc36e6b4/90ebe659ab5015bfdd988b18f16095b4_OOH-poster1.png',
    alt: 'Drifters out-of-home poster: "Run with us" with a player in a blue cap',
  },
  {
    src: 'https://base44.app/api/apps/6af504ed95b3945abc36e6b4/files/mp/public/6af504ed95b3945abc36e6b4/c49eef295548533695dd3d20b609a92a_OOH-poster2.png',
    alt: 'Drifters out-of-home poster: "Run with us" with a swinging batter',
  },
  {
    src: 'https://base44.app/api/apps/6af504ed95b3945abc36e6b4/files/mp/public/6af504ed95b3945abc36e6b4/1c3c8c5d983484aaf1961c29f641e154_OOH-poster3.png',
    alt: 'Drifters out-of-home poster: "Run with us" with a batter following through',
  },
];

export default function BlueLineContent({ project }) {
  return (
    <div className="mb-10">
      <CanvaSlideshow title={project?.title || 'The Springfield Drifters'} viewUrl={VIEW_URL} />
      <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-3">
        {POSTERS.map((poster) => (
          <Image
            key={poster.src}
            src={poster.src}
            alt={poster.alt}
            fittingType="fit"
            className="h-auto w-full rounded-[10px]"
          />
        ))}
      </div>
    </div>
  );
}