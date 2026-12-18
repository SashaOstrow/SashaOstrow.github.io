import { Image } from '@/components/ui/image';

const BAR_PHOTO =
  'https://base44.app/api/apps/6af504ed95b3945abc36e6b4/files/mp/public/6af504ed95b3945abc36e6b4/d699fca56c52ad733a8ae5e3bec74b59_bar-wall-poster-mockup.png';

const OTHER_SETTINGS = [
  {
    key: 'outside',
    photo:
      'https://images.unsplash.com/photo-1519806870789-d65fc19601fa?auto=format&fit=crop&w=1400&q=80',
    photoAlt: 'Plain grey wall above a paved sidewalk',
    caption: 'Sidewalk posting, Main St.',
    frame: 'left-1/2 top-[14%] w-[22%] -translate-x-1/2 rotate-[0.9deg]',
    posterIndex: 1,
  },
  {
    key: 'restaurant',
    photo:
      'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1400&q=80',
    photoAlt: 'Small restaurant interior with tables and chairs',
    caption: 'Wall space, a small restaurant',
    frame: 'left-[9%] top-[12%] w-[19%] rotate-[-1.6deg]',
    posterIndex: 2,
  },
];

export default function PosterPlacements({ posters = [] }) {
  return (
    <section className="mb-10">
      <h3 className="mb-2 [font-family:Georgia,serif] text-[26px] leading-tight text-[#eae6dd] sm:text-[34px]">
        Out in the world
      </h3>
      <p className="mb-6 max-w-2xl [font-family:Montserrat,sans-serif] text-[14px] leading-relaxed text-[#eae6dd]/80">
        The three posters placed where the campaign would actually live: a bar wall, a sidewalk downtown, and a
        small restaurant.
      </p>

      <figure className="mb-5">
        <div className="overflow-hidden rounded-[10px] bg-[#111]">
          <Image
            src={BAR_PHOTO}
            alt="Framed Run with us poster hung on a bar wall of sports memorabilia"
            className="h-auto w-full"
          />
        </div>
        <figcaption className="mt-3 [font-family:Montserrat,sans-serif] text-[11px] uppercase tracking-[0.14em] text-[#eae6dd]/60">
          Bar wall, downtown Springfield
        </figcaption>
      </figure>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        {OTHER_SETTINGS.map((setting) => {
          const poster = posters[setting.posterIndex];
          return (
            <figure key={setting.key}>
              <div className="relative overflow-hidden rounded-[10px] bg-[#111]">
                <Image
                  src={setting.photo}
                  alt={setting.photoAlt}
                  className="aspect-[16/9] w-full object-cover"
                />
                {poster && (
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