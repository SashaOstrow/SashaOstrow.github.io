import ScrollCue from '@/components/site/ScrollCue';

export default function LightboxViewport({ children, scrollRef, showCue }) {
  return (
    <div className="flex min-h-0 flex-col">
      <div ref={scrollRef} className="max-h-[84vh] min-h-0 overflow-y-auto overscroll-contain">
        {children}
      </div>
      {showCue && (
        <ScrollCue scrollRef={scrollRef} className="shrink-0 pt-3" />
      )}
    </div>
  );
}