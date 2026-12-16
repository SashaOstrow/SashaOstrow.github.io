import { Image } from '@/components/ui/image';

const SCREENSHOTS = [
  'https://base44.app/api/apps/6af504ed95b3945abc36e6b4/files/mp/public/6af504ed95b3945abc36e6b4/32348ed50686190fddd5625b3859dc11_58ab0a1179bb8c661205abca7fb2f123_Screenshot2026-12-16023109.png',
  'https://base44.app/api/apps/6af504ed95b3945abc36e6b4/files/mp/public/6af504ed95b3945abc36e6b4/6fd418a2cacbd10e0252166864a551da_10d39ecbac40a7a099df43979ab721de_Screenshot2026-12-16023124.png',
];

export default function AppScreenshots({ title }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
      {SCREENSHOTS.map((src, index) => (
        <div key={src} className="overflow-hidden rounded-[10px] border border-border bg-transparent">
          <Image
            src={src}
            alt={`${title} app screen ${index + 1}`}
            className="block h-auto w-full"
          />
        </div>
      ))}
    </div>
  );
}