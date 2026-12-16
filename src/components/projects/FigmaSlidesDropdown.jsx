export default function FigmaSlidesDropdown({ embedUrl, title }) {
  return (
    <div className="slideshow-container">
      <iframe
        className="slideshow-frame"
        src={embedUrl}
        title={title}
        allowFullScreen
      />
    </div>
  );
}