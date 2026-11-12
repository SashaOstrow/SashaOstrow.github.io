const SITE_URL = 'https://sashaostrow.github.io';

export default function Website() {
  return (
    <iframe
      src={SITE_URL}
      title="Sasha Ostrow portfolio"
      className="fixed inset-0 h-full w-full border-0 bg-background"
      allow="fullscreen"
    />
  );
}