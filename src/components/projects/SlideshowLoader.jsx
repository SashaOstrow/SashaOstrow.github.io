import { useEffect, useState } from 'react';

export default function SlideshowLoader({ label = 'Wait one moment' }) {
  const [progress, setProgress] = useState(10);

  useEffect(() => {
    const id = setInterval(() => {
      setProgress((current) => (current >= 92 ? 92 : current + 4 + Math.random() * 5));
    }, 400);
    return () => clearInterval(id);
  }, []);

  const width = Math.round(progress);

  return (
    <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-4 bg-background">
      <p className="[font-family:Montserrat,sans-serif] text-[12px] uppercase tracking-[0.22em] text-muted-foreground">
        {label}
      </p>
      <div className="h-[3px] w-[200px] overflow-hidden rounded-full bg-foreground/15">
        <div
          className="h-full rounded-full bg-foreground transition-all duration-500 ease-out"
          style={{ width: `${width}%` }}
        />
      </div>
      <p className="[font-family:Montserrat,sans-serif] text-[11px] tracking-[0.12em] text-muted-foreground/60">
        {width}%
      </p>
    </div>
  );
}