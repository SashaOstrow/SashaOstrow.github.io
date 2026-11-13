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
        className="invert mx-auto h-auto w-full max-w-3xl"
        fittingType="fit"
      />
    </section>
  );
}