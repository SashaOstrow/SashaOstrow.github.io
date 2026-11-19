export default function FigmaSlidesDropdown({ embedUrl, title }) {
  return (
    <div className="slideshow-container">
      <details>
        <summary className="slideshow-toggle">Click here to view extra details</summary>
        <iframe
          className="slideshow-frame"
          src={embedUrl}
          title={title}
          allowFullScreen
        />
      </details>
    </div>
  );
}