import { useEffect, useRef, useState } from 'react';

export default function InlineDefinition({ term, description }) {
  const [open, setOpen] = useState(false);
  const [canHover, setCanHover] = useState(false);
  const wrapperRef = useRef(null);

  useEffect(() => {
    const query = window.matchMedia('(hover: hover) and (pointer: fine)');
    const update = () => setCanHover(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event) => event.key === 'Escape' && setOpen(false);
    const onPointerDown = (event) => {
      if (!wrapperRef.current?.contains(event.target)) setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('pointerdown', onPointerDown);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('pointerdown', onPointerDown);
    };
  }, [open]);

  return (
    <span
      ref={wrapperRef}
      className="relative inline"
      onMouseEnter={canHover ? () => setOpen(true) : undefined}
      onMouseLeave={canHover ? () => setOpen(false) : undefined}
    >
      <button
        type="button"
        onClick={canHover ? undefined : () => setOpen((current) => !current)}
        aria-expanded={open}
        className="dotted-underline cursor-pointer text-inherit transition-colors hover:text-[#eae6dd]"
      >
        {term}
      </button>

      {open && (
        <span
          role="tooltip"
          className="absolute bottom-full left-1/2 z-20 mb-2 w-[238px] -translate-x-1/2 rounded-[12px] border border-white/20 bg-[#111111]/95 p-3 pr-7 text-left [font-family:Montserrat,sans-serif] text-[12px] leading-relaxed text-[#eae6dd] shadow-[0_10px_30px_-10px_rgba(0,0,0,0.9)] backdrop-blur-md"
        >
          {description}
          <button
            type="button"
            aria-label="Close"
            onClick={() => setOpen(false)}
            className="absolute right-1 top-1 flex h-5 w-5 items-center justify-center rounded-full text-[14px] leading-none text-[#eae6dd]/55 transition-colors hover:text-[#eae6dd]"
          >
            &times;
          </button>
        </span>
      )}
    </span>
  );
}