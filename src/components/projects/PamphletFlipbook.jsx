import usePamphletPdf from '@/hooks/usePamphletPdf';

export default function PamphletFlipbook({ title, src }) {
  const { canvasRef, page, setPage, numPages } = usePamphletPdf(src);

  return (
    <section className="pamphlet">
      <div className="h2 block w-full !text-center">{title}</div>
      <div className="flipbook" data-pdf={src}>
        <button type="button" className="page-button prevBtn" aria-label="Previous page"
          onClick={() => setPage((p) => Math.max(1, p - 1))}>
          ❮
        </button>
        <div className="book">
          <div className="page">
            <canvas ref={canvasRef} className="pamphletCanvas" aria-label={title} />
          </div>
        </div>
        <button type="button" className="page-button nextBtn" aria-label="Next page"
          onClick={() => setPage((p) => Math.min(numPages || 1, p + 1))}>
          ❯
        </button>
      </div>
      <div className="dots">
        {Array.from({ length: numPages }, (_, i) => (
          <button key={i} type="button" onClick={() => setPage(i + 1)}
            aria-label={`Page ${i + 1}`} aria-current={i + 1 === page ? 'page' : undefined}
            className={i + 1 === page ? 'dot active' : 'dot'} />
        ))}
      </div>
    </section>
  );
}