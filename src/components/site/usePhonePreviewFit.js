import { useLayoutEffect, useRef, useState } from 'react';

export default function usePhonePreviewFit(frameWidth, frameHeight) {
  const containerRef = useRef(null);
  const captionRef = useRef(null);
  const [scale, setScale] = useState(0.5);

  useLayoutEffect(() => {
    const container = containerRef.current;
    const caption = captionRef.current;
    let active = true;
    const update = () => {
      if (!active || window.innerWidth < 640) return;
      const top = container.getBoundingClientRect().top + window.scrollY;
      const availableHeight = Math.max(1, window.innerHeight - top - caption.offsetHeight - 44);
      const next = Math.min(1, container.clientWidth / frameWidth, availableHeight / frameHeight);
      setScale(current => Math.abs(current - next) < 0.0001 ? current : next);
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
  }, [frameWidth, frameHeight]);

  return { containerRef, captionRef, scale };
}