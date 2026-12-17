import { Image } from '@/components/ui/image';

const SETTINGS = [
  {
    key: 'bar',
    photo:
      'https://images.unsplash.com/photo-1766500616162-4ca819ff24a3?auto=format&fit=crop&w=1400&q=80',
    photoAlt: 'Brick wall inside a bar with hanging glasses',
    caption: 'Bar wall, downtown Springfield',
    frame: 'left-1/2 top-[14%] w-[27%] -translate-x-1/2 rotate-[-1.2deg]',
  },
  {
    key: 'outside',
    photo:
      'https://images.unsplash.com/photo-1519806870789-d65fc19601fa?auto=format&fit=crop&w=1400&q=80',
    photoAlt: 'Plain grey wall above a paved sidewalk',
    caption: 'Sidewalk posting, Main St.',
    frame: 'left-1/2 top-[12%] w-[30%] -translate-x-1/2 rotate-[0.9deg]',
  },
  {
    key: 'restaurant',
    photo:
      'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1400&q=80',
    photoAlt: 'Small restaurant interior with tables and chairs',
    caption: 'Wall space, a small restaurant',
    frame: 'left-[8%] top-[11%] w-[25%] rotate-[-1.6deg]',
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

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
        {SETTINGS.map((setting, i) => {
          const poster = posters[i];
          return (
            <figure key={setting.key}>
              <div className="relative overflow-hidden rounded-[10px] bg-[#111]">
                <Image
                  src={setting.photo}
                  alt={setting.photoAlt}
                  className="aspect-[4/3] w-full object-cover"
                />
                {poster && (
                  <div className={`absolute ${setting.frame}`}>
                    <div className="bg-white p-[3px] shadow-[0_20px_40px_-14px_rgba(0,0,0,0.8)]">
                      <Image
                        src={poster.image}
                        alt={poster.title}
                        fittingType="fill"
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