import { ChevronDown } from 'lucide-react';
import useScrollCueOpacity from '@/components/site/useScrollCueOpacity';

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

export default function ScrollCue({ href, scrollRef, label = 'scroll to learn more', className = '' }) {
  const opacity = useScrollCueOpacity(href, scrollRef);
  const style = { opacity };
  const classes = `${BASE} ${opacity === 0 ? 'pointer-events-none' : ''} ${className}`;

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