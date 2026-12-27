import { useEffect, useState, type RefObject } from 'react';

interface FitOptions {
  /** Fraction of container width the single-line text should span (0 to 1). */
  ratio?: number;
  minPx?: number;
  maxPx?: number;
  fallbackPx?: number;
}

/**
 * Measures a single-line heading element against its container width and computes
 * an exact font-size in px so the text always fills `ratio` of the container cleanly
 * (waiting for web fonts like Kanit 900 to finish loading).
 */
export function useFitFontSize(
  containerRef: RefObject<HTMLElement | null>,
  textRef: RefObject<HTMLElement | null>,
  { ratio = 0.92, minPx = 28, maxPx = 280, fallbackPx = 120 }: FitOptions = {}
) {
  const [fontSize, setFontSize] = useState<number>(fallbackPx);

  useEffect(() => {
    const container = containerRef.current;
    const textEl = textRef.current;
    if (!container || !textEl) return;

    let cancelled = false;

    const fit = () => {
      if (cancelled || !container || !textEl) return;
      const availableWidth = container.clientWidth * ratio;
      if (availableWidth <= 0) return;

      // Measure at a large fixed probe size for accurate scaling.
      const probeSize = 100;
      const prevSize = textEl.style.fontSize;
      textEl.style.fontSize = `${probeSize}px`;
      const measuredWidth = textEl.getBoundingClientRect().width;
      textEl.style.fontSize = prevSize;

      if (measuredWidth <= 0) return;
      const nextSize = Math.max(
        minPx,
        Math.min(maxPx, (availableWidth / measuredWidth) * probeSize)
      );
      setFontSize(nextSize);
    };

    fit();

    const observer = new ResizeObserver(() => fit());
    observer.observe(container);

    if ('fonts' in document) {
      document.fonts.ready.then(() => fit());
    }

    return () => {
      cancelled = true;
      observer.disconnect();
    };
  }, [containerRef, textRef, ratio, minPx, maxPx]);

  return fontSize;
}
