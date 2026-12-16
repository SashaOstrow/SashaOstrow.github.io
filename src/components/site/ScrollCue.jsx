import { ChevronDown } from 'lucide-react';

export default function ScrollCue({ href = '#programs', label = 'scroll to learn more', className = '' }) {
  return (
    <a
      href={href}
      className={`scroll-cue flex flex-col items-center gap-1 text-[#eae6dd] hover:text-[#eae6dd] focus:text-[#eae6dd] ${className}`}
    >
      <span className="scroll-cue-label [font-family:Montserrat,sans-serif] text-[16px] tracking-[0.08em]">
        <span className="scroll-cue-shadow" aria-hidden="true">{label}</span>
        {label}
      </span>
      <ChevronDown className="h-4 w-4 animate-bounce" strokeWidth={1.5} aria-hidden="true" />
    </a>
  );
}