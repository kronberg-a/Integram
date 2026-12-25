import { useEffect, useRef, useState } from 'react';

export interface CapsuleOption<T extends string = string> {
  id: T;
  label: string;
}

interface CapsuleBarProps<T extends string> {
  options: readonly CapsuleOption<T>[];
  value: T | null;
  onChange: (id: T) => void;
  /** 'scroll' für viele/scrollbare Optionen, 'equal' für 2–4 gleichbreite Optionen */
  layout?: 'scroll' | 'equal';
  /** Kompakter für Subfilter oder kleine Bereiche */
  size?: 'sm' | 'md';
  className?: string;
}

/**
 * Einheitliche „Unified Capsule Track“-Auswahlleiste (Konzept B):
 * - Helle Porzellan-Kapsel (#E8EAEE), aktive Pill immer erhaben weiß (#FFFFFF)
 * - Immer 100 % volle Breite (w-full) und einheitliche Höhe in der gesamten App
 * - Kein grauer Scrollbar-Balken (no-scrollbar), stattdessen dynamischer Edge-Fade
 * - Auto-Center beim Antippen + Mausrad-Horizontal-Scroll am Desktop
 */
export function CapsuleBar<T extends string>({
  options,
  value,
  onChange,
  layout = 'scroll',
  className = '',
}: CapsuleBarProps<T>) {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const itemRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [fadeLeft, setFadeLeft] = useState(false);
  const [fadeRight, setFadeRight] = useState(false);

  const updateFades = () => {
    const el = scrollRef.current;
    if (!el || layout === 'equal') {
      setFadeLeft(false);
      setFadeRight(false);
      return;
    }
    const maxScroll = el.scrollWidth - el.clientWidth;
    setFadeLeft(el.scrollLeft > 4);
    setFadeRight(maxScroll - el.scrollLeft > 4);
  };

  useEffect(() => {
    updateFades();
    const el = scrollRef.current;
    if (!el || layout === 'equal') return;
    const ro = new ResizeObserver(updateFades);
    ro.observe(el);
    return () => ro.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [options.length, layout]);

  const handleSelect = (id: T) => {
    onChange(id);
    if (layout === 'scroll') {
      itemRefs.current[id]?.scrollIntoView({
        behavior: 'smooth',
        inline: 'center',
        block: 'nearest',
      });
    }
  };

  const padClass = 'px-3 py-1.5 text-[11.5px]';

  if (layout === 'equal') {
    return (
      <div
        className={`grid w-full gap-0.5 rounded-full bg-[#E8EAEE] p-0.5 font-semibold ${className}`}
        style={{ gridTemplateColumns: `repeat(${options.length}, minmax(0, 1fr))` }}
      >
        {options.map((opt) => {
          const active = opt.id === value;
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => handleSelect(opt.id)}
              className={`truncate rounded-full text-center transition-all ${padClass} ${
                active
                  ? 'bg-white text-[#18191C] shadow-2xs'
                  : 'text-slate-500 hover:text-[#18191C]'
              }`}
            >
              {opt.label}
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <div className={`relative w-full overflow-hidden rounded-full bg-[#E8EAEE] p-0.5 ${className}`}>
      <div
        ref={scrollRef}
        onScroll={updateFades}
        onWheel={(e) => {
          const el = scrollRef.current;
          if (!el || el.scrollWidth <= el.clientWidth) return;
          if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
            el.scrollLeft += e.deltaY;
            e.preventDefault();
          }
        }}
        className="no-scrollbar flex snap-x snap-mandatory gap-0.5 overflow-x-auto font-semibold"
      >
        {options.map((opt) => {
          const active = opt.id === value;
          return (
            <button
              key={opt.id}
              ref={(node) => {
                itemRefs.current[opt.id] = node;
              }}
              type="button"
              onClick={() => handleSelect(opt.id)}
              className={`min-w-fit flex-1 snap-start whitespace-nowrap rounded-full text-center transition-all ${padClass} ${
                active
                  ? 'bg-white text-[#18191C] shadow-2xs'
                  : 'text-slate-500 hover:text-[#18191C]'
              }`}
            >
              {opt.label}
            </button>
          );
        })}
      </div>

      {fadeLeft && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-7 rounded-l-full bg-gradient-to-r from-[#E8EAEE] via-[#E8EAEE]/80 to-transparent"
        />
      )}
      {fadeRight && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-7 rounded-r-full bg-gradient-to-l from-[#E8EAEE] via-[#E8EAEE]/80 to-transparent"
        />
      )}
    </div>
  );
}
