import { Image } from '@/components/ui/image';

const PROGRESS_IMAGE =
  'https://media.base44.com/images/public/6af504ed95b3945abc36e6b4/511c91b97_generated_9999fc8e.png';

export default function WorkInProgress() {
  return (
    <section className="mt-12 pt-10">
      <h2 className="sr-only">Working progress</h2>
      <div className="relative mx-auto w-full max-w-3xl">
        <Image
          src={PROGRESS_IMAGE}
          alt="Pixel art of the Greenhill Humane Society build in progress"
          className="block aspect-video w-full mix-blend-screen"
          originWidth={1280}
          originHeight={720}
          fittingType="fit"
        />
        <div
          className="absolute flex items-center"
          style={{ top: '83.9%', left: '82%', width: '18%', gap: '2.2%' }}
          aria-hidden="true"
        >
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className="animate-pixel-bounce bg-foreground"
              style={{ width: '8.5%', aspectRatio: '1', animationDelay: `${i * 0.15}s` }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}