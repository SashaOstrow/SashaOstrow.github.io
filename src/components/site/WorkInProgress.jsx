import { Image } from '@/components/ui/image';

const PROGRESS_IMAGE =
  'https://media.base44.com/images/public/6af504ed95b3945abc36e6b4/511c91b97_generated_9999fc8e.png';

export default function WorkInProgress() {
  return (
    <section className="mt-12 border-t border-border pt-10">
      <h2 className="sr-only">Working progress</h2>
      <Image
        src={PROGRESS_IMAGE}
        alt="Pixel art of the Greenhill Humane Society build in progress"
        className="mx-auto block aspect-video w-full max-w-3xl"
        originWidth={1280}
        originHeight={720}
        fittingType="fit"
      />
      <div className="mt-8 flex items-center justify-center gap-3" aria-hidden="true">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="h-3 w-3 animate-dot-bounce rounded-full bg-foreground"
            style={{ animationDelay: `${i * 0.16}s` }}
          />
        ))}
      </div>
    </section>
  );
}