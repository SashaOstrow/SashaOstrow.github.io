import { Image } from '@/components/ui/image';

const BAR_PHOTO =
  'https://base44.app/api/apps/6af504ed95b3945abc36e6b4/files/mp/public/6af504ed95b3945abc36e6b4/d699fca56c52ad733a8ae5e3bec74b59_bar-wall-poster-mockup.png';

const SETTINGS = [
  {
    key: 'bar',
    photo: BAR_PHOTO,
    photoAlt: 'Framed Run with us poster hung on a bar wall of sports memorabilia',
    caption: 'Bar wall, downtown Springfield',
    frame: null,
    posterIndex: null,
  },
  {
    key: 'outside',
    photo:
      'https://base44.app/api/apps/6af504ed95b3945abc36e6b4/files/mp/public/6af504ed95b3945abc36e6b4/1a1cb4a3b6ff3b6602aabe94e83ad3ab_OOH-poster2-ADplacement.png',
    photoAlt: 'Run with us poster taped inside a restaurant window at night',
    caption: 'Window posting, Main St.',
    frame: null,
    posterIndex: null,
  },
  {
    key: 'restaurant',
    photo:
      'https://base44.app/api/apps/6af504ed95b3945abc36e6b4/files/mp/public/6af504ed95b3945abc36e6b4/8376b647a62ac4ced62cd05cbe45acb1_OOH-poster3-ADplacement.png',
    photoAlt: 'Framed Run with us poster above a table in a dark restaurant',
    caption: 'Wall space, a small restaurant',
    frame: null,
    posterIndex: null,
  },
];

export default function PosterPlacements({ posters = [] }) {
  return (
    <section className="mb-10">
      <h3 className="mb-2 [font-family:Georgia,serif] text-[26px] leading-tight text-[#eae6dd] sm:text-[34px]">
        Out in the world
      </h3>
      <p className="mb-6 max-w-2xl [font-family:Montserrat,sans-serif] text-[14px] leading-relaxed text-[#eae6dd]/80">
        The three posters placed where the campaign would actually live: a bar wall, a shop window downtown, and a
        small restaurant.
      </p>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
        {SETTINGS.map((setting) => {
          const poster = setting.posterIndex === null ? null : posters[setting.posterIndex];
          return (
            <figure key={setting.key}>
              <div className="relative overflow-hidden rounded-[10px] bg-[#111]">
                <Image
                  src={setting.photo}
                  alt={setting.photoAlt}
                  className="aspect-[2550/3300] w-full object-cover"
                />
                {setting.frame && poster && (
                  <div className={`absolute ${setting.frame}`}>
                    <div className="bg-white p-[2px] shadow-[0_10px_22px_-8px_rgba(0,0,0,0.85)]">
                      <Image
                        src={poster.image}
                        alt={poster.title}
                        className="aspect-[2550/3300] w-full object-cover"
                      />
                    </div>
                  </div>
                )}
              </div>
              <figcaption className="mt-3 [font-family:Montserrat,sans-serif] text-[11px] uppercase tracking-[0.14em] text-[#eae6dd]/60">
                {setting.caption}
              </figcaption>
            </figure>
          );
        })}
      </div>
    </section>
  );
}