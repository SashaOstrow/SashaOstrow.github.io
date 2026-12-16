import { useEffect, useState } from 'react';
import { ChevronDown } from 'lucide-react';

const BASE =
  'scroll-cue flex flex-col items-center gap-1 text-[#eae6dd] hover:text-[#eae6dd] focus:text-[#eae6dd]';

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
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Fades out once the page starts moving, and comes back when scrolled up again.
  const faded = Boolean(href) && scrolled;
  const classes = `${BASE} transition-opacity duration-500 ${
    faded ? 'pointer-events-none opacity-0' : 'opacity-100'
  } ${className}`;

  if (!href) {
    return (
      <div className={classes}>
        <CueLabel label={label} />
        <Chevron />
      </div>
    );
  }

  return (
    <a href={href} className={classes}>
      <CueLabel label={label} />
      <Chevron />
    </a>
  );
}