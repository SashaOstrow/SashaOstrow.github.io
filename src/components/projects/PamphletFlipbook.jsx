import { useEffect, useRef, useState } from 'react';
import { loadPdfJs } from '@/hooks/usePdfJs';

const arrowClass =
  'flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#eae6dd]/25 [font-family:Montserrat,sans-serif] text-[18px] text-[#eae6dd] transition-colors hover:bg-[#eae6dd] hover:text-[#111111] disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-[#eae6dd]';

export default function PamphletFlipbook({ title, src }) {
  const canvasRef = useRef(null);
  const [pdf, setPdf] = useState(null);
  const [page, setPage] = useState(1);

  useEffect(() => {
    let cancelled = false;
    setPdf(null);
    setPage(1);

    loadPdfJs()
      .then((pdfjsLib) => pdfjsLib.getDocument(src).promise)
      .then((doc) => {
        if (!cancelled) setPdf(doc);
      })
      .catch(() => {});

    return () => {
      cancelled = true;
    };
  }, [src]);

  useEffect(() => {
    if (!pdf) return;
    let cancelled = false;
    let task = null;

    pdf
      .getPage(page)
      .then((pdfPage) => {
        const canvas = canvasRef.current;
        if (cancelled || !canvas) return;
        const viewport = pdfPage.getViewport({ scale: 2 });
        canvas.width = viewport.width;
        canvas.height = viewport.height;
        task = pdfPage.render({ canvasContext: canvas.getContext('2d'), viewport });
      })
      .catch(() => {});

    return () => {
      cancelled = true;
      if (task) task.cancel();
    };
  }, [pdf, page]);

  const numPages = pdf?.numPages || 0;

  return (
    <div className="mb-12">
      <p className="mb-4 [font-family:Georgia,serif] text-[18px] leading-tight text-[#eae6dd]">
        {title}
      </p>

      <div className="flex items-center justify-center gap-3 sm:gap-5">
        <button
          type="button"
          onClick={() => setPage((p) => Math.max(1, p - 1))}
          disabled={page <= 1}
          aria-label="Previous page"
          className={arrowClass}
        >
          ❮
        </button>

        <div className="min-h-[40vh] overflow-hidden rounded-[10px] bg-[#ffffff]">
          <canvas
            ref={canvasRef}
            className="block h-auto max-h-[70vh] w-auto max-w-full"
          />
        </div>

        <button
          type="button"
          onClick={() => setPage((p) => Math.min(numPages || 1, p + 1))}
          disabled={!numPages || page >= numPages}
          aria-label="Next page"
          className={arrowClass}
        >
          ❯
        </button>
      </div>

      {numPages > 0 && (
        <div className="mt-4 flex justify-center gap-2">
          {Array.from({ length: numPages }, (_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setPage(i + 1)}
              aria-label={`Page ${i + 1}`}
              className={`h-2 w-2 rounded-full transition-colors ${
                i + 1 === page ? 'bg-[#eae6dd]' : 'bg-[#eae6dd]/30 hover:bg-[#eae6dd]/60'
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}