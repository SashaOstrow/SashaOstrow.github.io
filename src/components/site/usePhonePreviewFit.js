import { useLayoutEffect, useRef, useState } from 'react';

export default function usePhonePreviewFit(frameHeight) {
  const containerRef = useRef(null);
  const captionRef = useRef(null);
  const [height, setHeight] = useState(frameHeight);

  useLayoutEffect(() => {
    const container = containerRef.current;
    const caption = captionRef.current;
    let active = true;
    const update = () => {
      if (!active || window.innerWidth < 640) return;
      const top = container.getBoundingClientRect().top + window.scrollY;
      const availableHeight = Math.max(1, window.innerHeight - top - caption.offsetHeight - 44);
      const next = Math.min(frameHeight, availableHeight);
      setHeight(current => Math.abs(current - next) < 1 ? current : next);
    };
    const observer = new ResizeObserver(update);
    observer.observe(container.parentElement);
    observer.observe(caption);
    window.addEventListener('resize', update);
    document.fonts.ready.then(update);
    document.fonts.addEventListener('loadingdone', update);
    update();
    return () => {
      active = false;
      observer.disconnect();
      window.removeEventListener('resize', update);
      document.fonts.removeEventListener('loadingdone', update);
    };
  }, [frameHeight]);

  return { containerRef, captionRef, height };
}