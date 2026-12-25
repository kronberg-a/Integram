import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ChevronLeft, Hand, Maximize2, Pause, Play, RotateCcw } from 'lucide-react';
import type { AnimationConfig } from '@/types/animation';
import { SCENES } from './scenes';
import { KaTeX } from '@/components/math/KaTeX';

interface AnimationStageProps {
  config: AnimationConfig;
  activeHighlight?: string | null;
  externalValues?: Record<string, number>;
  compact?: boolean;
}

const ACCENT_DOT: Record<'neutral' | 'teal' | 'orange' | 'rose', string> = {
  neutral: 'bg-[#4338CA]',
  teal: 'bg-[#0D9488]',
  orange: 'bg-[#F97316]',
  rose: 'bg-[#E11D48]',
};

export function AnimationStage({
  config,
  activeHighlight = null,
  externalValues,
  compact = false,
}: AnimationStageProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const buildDefaults = () => {
    const map: Record<string, number> = {};
    for (const c of config.controls ?? []) {
      map[c.id] = c.defaultValue;
    }
    return map;
  };

  const [targets, setTargets] = useState<Record<string, number>>(buildDefaults);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isSnapped, setIsSnapped] = useState(false);
  const [hasTouched, setHasTouched] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const currentRef = useRef<Record<string, number>>(buildDefaults());
  const targetsRef = useRef<Record<string, number>>(targets);
  const pitchRef = useRef<number>(0.52);
  const isPlayingRef = useRef(false);
  const isDraggingRef = useRef(false);
  const activeHandleRef = useRef<string | null>(null);
  const lastPointerRef = useRef<{ x: number; y: number } | null>(null);
  const hasInteractedRef = useRef(false);

  const sceneDef = SCENES[config.scene];
  const controls = config.controls ?? [];

  useEffect(() => {
    const defaults = buildDefaults();
    setTargets(defaults);
    setIsPlaying(false);
    setIsSnapped(false);
    setHasTouched(false);
    currentRef.current = { ...defaults };
    targetsRef.current = { ...defaults };
    pitchRef.current = 0.52;
    isPlayingRef.current = false;
    hasInteractedRef.current = false;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [config.scene, JSON.stringify(config.params ?? {})]);

  useEffect(() => {
    if (!externalValues) return;
    targetsRef.current = { ...targetsRef.current, ...externalValues };
    setTargets((prev) => ({ ...prev, ...externalValues }));
    hasInteractedRef.current = true;
  }, [externalValues]);

  useEffect(() => {
    targetsRef.current = { ...targetsRef.current, ...targets };
  }, [targets]);

  useEffect(() => {
    isPlayingRef.current = isPlaying;
  }, [isPlaying]);

  // 60-FPS loop
  useEffect(() => {
    let rafId = 0;
    const startTs = performance.now();
    let playPhase = 0;

    const renderFrame = (now: number) => {
      const canvas = canvasRef.current;
      const container = containerRef.current;
      if (!canvas || !container || !sceneDef) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = container.getBoundingClientRect();
      const width = Math.max(200, Math.floor(rect.width));
      const height = Math.max(160, Math.floor(rect.height));

      if (
        canvas.width !== Math.floor(width * dpr) ||
        canvas.height !== Math.floor(height * dpr)
      ) {
        canvas.width = Math.floor(width * dpr);
        canvas.height = Math.floor(height * dpr);
      }

      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, width, height);

      const elapsed = (now - startTs) / 1000;
      const firstCtrl = controls[0];

      if (isPlayingRef.current && firstCtrl) {
        playPhase += 0.018;
        const tWave = (1 - Math.cos(playPhase)) * 0.5;
        const swept = firstCtrl.min + tWave * (firstCtrl.max - firstCtrl.min);
        const rounded = Number(
          (Math.round(swept / firstCtrl.step) * firstCtrl.step).toFixed(2)
        );
        targetsRef.current[firstCtrl.id] = rounded;
        if (Math.floor(playPhase * 10) % 2 === 0) {
          setTargets((prev) =>
            prev[firstCtrl.id] === rounded ? prev : { ...prev, [firstCtrl.id]: rounded }
          );
        }
      }

      const effectiveTargets: Record<string, number> = { ...targetsRef.current };

      if (
        config.autoPlay === true &&
        !hasInteractedRef.current &&
        !isPlayingRef.current &&
        firstCtrl &&
        firstCtrl.step < 1 &&
        elapsed < 1.5
      ) {
        const wave = Math.sin((elapsed / 1.5) * Math.PI);
        const span = (firstCtrl.max - firstCtrl.min) * 0.22;
        effectiveTargets[firstCtrl.id] = Math.max(
          firstCtrl.min,
          Math.min(firstCtrl.max, firstCtrl.defaultValue - span * wave)
        );
      }

      for (const key of Object.keys(effectiveTargets)) {
        const ctrl = controls.find((c) => c.id === key);
        const cur = currentRef.current[key] ?? effectiveTargets[key];
        const tar = effectiveTargets[key];
        if ((ctrl && ctrl.step >= 1) || Math.abs(tar - cur) < 0.002) {
          currentRef.current[key] = tar;
        } else {
          currentRef.current[key] = cur + (tar - cur) * 0.35;
        }
      }

      sceneDef.render({
        ctx,
        w: width,
        h: height,
        values: currentRef.current,
        params: config.params ?? {},
        highlight: activeHighlight ?? config.activeHighlight ?? null,
        time: elapsed,
        snapped: isSnapped,
        pitch: pitchRef.current,
        activeHandle: activeHandleRef.current,
      });

      ctx.restore();
      rafId = requestAnimationFrame(renderFrame);
    };

    rafId = requestAnimationFrame(renderFrame);
    return () => cancelAnimationFrame(rafId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [config, activeHighlight, isSnapped, isFullscreen]);

  const applyPointer = (clientX: number, clientY: number) => {
    if (!sceneDef?.onDrag || !containerRef.current || externalValues) return;
    const rect = containerRef.current.getBoundingClientRect();
    const px = clientX - rect.left;
    const py = clientY - rect.top;
    const dx = lastPointerRef.current ? clientX - lastPointerRef.current.x : 0;
    const dy = lastPointerRef.current ? clientY - lastPointerRef.current.y : 0;
    lastPointerRef.current = { x: clientX, y: clientY };

    const res = sceneDef.onDrag(
      px,
      py,
      dx,
      dy,
      rect.width,
      rect.height,
      targetsRef.current,
      controls,
      activeHandleRef.current
    );
    if (!res) return;

    if (res.pitchDelta) {
      pitchRef.current = Math.max(0.15, Math.min(1.25, pitchRef.current + res.pitchDelta));
    }
    setIsSnapped(Boolean(res.snapped));
    setTargets((prev) => {
      const merged = { ...prev, ...res.updates };
      targetsRef.current = merged;
      return merged;
    });
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!sceneDef?.onDrag || externalValues) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    if (sceneDef.pickHandle && containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      const px = e.clientX - rect.left;
      const py = e.clientY - rect.top;
      activeHandleRef.current = sceneDef.pickHandle(
        px,
        py,
        rect.width,
        rect.height,
        targetsRef.current,
        controls
      );
    } else {
      activeHandleRef.current = null;
    }
    isDraggingRef.current = true;
    hasInteractedRef.current = true;
    setHasTouched(true);
    setIsPlaying(false);
    lastPointerRef.current = { x: e.clientX, y: e.clientY };
    applyPointer(e.clientX, e.clientY);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDraggingRef.current) return;
    applyPointer(e.clientX, e.clientY);
  };

  const handlePointerUp = () => {
    isDraggingRef.current = false;
    activeHandleRef.current = null;
    lastPointerRef.current = null;
  };

  const handleReset = () => {
    const defaults = buildDefaults();
    setIsPlaying(false);
    setIsSnapped(false);
    pitchRef.current = 0.52;
    setTargets(defaults);
    targetsRef.current = { ...defaults };
  };

  const readout = sceneDef?.getStatusReadout(targets, config.params ?? {}, isSnapped);
  const liveFormula = sceneDef?.getLiveFormula?.(targets, config.params ?? {}) ?? null;

  // True Fullscreen via Portal directly into document.body (100% viewport width & height!)
  // Enlarges the ENTIRE visual unit: Graph + Live Formula + Braun Precision Sliders + Play/Reset + Zurück!
  if (isFullscreen && typeof document !== 'undefined') {
    return (
      <>
        {/* Layout placeholder so scroll position in the lesson never jumps */}
        <div
          className={`w-full bg-slate-200/40 ${
            compact ? 'h-[260px] rounded-[20px]' : '-mx-4 h-[360px] sm:mx-0 sm:rounded-[20px]'
          }`}
        />
        {createPortal(
          <div className="fixed inset-0 z-[9999] flex flex-col bg-[#F5F6F8]">
            {/* Enlarged Fullscreen Braun Top Bar */}
            <header className="flex shrink-0 items-center justify-between gap-2 border-b border-slate-200/80 bg-white px-3.5 py-2.5">
              <button
                type="button"
                onClick={() => setIsFullscreen(false)}
                aria-label="Zurück zur Lektion"
                className="inline-flex items-center gap-1 rounded-full bg-[#F5F6F8] px-3 py-1.5 text-xs font-semibold text-[#18191C] transition-transform active:scale-95"
              >
                <ChevronLeft className="h-4 w-4" />
                <span>Zurück</span>
              </button>

              <div className="flex min-w-0 items-center gap-2">
                <span
                  className={`h-2.5 w-2.5 shrink-0 rounded-full ${
                    ACCENT_DOT[readout?.accent ?? 'neutral']
                  }`}
                />
                <span className="truncate font-mono-tech text-xs font-semibold text-[#18191C]">
                  {readout?.text ?? ''}
                </span>
              </div>

              <div className="flex shrink-0 items-center gap-1.5">
                {controls.length > 0 && !externalValues && (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        hasInteractedRef.current = true;
                        setHasTouched(true);
                        setIsPlaying((p) => !p);
                      }}
                      aria-label={isPlaying ? 'Pause' : 'Animation abspielen'}
                      className={`flex h-8 w-8 items-center justify-center rounded-full transition-all active:scale-90 ${
                        isPlaying
                          ? 'bg-[#18191C] text-white'
                          : 'bg-[#F5F6F8] text-[#18191C] hover:bg-slate-200/80'
                      }`}
                    >
                      {isPlaying ? (
                        <Pause className="h-4 w-4" />
                      ) : (
                        <Play className="ml-0.5 h-4 w-4 fill-current" />
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={handleReset}
                      aria-label="Zurücksetzen"
                      className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F5F6F8] text-slate-600 transition-all hover:bg-slate-200/80 hover:text-[#18191C] active:scale-90"
                    >
                      <RotateCcw className="h-4 w-4" />
                    </button>
                  </>
                )}
              </div>
            </header>

            {/* Giant 100%-Width Interactive Canvas (min-h-0 guarantees bottom formula & slider never clip!) */}
            <div ref={containerRef} className="relative min-h-0 w-full flex-1 overflow-hidden bg-white">
              <canvas
                ref={canvasRef}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
                className="block h-full w-full touch-none cursor-grab active:cursor-grabbing"
              />
            </div>

            {/* Enlarged Live Formula + Enlarged Braun Precision Sliders (Full Width) */}
            {(liveFormula || (controls.length > 0 && !externalValues)) && (
              <div className="shrink-0 space-y-3 border-t border-slate-200/80 bg-[#F5F6F8] px-4 py-3.5">
                {liveFormula && (
                  <div className="flex items-center justify-center rounded-2xl bg-white px-4 py-2.5 text-base sm:text-lg text-[#18191C] shadow-xs ring-1 ring-slate-200/70">
                    <KaTeX latex={liveFormula} />
                  </div>
                )}

                {controls.length > 0 && !externalValues && (
                  <div className="space-y-2.5">
                    {controls.map((ctrl) => {
                      const val = targets[ctrl.id] ?? ctrl.defaultValue;
                      return (
                        <div key={ctrl.id}>
                          <div className="flex items-center justify-between px-0.5">
                            <label
                              htmlFor={`ctrl-fs-${ctrl.id}`}
                              className="text-sm font-medium text-slate-600"
                            >
                              {ctrl.label}
                            </label>
                            <span
                              className={`font-mono-tech text-sm font-bold transition-colors ${
                                isSnapped ? 'text-[#0D9488]' : 'text-[#18191C]'
                              }`}
                            >
                              {Number.isInteger(ctrl.step) ? val.toFixed(0) : val.toFixed(2)}
                              {ctrl.unit ? ` ${ctrl.unit}` : ''}
                            </span>
                          </div>
                          <div className="braun-slider-wrap-lg">
                            <div className="braun-slider-ticks" />
                            <input
                              id={`ctrl-fs-${ctrl.id}`}
                              type="range"
                              min={ctrl.min}
                              max={ctrl.max}
                              step={ctrl.step}
                              value={val}
                              onChange={(e) => {
                                hasInteractedRef.current = true;
                                setHasTouched(true);
                                setIsPlaying(false);
                                setIsSnapped(false);
                                const num = Number(e.target.value);
                                setTargets((prev) => ({ ...prev, [ctrl.id]: num }));
                              }}
                              className={`braun-slider braun-slider-lg ${isSnapped ? 'snapped' : ''}`}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}
          </div>,
          document.body
        )}
      </>
    );
  }

  return (
    <div className={`flex flex-col gap-2.5 ${compact ? '' : '-mx-4 sm:mx-0'}`}>
      {/* Edge-to-Edge on Mobile (100% Phone Width!) | Sculpted Ceramic Card on Desktop */}
      <div
        className={`flex flex-col overflow-hidden bg-white ${
          compact
            ? 'ceramic-card'
            : 'border-y border-slate-200/80 shadow-xs sm:ceramic-card sm:border'
        }`}
      >
        {/* Clean Braun Instrument Header Bar */}
        <div className="flex items-center justify-between gap-2 border-b border-slate-100 px-3.5 py-2">
          <div className="flex min-w-0 items-center gap-2">
            <span
              className={`h-2.5 w-2.5 shrink-0 rounded-full ${
                ACCENT_DOT[readout?.accent ?? 'neutral']
              }`}
            />
            <span className="truncate font-mono-tech text-[11px] font-semibold text-[#18191C]">
              {readout?.text ?? ''}
            </span>
          </div>

          <div className="flex shrink-0 items-center gap-1">
            {controls.length > 0 && !externalValues && (
              <>
                <button
                  type="button"
                  onClick={() => {
                    hasInteractedRef.current = true;
                    setHasTouched(true);
                    setIsPlaying((p) => !p);
                  }}
                  aria-label={isPlaying ? 'Pause' : 'Animation abspielen'}
                  className={`flex h-7 w-7 items-center justify-center rounded-full transition-all active:scale-90 ${
                    isPlaying
                      ? 'bg-[#18191C] text-white'
                      : 'bg-[#F5F6F8] text-[#18191C] hover:bg-slate-200/80'
                  }`}
                >
                  {isPlaying ? (
                    <Pause className="h-3.5 w-3.5" />
                  ) : (
                    <Play className="ml-0.5 h-3.5 w-3.5 fill-current" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  aria-label="Zurücksetzen"
                  className="flex h-7 w-7 items-center justify-center rounded-full bg-[#F5F6F8] text-slate-600 transition-all hover:bg-slate-200/80 hover:text-[#18191C] active:scale-90"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                </button>
              </>
            )}

            <button
              type="button"
              onClick={() => setIsFullscreen(true)}
              aria-label="Vollbild öffnen"
              className="flex h-7 w-7 items-center justify-center rounded-full bg-[#F5F6F8] text-slate-600 transition-all hover:bg-slate-200/80 hover:text-[#18191C] active:scale-90"
            >
              <Maximize2 className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* 100 % Unobstructed, Generous Precision Canvas */}
        <div
          ref={containerRef}
          className={`relative w-full bg-white ${
            compact ? 'h-[210px]' : 'h-[285px] sm:h-[305px]'
          }`}
        >
          <canvas
            ref={canvasRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            className="block h-full w-full touch-none cursor-grab active:cursor-grabbing"
          />
        </div>

        {/* Subtle Footer Hint Strip (only before first touch – never covers the graph!) */}
        {sceneDef?.onDrag && !externalValues && !hasTouched && (
          <div className="flex items-center justify-center gap-1.5 border-t border-slate-100 bg-[#FAFBFD] py-1.5 text-[11px] font-medium text-slate-500">
            <Hand className="h-3 w-3 text-[#F97316]" />
            <span>Direkt im Graphen ziehen: {sceneDef.dragHint}</span>
          </div>
        )}
      </div>

      {/* Live-Zahlen-Einsetzung (Full Mobile Width!) */}
      {liveFormula && !compact && (
        <div className="px-2.5 sm:px-0">
          <div className="flex items-center justify-center rounded-2xl bg-white px-3 py-2 text-sm text-[#18191C] shadow-2xs ring-1 ring-slate-200/70">
            <KaTeX latex={liveFormula} />
          </div>
        </div>
      )}

      {/* Synchronized Braun Precision Ticked Sliders (Full Mobile Width!) */}
      {controls.length > 0 && !externalValues && (
        <div className={`space-y-1.5 ${compact ? 'px-0.5' : 'px-3 sm:px-0.5'}`}>
          {controls.map((ctrl) => {
            const val = targets[ctrl.id] ?? ctrl.defaultValue;
            return (
              <div key={ctrl.id}>
                <div className="flex items-center justify-between px-0.5">
                  <label
                    htmlFor={`ctrl-${ctrl.id}`}
                    className="text-[11px] font-medium text-slate-500"
                  >
                    {ctrl.label}
                  </label>
                  <span
                    className={`font-mono-tech text-[11px] font-semibold transition-colors ${
                      isSnapped ? 'text-[#0D9488]' : 'text-[#18191C]'
                    }`}
                  >
                    {Number.isInteger(ctrl.step) ? val.toFixed(0) : val.toFixed(2)}
                    {ctrl.unit ? ` ${ctrl.unit}` : ''}
                  </span>
                </div>
                <div className="braun-slider-wrap">
                  <div className="braun-slider-ticks" />
                  <input
                    id={`ctrl-${ctrl.id}`}
                    type="range"
                    min={ctrl.min}
                    max={ctrl.max}
                    step={ctrl.step}
                    value={val}
                    onChange={(e) => {
                      hasInteractedRef.current = true;
                      setHasTouched(true);
                      setIsPlaying(false);
                      setIsSnapped(false);
                      const num = Number(e.target.value);
                      setTargets((prev) => ({ ...prev, [ctrl.id]: num }));
                    }}
                    className={`braun-slider ${isSnapped ? 'snapped' : ''}`}
                  />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
