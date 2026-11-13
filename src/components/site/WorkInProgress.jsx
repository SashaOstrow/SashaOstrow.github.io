import { Image } from '@/components/ui/image';

const PROGRESS_IMAGE =
  'https://base44.app/api/apps/6af504ed95b3945abc36e6b4/files/mp/public/6af504ed95b3945abc36e6b4/b973c477e_greenhill-progress.png';

export default function WorkInProgress() {
  return (
    <section className="mt-12 border-t border-border pt-10">
      <h2 className="font-heading text-2xl font-semibold sm:text-3xl">Working progress</h2>
      <div className="mt-5 overflow-hidden rounded-[10px] border border-border bg-card">
        <Image
          src={PROGRESS_IMAGE}
          alt="Screenshot of the Greenhill Humane Society build in progress"
          className="h-auto w-full"
          fittingType="fit"
        />
      </div>
    </section>
  );
}