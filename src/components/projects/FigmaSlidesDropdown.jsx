const EMBED_URL =
  'https://embed.figma.com/slides/Pc2RVGLlIymdwsgd6dCO9G/Black-Flow-Reality?node-id=1-42&embed-host=share';

export default function FigmaSlidesDropdown() {
  return (
    <div className="slideshow-container">
      <details>
        <summary className="slideshow-toggle">Click here to view extra details</summary>
        <iframe
          className="slideshow-frame"
          src={EMBED_URL}
          title="Black Flow Reality brand slides"
          allowFullScreen
        />
      </details>
    </div>
  );
}