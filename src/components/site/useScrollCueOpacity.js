import { useEffect, useState } from 'react';

export default function useScrollCueOpacity(href, scrollRef) {
  const [opacity, setOpacity] = useState(1);

  useEffect(() => {
    const container = scrollRef?.current;
    if (!container && !href) return;
    const target = container || window;
    const onScroll = () => {
      const top = container ? container.scrollTop : window.scrollY;
      const height = container ? container.clientHeight : window.innerHeight;
      setOpacity(Math.min(1, Math.max(0, 1 - top / Math.max(1, height * 0.45))));
    };
    onScroll();
    target.addEventListener('scroll', onScroll, { passive: true });
    return () => target.removeEventListener('scroll', onScroll);
  }, [href, scrollRef]);

  return opacity;
}