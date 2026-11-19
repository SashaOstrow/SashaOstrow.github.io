import { Image } from '@/components/ui/image';

export function ContentHeading({ children, centered = false }) {
  return (
    <h2 className={`mb-4 mt-12 [font-family:Georgia,serif] text-[22px] leading-tight text-[#eae6dd] sm:text-[28px] ${centered ? 'w-full text-center' : ''}`}>
      {children}
    </h2>
  );
}

export function ContentText({ children }) {
  return (
    <p className="mb-6 max-w-3xl [font-family:Montserrat,sans-serif] text-[15px] leading-relaxed text-[#eae6dd]/90">
      {children}
    </p>
  );
}

export function ContentNote({ children }) {
  return (
    <p className="mb-8 max-w-3xl [font-family:Montserrat,sans-serif] text-[13px] leading-relaxed text-[#eae6dd]/60">
      {children}
    </p>
  );
}

export function ContentRow({ images, alt, originalLayout }) {
  const rowClass = originalLayout === 'posters' ? 'image-row2'
    : originalLayout === 'images' ? 'image-row'
    : 'mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3';

  return (
    <div className={rowClass}>
      {images.map((src) => (
        <Image key={src} src={src} alt={alt}
          className={originalLayout ? undefined : 'w-full rounded-[10px]'} />
      ))}
    </div>
  );
}

export function ContentImage({ src, alt, wide = false }) {
  return (
    <Image
      src={src}
      alt={alt}
      className={`mb-8 w-full rounded-[10px] ${wide ? '' : 'mx-auto max-w-xl'}`}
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