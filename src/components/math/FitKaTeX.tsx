import { useLayoutEffect, useRef, useState } from 'react';
import { KaTeX } from './KaTeX';

interface FitKaTeXProps {
  latex: string;
  className?: string;
  /** Minimum scale factor before falling back to smooth horizontal scroll */
  minScale?: number;
}

/**
 * Mobile-optimierte Display-Formel:
 * Misst die unskalierte KaTeX-Breite gegen die verfügbare Containerbreite,
 * legt eine exakt skalierte Layout-Box an und skaliert ab 'left top'.
 * Dadurch wird die Formel exakt zentriert und niemals nach rechts gedrängt
 * oder abgeschnitten.
 */
export function FitKaTeX({
  latex,
  className = '',
  minScale = 0.58,
}: FitKaTeXProps) {
  const outerRef = useRef<HTMLDivElement | null>(null);
  const innerRef = useRef<HTMLDivElement | null>(null);
  const [metrics, setMetrics] = useState<{
    scale: number;
    scaledW: number | null;
    scaledH: number | null;
    needsScroll: boolean;
  }>({
    scale: 1,
    scaledW: null,
    scaledH: null,
    needsScroll: false,
  });

  useLayoutEffect(() => {
    const measure = () => {
      const outer = outerRef.current;
      const inner = innerRef.current;
      if (!outer || !inner) return;

      const available = outer.clientWidth - 4;
      // scrollWidth / offsetHeight sind Layout-Maße (unabhängig von CSS transform: scale)
      const naturalW = inner.scrollWidth;
      const naturalH = inner.offsetHeight;
      if (available <= 0 || naturalW <= 0 || naturalH <= 0) return;

      if (naturalW <= available) {
        setMetrics({
          scale: 1,
          scaledW: null,
          scaledH: null,
          needsScroll: false,
        });
      } else {
        const rawRatio = available / naturalW;
        const clamped = Math.max(minScale, Math.min(1, rawRatio));
        setMetrics({
          scale: clamped,
          scaledW: Math.ceil(naturalW * clamped),
          scaledH: Math.ceil(naturalH * clamped) + 2,
          needsScroll: rawRatio < minScale,
        });
      }
    };

    measure();
    const ro = new ResizeObserver(measure);
    if (outerRef.current) ro.observe(outerRef.current);
    if (innerRef.current) ro.observe(innerRef.current);
    const raf = requestAnimationFrame(measure);
    return () => {
      ro.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [latex, minScale]);

  const { scale, scaledW, scaledH, needsScroll } = metrics;

  return (
    <div className={`w-full ${className}`}>
      <div
        ref={outerRef}
        className={`w-full ${
          needsScroll
            ? 'overflow-x-auto pb-1'
            : 'flex justify-center overflow-hidden'
        }`}
      >
        <div
          className="relative shrink-0"
          style={
            scaledW !== null && scaledH !== null
              ? { width: `${scaledW}px`, height: `${scaledH}px` }
              : undefined
          }
        >
          <div
            ref={innerRef}
            className="w-max [&_.katex-display]:!m-0 [&_.katex-display]:!overflow-visible [&_.katex-display]:!pb-0"
            style={{
              transform: scale < 1 ? `scale(${scale})` : undefined,
              transformOrigin: 'left top',
            }}
          >
            <KaTeX latex={latex} displayMode />
          </div>
        </div>
      </div>
      {needsScroll && (
        <div className="mt-0.5 text-center text-[10px] font-medium text-slate-400">
          ← Formel wischbar →
        </div>
      )}
    </div>
  );
}
