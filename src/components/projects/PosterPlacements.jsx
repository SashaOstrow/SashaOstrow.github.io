import { Image } from '@/components/ui/image';

const BAR_PHOTO =
  'https://base44.app/api/apps/6af504ed95b3945abc36e6b4/files/mp/public/6af504ed95b3945abc36e6b4/f2de1228968896ded6211d64016b77c3_bar-wall-sports.jpeg';

const SETTINGS = [
  {
    key: 'bar',
    photo: BAR_PHOTO,
    photoAlt: 'Wall of framed sports memorabilia inside a bar',
    caption: 'Bar wall, downtown Springfield',
    aspect: 'aspect-[1024/596]',
    frame: 'left-[11.2%] top-[10%] w-[8.4%]',
    mounted: true,
  },
  {
    key: 'outside',
    photo:
      'https://images.unsplash.com/photo-1519806870789-d65fc19601fa?auto=format&fit=crop&w=1400&q=80',
    photoAlt: 'Plain grey wall above a paved sidewalk',
    caption: 'Sidewalk posting, Main St.',
    aspect: 'aspect-[16/9]',
    frame: 'left-1/2 top-[14%] w-[22%] -translate-x-1/2 rotate-[0.9deg]',
    mounted: true,
  },
  {
    key: 'restaurant',
    photo:
      'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1400&q=80',
    photoAlt: 'Small restaurant interior with tables and chairs',
    caption: 'Wall space, a small restaurant',
    aspect: 'aspect-[16/9]',
    frame: 'left-[9%] top-[12%] w-[19%] rotate-[-1.6deg]',
    mounted: true,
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
                  className={`${setting.aspect} w-full object-cover`}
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