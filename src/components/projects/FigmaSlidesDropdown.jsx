import { useState } from 'react';
import SlideshowLoader from '@/components/projects/SlideshowLoader';

export default function FigmaSlidesDropdown({ embedUrl, title }) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="slideshow-container relative min-h-[420px]">
      {!loaded && <SlideshowLoader />}
      <iframe
        className="slideshow-frame"
        src={embedUrl}
        title={title}
        allowFullScreen
        onLoad={() => setLoaded(true)}
      />
    </div>
  );
}