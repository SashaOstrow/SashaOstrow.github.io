import { useEffect, useRef, useState } from 'react';
import { loadPdfJs } from '@/hooks/usePdfJs';

export default function usePamphletPdf(src) {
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

  return { canvasRef, page, setPage, numPages: pdf?.numPages || 0 };
}