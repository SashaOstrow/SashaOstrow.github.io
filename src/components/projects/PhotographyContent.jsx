import { useState } from 'react';
import ProjectSkills from '@/components/site/ProjectSkills';
import BackToWorkLink from '@/components/site/BackToWorkLink';
import BackButton from '@/components/site/BackButton';
import PhotographyLightbox from '@/components/projects/PhotographyLightbox';

const SKILLS = ['Premiere Pro', 'Photoshop'];

const BASE = 'https://sashaostrow.github.io/public2/JCOM_photos/JCOM_photos';

const PHOTOS = [
  { src: `${BASE}/Detail.png`, size: 'tall' },
  {
    src: 'https://base44.app/api/apps/6af504ed95b3945abc36e6b4/files/mp/public/6af504ed95b3945abc36e6b4/75221a4a305898fb4e614ffb2c651c90_676A9311.JPG',
    size: '',
  },
  {
    src: 'https://base44.app/api/apps/6af504ed95b3945abc36e6b4/files/mp/public/6af504ed95b3945abc36e6b4/da7bc6625783e2805014866880c0b970_SashaOstrow_Techniques04.JPG',
    size: '',
  },
  { src: `${BASE}/alt_action.png`, size: 'wide' },
  {
    src: 'https://base44.app/api/apps/6af504ed95b3945abc36e6b4/files/mp/public/6af504ed95b3945abc36e6b4/80a70f0b96fce5fc240efd9d5fb134b7_alternative_angle.JPG',
    size: 'normal',
  },
  {
    src: 'https://base44.app/api/apps/6af504ed95b3945abc36e6b4/files/mp/public/6af504ed95b3945abc36e6b4/d07cf82e5b917804dcbb14b9c87c2d57_Close-up.JPG',
    size: 'big',
  },
  {
    src: 'https://base44.app/api/apps/6af504ed95b3945abc36e6b4/files/mp/public/6af504ed95b3945abc36e6b4/5bd85063ac355f32eaadb2121cb299fc_Medium.jpg',
    size: 'normal',
  },
  {
    src: 'https://base44.app/api/apps/6af504ed95b3945abc36e6b4/files/mp/public/6af504ed95b3945abc36e6b4/a301bfc2790fdb79d19c07dbea7838b8_Ostrow_Indoor_portrait.JPG',
    size: '',
  },
  {
    src: 'https://base44.app/api/apps/6af504ed95b3945abc36e6b4/files/mp/public/6af504ed95b3945abc36e6b4/b69848a000b557b6226e01a44bd321c8_Ostrow_Studio_Overall.JPG',
    size: 'normal',
  },
  {
    src: 'https://base44.app/api/apps/6af504ed95b3945abc36e6b4/files/mp/public/6af504ed95b3945abc36e6b4/5a70f2c3514595de015b1a42114e579c_low_light.jpg',
    size: '',
  },
  {
    src: 'https://base44.app/api/apps/6af504ed95b3945abc36e6b4/files/mp/public/6af504ed95b3945abc36e6b4/0f41079bfefeb9a5a648372dbe5cbc97_1A7A7787.JPG',
    size: '',
  },
];

const VIDEOS = [
  {
    src: 'https://www.youtube.com/embed/zbZZxQ9dqHE',
    caption:
      'This video was meant to be a practice assignment to be able to put together everything we learned in the class so far in a way that all worked together',
  },
  {
    src: 'https://www.youtube.com/embed/2uK_c8lyyuw',
    caption:
      'This was our final assignment for the class. Through the term we worked on many subjects, and this is meant to display how much we learned and how far we could push ourselves',
  },
];

export default function PhotographyContent() {
  const [active, setActive] = useState(null);

  const navigate = (step) =>
    setActive((current) => (current + step + PHOTOS.length) % PHOTOS.length);

  return (
    <>
      <BackToWorkLink category="design" />

      <div className="mx-auto w-full max-w-[1700px] px-4 pt-16 sm:px-10 sm:pt-20">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <h1 className="[font-family:Georgia,serif] text-[44px] leading-[1.05] text-[#eae6dd] sm:text-[60px]">Photos</h1>
          <ProjectSkills skills={SKILLS} />
        </div>

        <hr className="mb-8 border-0 border-t border-[#eae6dd]/15" />

        <p className="mx-auto mb-8 max-w-2xl text-center [font-family:Montserrat,sans-serif] text-[15px] leading-relaxed text-[#eae6dd]/90">
          A class I took my junior year as one of my elective classes is JCOM 241, Multimedia Techniques.
          This class is about guiding the students through the learning process of understanding how to use a
          camera and mics. Although, the class isn&apos;t about just learning how to use these tools, its about
          telling a story through these medias and how to make something ordinary interesting
        </p>
      </div>

      <div className="gallery">
        {PHOTOS.map((photo, i) => (
          <img
            key={photo.src}
            src={photo.src}
            alt="JCOM 241 photography project"
            className={`clickable-img ${photo.size}`.trim()}
            onClick={() => setActive(i)}
          />
        ))}
      </div>

      <PhotographyLightbox
        photos={PHOTOS.map((photo) => photo.src)}
        index={active}
        onClose={() => setActive(null)}
        onNavigate={navigate}
      />

      <div className="padding">
        <h2 className="my-[10px] text-center [font-family:Georgia,serif] text-[44px] leading-[1.05] text-[#eae6dd] sm:text-[60px]">
          Videos
        </h2>
        <p className="px-[50px] py-5 text-center [font-family:Montserrat,sans-serif] text-[15px] leading-relaxed text-[#eae6dd]/90">
          The final part of this class was about learning how to make a short video and tell a story.
        </p>
      </div>

      <div className="image-row" style={{ alignItems: 'stretch' }}>
        {VIDEOS.map((video) => (
          <div key={video.src} className="video-card">
            <iframe
              src={video.src}
              title="JCOM 241 video project"
              className="aspect-video w-full max-w-full rounded-[10px]"
              style={{ border: 0 }}
              frameBorder="0"
              referrerPolicy="strict-origin-when-cross-origin"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
            <p className="mt-[10px] px-[50px] py-5 text-center [font-family:Montserrat,sans-serif] text-[15px] leading-relaxed text-[#eae6dd]/90">
              {video.caption}
            </p>
          </div>
        ))}
      </div>

      <BackButton />
    </>
  );
}