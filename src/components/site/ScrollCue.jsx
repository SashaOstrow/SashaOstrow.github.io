import { useEffect, useState } from 'react';
import { ChevronDown } from 'lucide-react';

const BASE =
  'scroll-cue flex flex-col items-center gap-1 text-[#eae6dd] hover:text-[#eae6dd] focus:text-[#eae6dd] transition-opacity duration-150';

function CueLabel({ label }) {
  return (
    <span className="scroll-cue-label [font-family:Montserrat,sans-serif] text-[16px] tracking-[0.08em]">
      <span className="scroll-cue-shadow" aria-hidden="true">{label}</span>
      {label}
    </span>
  );
}

function Chevron() {
  return <ChevronDown className="h-4 w-4 animate-bounce" strokeWidth={1.5} aria-hidden="true" />;
}

export default function ScrollCue({ href, label = 'scroll to learn more', className = '' }) {
  const [opacity, setOpacity] = useState(1);

  useEffect(() => {
    if (!href) return;
    // Dims gradually as the page scrolls down, and comes back as it scrolls up.
    const fadeOver = () => window.innerHeight * 0.45;
    const onScroll = () => setOpacity(Math.min(1, Math.max(0, 1 - window.scrollY / fadeOver())));
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [href]);

  const style = href ? { opacity } : undefined;
  const classes = `${BASE} ${href && opacity === 0 ? 'pointer-events-none' : ''} ${className}`;

  if (!href) {
    return (
      <div className={classes} style={style}>
        <CueLabel label={label} />
        <Chevron />
      </div>
    );
  }

  return (
    <a href={href} className={classes} style={style}>
      <CueLabel label={label} />
      <Chevron />
    </a>
  );
}