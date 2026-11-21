import { useState } from 'react';
import { Image } from '@/components/ui/image';
import ImageLightbox from '@/components/site/ImageLightbox';

export function ContentHeading({ children, centered = false }) {
  return (
    <h2 className={`mb-4 mt-12 w-full text-center [font-family:Georgia,serif] text-[22px] leading-tight text-[#eae6dd] sm:text-[28px] ${centered ? 'w-full text-center' : ''}`}>
      {children}
    </h2>
  );
}

export function ContentText({ children }) {
  return (
    <p className="mx-auto mb-6 max-w-3xl text-center [font-family:Montserrat,sans-serif] text-[15px] leading-relaxed text-[#eae6dd]/90">
      {children}
    </p>
  );
}

export function ContentNote({ children }) {
  return (
    <p className="mx-auto mb-8 max-w-3xl text-center [font-family:Montserrat,sans-serif] text-[13px] leading-relaxed text-[#eae6dd]/60">
      {children}
    </p>
  );
}

export function ContentRow({ images, alt, originalLayout, columns }) {
  const [index, setIndex] = useState(null);
  const rowClass = originalLayout === 'posters' ? 'image-row2'
    : originalLayout === 'images' ? 'image-row'
    : columns === 2 ? 'mx-auto mb-8 grid w-full max-w-4xl grid-cols-1 gap-4 sm:grid-cols-2'
    : 'mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3';
  const slides = images.map((src, i) => ({ id: `${src}-${i}`, image: src, title: alt || '' }));

  return (
    <>
      <div className={rowClass}>
        {images.map((src, i) => (
          <Image
            key={src}
            src={src}
            alt={alt}
            onClick={() => setIndex(i)}
            className={`cursor-zoom-in ${originalLayout ? '' : 'w-full rounded-[10px]'}`}
          />
        ))}
      </div>
      <ImageLightbox
        projects={slides}
        index={index}
        onIndexChange={(next) => setIndex((next + slides.length) % slides.length)}
        onClose={() => setIndex(null)}
      />
    </>
  );
}

export function ContentImage({ src, alt, wide = false, small = false }) {
  return (
    <Image
      src={src}
      alt={alt}
      className={`mb-8 w-full rounded-[10px] ${wide ? (small ? 'mx-auto max-w-[50%]' : '') : 'mx-auto max-w-xl'}`}
    />
  );
}

export function ContentLink({ href, children }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer noopener"
      className="mb-8 inline-block [font-family:Montserrat,sans-serif] text-[13px] text-[#eae6dd]/80 underline underline-offset-4 hover:text-[#eae6dd]"
    >
      {children}
    </a>
  );
}