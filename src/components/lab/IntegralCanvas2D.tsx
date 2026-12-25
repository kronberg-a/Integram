import { useEffect, useRef, useState } from 'react';
import { Maximize2 } from 'lucide-react';
import { LAB_COLORS } from './labTheme';
import {
  computeRiemann,
  sampleCumulativeAntiderivative,
  type CompiledFn1D,
  type CriticalFeature,
  type IntegralAnalysis,
  type IntersectionPoint,
  type RiemannMethod,
} from '@/engine/math';

export type VisualMode = 'graph' | 'area' | 'riemann' | 'arclength' | 'antiderivative';

export interface Viewport2D {
  xMin: number;
  xMax: number;
  yMin: number;
  yMax: number;
}

interface IntegralCanvas2DProps {
  fn: CompiledFn1D | null;
  secondFn?: CompiledFn1D | null;
  intersections?: IntersectionPoint[];
  derivFn?: CompiledFn1D | null;
  a: number;
  b: number;
  onDragBound: (which: 'a' | 'b', value: number, snappedExpr: string) => void;
  visualMode: VisualMode;
  riemannN: number;
  riemannMethod: RiemannMethod;
  analysis: IntegralAnalysis | null;
  preferPiScale: boolean;
  viewport: Viewport2D;
  onViewportChange: (vp: Viewport2D) => void;
  onAutoFit: () => void;
  inspectX: number;
  onInspectXChange: (x: number) => void;
  showTangent: boolean;
  showDerivativeCurve: boolean;
  // Wave 1A additions
  showCriticalPoints?: boolean;
  criticalFeatures?: CriticalFeature[];
  onSelectFeature?: (feature: CriticalFeature) => void;
  showTaylor?: boolean;
  taylorFn?: CompiledFn1D | null;
  taylorDegree?: number;
  arcPolyPoints?: Array<{ x: number; y: number }>;
  improperInfo?: { lowerInf: boolean; upperInf: boolean; cutoffR: number } | null;
}

interface SnapTarget {
  value: number;
  expr: string;
}

function buildSnapTargets(xMin: number, xMax: number, preferPi: boolean): SnapTarget[] {
  const targets: SnapTarget[] = [];
  const startInt = Math.ceil(xMin) - 1;
  const endInt = Math.floor(xMax) + 1;
  for (let k = startInt; k <= endInt; k++) {
    targets.push({ value: k, expr: String(k) });
  }
  if (preferPi) {
    const halfPi = Math.PI / 2;
    const kMin = Math.ceil(xMin / halfPi) - 1;
    const kMax = Math.floor(xMax / halfPi) + 1;
    for (let k = kMin; k <= kMax; k++) {
      if (k === 0) continue;
      let expr: string;
      if (k === 1) expr = 'pi/2';
      else if (k === -1) expr = '-pi/2';
      else if (k === 2) expr = 'pi';
      else if (k === -2) expr = '-pi';
      else if (k % 2 === 0) expr = `${k / 2}*pi`;
      else expr = `${k}*pi/2`;
      targets.push({ value: k * halfPi, expr });
    }
  }
  return targets;
}

function snapWorldX(rawX: number, xSpan: number, preferPi: boolean, xMin: number, xMax: number): { value: number; expr: string; snapped: boolean } {
  const threshold = xSpan * 0.028;
  const targets = buildSnapTargets(xMin, xMax, preferPi);
  let best: SnapTarget | null = null;
  let bestDist = threshold;
  for (const t of targets) {
    const d = Math.abs(rawX - t.value);
    if (d < bestDist) {
      bestDist = d;
      best = t;
    }
  }
  if (best) {
    return { value: best.value, expr: best.expr, snapped: true };
  }
  const rounded = Math.round(rawX * 20) / 20;
  return { value: rounded, expr: String(rounded), snapped: false };
}

function niceStep(span: number, targetTicks = 6): number {
  const rough = span / targetTicks;
  const pow10 = Math.pow(10, Math.floor(Math.log10(rough)));
  const norm = rough / pow10;
  if (norm < 1.5) return 1 * pow10;
  if (norm < 3.5) return 2 * pow10;
  if (norm < 7.5) return 5 * pow10;
  return 10 * pow10;
}

function formatPiTick(multipleOfHalfPi: number): string {
  if (multipleOfHalfPi === 0) return '0';
  if (multipleOfHalfPi === 1) return 'π/2';
  if (multipleOfHalfPi === -1) return '-π/2';
  if (multipleOfHalfPi === 2) return 'π';
  if (multipleOfHalfPi === -2) return '-π';
  if (multipleOfHalfPi % 2 === 0) return `${multipleOfHalfPi / 2}π`;
  return `${multipleOfHalfPi}π/2`;
}

function formatTickNum(v: number): string {
  if (Math.abs(v) < 1e-9) return '0';
  if (Number.isInteger(v)) return String(v);
  return Number(v.toFixed(2)).toString().replace('.', ',');
}

export function IntegralCanvas2D({
  fn,
  secondFn,
  intersections = [],
  derivFn,
  a,
  b,
  onDragBound,
  visualMode,
  riemannN,
  riemannMethod,
  analysis,
  preferPiScale,
  viewport,
  onViewportChange,
  onAutoFit,
  inspectX,
  onInspectXChange,
  showTangent,
  showDerivativeCurve,
  showCriticalPoints = false,
  criticalFeatures = [],
  onSelectFeature,
  showTaylor = false,
  taylorFn = null,
  taylorDegree = 3,
  arcPolyPoints = [],
  improperInfo = null,
}: IntegralCanvas2DProps) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [size, setSize] = useState({ width: 360, height: 248 });
  const pointersRef = useRef<Map<number, { x: number; y: number }>>(new Map());
  const viewportRef = useRef<Viewport2D>(viewport);
  viewportRef.current = viewport;

  const dragRef = useRef<{
    mode: 'none' | 'a' | 'b' | 'inspect' | 'pan' | 'pinch';
    startClientX: number;
    startClientY: number;
    startVp: Viewport2D;
    pinchStartDist: number;
    pinchStartMidX: number;
    pinchStartMidY: number;
  }>({
    mode: 'none',
    startClientX: 0,
    startClientY: 0,
    startVp: viewport,
    pinchStartDist: 1,
    pinchStartMidX: 0,
    pinchStartMidY: 0,
  });
  const [activeHandle, setActiveHandle] = useState<'a' | 'b' | 'inspect' | null>(null);

  // Non-passive wheel listener for smooth cursor-centered zoom on desktop/trackpad
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const rect = canvas.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;

      const fx = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      const fy = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
      const factor = Math.exp(e.deltaY * 0.0014);

      const vp = viewportRef.current;
      const xSpan = vp.xMax - vp.xMin;
      const ySpan = vp.yMax - vp.yMin;
      const nextXSpan = Math.max(0.4, Math.min(160, xSpan * factor));
      const nextYSpan = Math.max(0.4, Math.min(160, ySpan * factor));

      const anchorX = vp.xMin + fx * xSpan;
      const anchorY = vp.yMax - fy * ySpan;

      const nextXMin = anchorX - fx * nextXSpan;
      const nextYMax = anchorY + fy * nextYSpan;

      onViewportChange({
        xMin: nextXMin,
        xMax: nextXMin + nextXSpan,
        yMin: nextYMax - nextYSpan,
        yMax: nextYMax,
      });
    };
    canvas.addEventListener('wheel', onWheel, { passive: false });
    return () => canvas.removeEventListener('wheel', onWheel);
  }, [onViewportChange]);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const update = () => {
      const rect = el.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        setSize({ width: Math.round(rect.width), height: Math.round(rect.height) });
      }
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const toCanvasX = (wx: number) =>
    ((wx - viewport.xMin) / (viewport.xMax - viewport.xMin)) * size.width;
  const toCanvasY = (wy: number) =>
    ((viewport.yMax - wy) / (viewport.yMax - viewport.yMin)) * size.height;
  const toWorldX = (cx: number) =>
    viewport.xMin + (cx / size.width) * (viewport.xMax - viewport.xMin);

  // Main render pass
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    canvas.width = size.width * dpr;
    canvas.height = size.height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const { width: W, height: H } = size;
    const { xMin, xMax, yMin, yMax } = viewport;
    const xSpan = xMax - xMin;
    const ySpan = yMax - yMin;

    const mapX = (wx: number) => ((wx - xMin) / xSpan) * W;
    const mapY = (wy: number) => ((yMax - wy) / ySpan) * H;

    // 1. Background
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, W, H);

    // 2. Grid lines
    ctx.strokeStyle = '#ECEFF4';
    ctx.lineWidth = 1;

    const usePiTicks = preferPiScale && xSpan >= 1.5 && xSpan <= 28;
    const xStep = usePiTicks ? (xSpan > 12 ? Math.PI : Math.PI / 2) : niceStep(xSpan, 6);
    const yStep = niceStep(ySpan, 5);

    ctx.beginPath();
    const firstX = Math.ceil(xMin / xStep) * xStep;
    for (let x = firstX; x <= xMax; x += xStep) {
      const px = Math.round(mapX(x)) + 0.5;
      ctx.moveTo(px, 0);
      ctx.lineTo(px, H);
    }
    const firstY = Math.ceil(yMin / yStep) * yStep;
    for (let y = firstY; y <= yMax; y += yStep) {
      const py = Math.round(mapY(y)) + 0.5;
      ctx.moveTo(0, py);
      ctx.lineTo(W, py);
    }
    ctx.stroke();

    // 3. Axes
    const originX = mapX(0);
    const originY = mapY(0);
    const clampedAxisY = Math.max(18, Math.min(H - 18, originY));
    const clampedAxisX = Math.max(22, Math.min(W - 14, originX));

    ctx.strokeStyle = '#94A3B8';
    ctx.lineWidth = 1.25;
    ctx.beginPath();
    if (originY >= 0 && originY <= H) {
      ctx.moveTo(0, originY);
      ctx.lineTo(W - 6, originY);
    }
    if (originX >= 0 && originX <= W) {
      ctx.moveTo(originX, H);
      ctx.lineTo(originX, 6);
    }
    ctx.stroke();

    // Arrowheads
    ctx.fillStyle = '#94A3B8';
    if (originY >= 0 && originY <= H) {
      ctx.beginPath();
      ctx.moveTo(W - 1, originY);
      ctx.lineTo(W - 8, originY - 3.5);
      ctx.lineTo(W - 8, originY + 3.5);
      ctx.closePath();
      ctx.fill();
    }
    if (originX >= 0 && originX <= W) {
      ctx.beginPath();
      ctx.moveTo(originX, 1);
      ctx.lineTo(originX - 3.5, 8);
      ctx.lineTo(originX + 3.5, 8);
      ctx.closePath();
      ctx.fill();
    }

    // Tick labels
    ctx.fillStyle = '#64748B';
    ctx.font = '500 10px Inter, system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    for (let x = firstX; x <= xMax; x += xStep) {
      if (Math.abs(x) < xStep * 0.1) continue;
      const px = mapX(x);
      if (px < 16 || px > W - 16) continue;
      const label = usePiTicks
        ? formatPiTick(Math.round(x / (Math.PI / 2)))
        : formatTickNum(x);
      ctx.fillText(label, px, Math.min(H - 13, clampedAxisY + 5));
    }

    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    for (let y = firstY; y <= yMax; y += yStep) {
      if (Math.abs(y) < yStep * 0.1) continue;
      const py = mapY(y);
      if (py < 12 || py > H - 12) continue;
      ctx.fillText(formatTickNum(y), Math.max(24, clampedAxisX - 6), py);
    }

    // 4. Shaded Area / Riemann / F(x)
    const orientationSign = a <= b ? 1 : -1;
    const lo = Math.min(a, b);
    const hi = Math.max(a, b);

    if (fn && Number.isFinite(a) && Number.isFinite(b) && hi > lo) {
      if (visualMode === 'area' || visualMode === 'antiderivative') {
        const samples = 240;
        const dx = (hi - lo) / samples;
        const alpha = visualMode === 'antiderivative' ? 0.11 : 0.24;

        for (let i = 0; i < samples; i++) {
          const x0 = lo + i * dx;
          const x1 = x0 + dx;
          const y0 = fn(x0);
          const y1 = fn(x1);
          const g0 = secondFn ? secondFn(x0) : 0;
          const g1 = secondFn ? secondFn(x1) : 0;
          if (
            !Number.isFinite(y0) ||
            !Number.isFinite(y1) ||
            !Number.isFinite(g0) ||
            !Number.isFinite(g1)
          ) {
            continue;
          }
          if (Math.abs(y0) > ySpan * 20 || Math.abs(y1) > ySpan * 20) continue;

          const midDiff = 0.5 * (y0 - g0 + (y1 - g1));
          const signedPositive = midDiff * orientationSign >= 0;
          ctx.fillStyle = signedPositive
            ? `rgba(13, 148, 136, ${alpha})`
            : `rgba(225, 29, 72, ${alpha})`;

          const px0 = mapX(x0);
          const px1 = mapX(x1);
          const py0 = Math.max(-20, Math.min(H + 20, mapY(y0)));
          const py1 = Math.max(-20, Math.min(H + 20, mapY(y1)));
          const base0 = Math.max(-20, Math.min(H + 20, secondFn ? mapY(g0) : originY));
          const base1 = Math.max(-20, Math.min(H + 20, secondFn ? mapY(g1) : originY));

          ctx.beginPath();
          ctx.moveTo(px0, base0);
          ctx.lineTo(px0, py0);
          ctx.lineTo(px1, py1);
          ctx.lineTo(px1, base1);
          ctx.closePath();
          ctx.fill();
        }
      } else if (visualMode === 'riemann') {
        const diffFn: CompiledFn1D = secondFn ? (x) => fn(x) - secondFn(x) : fn;
        const riemann = computeRiemann(diffFn, a, b, riemannN, riemannMethod);

        for (const s of riemann.slices) {
          if (!Number.isFinite(s.y0) || !Number.isFinite(s.y1)) continue;
          const g0 = secondFn ? secondFn(riemannMethod === 'trapezoid' ? s.x0 : s.sampleX) : 0;
          const g1 = secondFn ? secondFn(riemannMethod === 'trapezoid' ? s.x1 : s.sampleX) : 0;
          if (!Number.isFinite(g0) || !Number.isFinite(g1)) continue;

          const contrib = s.sampleY * (s.x1 - s.x0);
          const positive = contrib >= 0;
          const px0 = mapX(s.x0);
          const px1 = mapX(s.x1);
          const basePy0 = Math.max(-20, Math.min(H + 20, secondFn ? mapY(g0) : originY));
          const basePy1 = Math.max(-20, Math.min(H + 20, secondFn ? mapY(g1) : originY));
          const py0 = Math.max(-20, Math.min(H + 20, mapY(s.y0 + g0)));
          const py1 = Math.max(-20, Math.min(H + 20, mapY(s.y1 + g1)));

          ctx.fillStyle = positive
            ? 'rgba(13, 148, 136, 0.22)'
            : 'rgba(225, 29, 72, 0.22)';
          ctx.strokeStyle = positive
            ? 'rgba(13, 148, 136, 0.72)'
            : 'rgba(225, 29, 72, 0.72)';
          ctx.lineWidth = riemannN > 45 ? 0.6 : 1.1;

          ctx.beginPath();
          ctx.moveTo(px0, basePy0);
          ctx.lineTo(px0, py0);
          ctx.lineTo(px1, py1);
          ctx.lineTo(px1, basePy1);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();

          if (riemannN <= 24 && riemannMethod !== 'trapezoid') {
            ctx.fillStyle = '#F97316';
            ctx.beginPath();
            ctx.arc(mapX(s.sampleX), mapY(fn(s.sampleX)), 2.6, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }
    }

    // 5. Discontinuity / Pole vertical dashed lines
    if (analysis?.hasDiscontinuity && analysis.discontinuityXs.length > 0) {
      ctx.save();
      ctx.strokeStyle = '#E11D48';
      ctx.lineWidth = 1.4;
      ctx.setLineDash([4, 4]);
      for (const pxWorld of analysis.discontinuityXs) {
        const px = mapX(pxWorld);
        ctx.beginPath();
        ctx.moveTo(px, 0);
        ctx.lineTo(px, H);
        ctx.stroke();
      }
      ctx.restore();
    }

    // 6. Primary Function Curve f(x) in Cobalt Violet (#4338CA)
    if (fn) {
      ctx.save();
      ctx.strokeStyle = '#4338CA';
      ctx.lineWidth = 2.3;
      ctx.lineJoin = 'round';
      ctx.lineCap = 'round';

      const curveSamples = Math.max(320, W * 2);
      let drawing = false;
      let prevPy: number | null = null;
      ctx.beginPath();

      for (let i = 0; i <= curveSamples; i++) {
        const wx = xMin + (i / curveSamples) * xSpan;
        const wy = fn(wx);
        if (!Number.isFinite(wy) || Math.abs(wy) > ySpan * 40) {
          drawing = false;
          prevPy = null;
          continue;
        }
        const px = mapX(wx);
        const py = mapY(wy);

        // Break across steep vertical asymptotes
        if (prevPy !== null && Math.abs(py - prevPy) > H * 0.9) {
          drawing = false;
        }

        if (!drawing) {
          ctx.moveTo(px, py);
          drawing = true;
        } else {
          ctx.lineTo(px, py);
        }
        prevPy = py;
      }
      ctx.stroke();
      ctx.restore();
    }

    // 6b. Secondary Function Curve g(x) in Precision Emerald (#0D9488)
    if (secondFn) {
      ctx.save();
      ctx.strokeStyle = '#0D9488';
      ctx.lineWidth = 2.1;
      ctx.lineJoin = 'round';
      ctx.lineCap = 'round';

      const curveSamples = Math.max(320, W * 2);
      let drawing = false;
      let prevPy: number | null = null;
      ctx.beginPath();

      for (let i = 0; i <= curveSamples; i++) {
        const wx = xMin + (i / curveSamples) * xSpan;
        const wy = secondFn(wx);
        if (!Number.isFinite(wy) || Math.abs(wy) > ySpan * 40) {
          drawing = false;
          prevPy = null;
          continue;
        }
        const px = mapX(wx);
        const py = mapY(wy);
        if (prevPy !== null && Math.abs(py - prevPy) > H * 0.9) {
          drawing = false;
        }
        if (!drawing) {
          ctx.moveTo(px, py);
          drawing = true;
        } else {
          ctx.lineTo(px, py);
        }
        prevPy = py;
      }
      ctx.stroke();
      ctx.restore();

      // 6c. Intersection dots between f(x) and g(x)
      for (const pt of intersections) {
        const px = mapX(pt.x);
        const py = mapY(pt.y);
        if (px < -10 || px > W + 10 || py < -10 || py > H + 10) continue;
        ctx.save();
        ctx.fillStyle = '#FFFFFF';
        ctx.strokeStyle = '#18191C';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.arc(px, py, 4.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }
    }

    // 7. Cumulative Antiderivative F(x) = \int_a^x (f(t) - g(t)) dt overlay
    if (fn && visualMode === 'antiderivative' && Number.isFinite(a)) {
      const targetFn: CompiledFn1D = secondFn ? (x) => fn(x) - secondFn(x) : fn;
      const pts = sampleCumulativeAntiderivative(targetFn, a, xMin, xMax, 220);
      ctx.save();
      ctx.strokeStyle = '#18191C';
      ctx.lineWidth = 2.1;
      ctx.setLineDash([5, 3]);
      ctx.beginPath();
      let drawing = false;
      for (const p of pts) {
        if (!Number.isFinite(p.F)) {
          drawing = false;
          continue;
        }
        const px = mapX(p.x);
        const py = mapY(p.F);
        if (py < -H || py > H * 2) {
          drawing = false;
          continue;
        }
        if (!drawing) {
          ctx.moveTo(px, py);
          drawing = true;
        } else {
          ctx.lineTo(px, py);
        }
      }
      ctx.stroke();
      ctx.restore();

      // Highlight F(b) - F(a) = F(b) vertical bar at x = b
      if (analysis?.signedValue !== null && analysis?.signedValue !== undefined) {
        const fb = analysis.signedValue;
        const pbX = mapX(b);
        const pbY = mapY(fb);
        const p0Y = mapY(0);

        ctx.save();
        ctx.strokeStyle = '#F97316';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(pbX, p0Y);
        ctx.lineTo(pbX, pbY);
        ctx.stroke();

        // Anchor point (a, 0)
        ctx.fillStyle = '#FFFFFF';
        ctx.strokeStyle = '#18191C';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(mapX(a), p0Y, 4.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Target point (b, F(b))
        ctx.fillStyle = '#F97316';
        ctx.beginPath();
        ctx.arc(pbX, pbY, 5, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

      // 7b. Arc-length polygonal approximation overlay
      if (visualMode === 'arclength' && arcPolyPoints.length >= 2) {
        ctx.save();
        ctx.strokeStyle = '#F97316';
        ctx.lineWidth = 2.4;
        ctx.lineJoin = 'round';
        ctx.beginPath();
        let started = false;
        for (const pt of arcPolyPoints) {
          if (!Number.isFinite(pt.y)) {
            started = false;
            continue;
          }
          const px = mapX(pt.x);
          const py = mapY(pt.y);
          if (!started) {
            ctx.moveTo(px, py);
            started = true;
          } else {
            ctx.lineTo(px, py);
          }
        }
        ctx.stroke();

        // Vertices along polygon (show dots when n <= 28)
        if (arcPolyPoints.length <= 29) {
          for (const pt of arcPolyPoints) {
            if (!Number.isFinite(pt.y)) continue;
            const px = mapX(pt.x);
            const py = mapY(pt.y);
            ctx.fillStyle = '#FFFFFF';
            ctx.strokeStyle = '#F97316';
            ctx.lineWidth = 1.8;
            ctx.beginPath();
            ctx.arc(px, py, 3.2, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
          }
        }
        ctx.restore();
      }

      // 8. Boundary vertical dashed lines + Draggable a / b Handles on x-axis (hidden in pure Graph mode)
    if (visualMode !== 'graph' && Number.isFinite(a) && Number.isFinite(b)) {
      const handleY = Math.max(16, Math.min(H - 16, originY));
      const drawBound = (val: number, label: 'a' | 'b', isInfEdge = false) => {
        const px = mapX(val);
        if (px < -12 || px > W + 12) return;

        // Vertical dashed line to curve
        ctx.save();
        ctx.strokeStyle = 'rgba(249, 115, 22, 0.55)';
        ctx.lineWidth = 1.25;
        ctx.setLineDash([3, 3]);
        ctx.beginPath();
        if (fn) {
          const fy = fn(val);
          if (Number.isFinite(fy)) {
            ctx.moveTo(px, handleY);
            ctx.lineTo(px, Math.max(0, Math.min(H, mapY(fy))));
          } else {
            ctx.moveTo(px, 0);
            ctx.lineTo(px, H);
          }
        }
        ctx.stroke();
        ctx.restore();

        // Tactile Braun Tangerine handle
        const isDragging = activeHandle === label;
        const r = isDragging ? 9 : 7.5;
        ctx.save();
        ctx.shadowColor = 'rgba(249, 115, 22, 0.35)';
        ctx.shadowBlur = isDragging ? 10 : 6;
        ctx.fillStyle = isInfEdge ? '#18191C' : '#F97316';
        ctx.beginPath();
        ctx.arc(px, handleY, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.lineWidth = 2.2;
        ctx.strokeStyle = '#FFFFFF';
        ctx.stroke();
        ctx.restore();

        // Tiny letter inside handle
        ctx.fillStyle = '#FFFFFF';
        ctx.font = '700 9px Inter, system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(isInfEdge ? '∞' : label, px, handleY + 0.5);
      };

      drawBound(a, 'a', !!improperInfo?.lowerInf);
      drawBound(b, 'b', !!improperInfo?.upperInf);
    }

    // 9. Graph Mode: Derivative curve f'(x) + Interactive Curve Inspector & Tangent Line
    if (fn && visualMode === 'graph') {
      const evalSlope = (x: number): number => {
        if (derivFn) {
          const d = derivFn(x);
          if (Number.isFinite(d)) return d;
        }
        const h = 1e-5;
        return (fn(x + h) - fn(x - h)) / (2 * h);
      };

      // 9a. Optional Derivative Curve f'(x) in Precision Emerald (#0D9488)
      if (showDerivativeCurve) {
        ctx.save();
        ctx.strokeStyle = '#0D9488';
        ctx.lineWidth = 1.9;
        ctx.setLineDash([5, 3]);
        const dSamples = Math.max(260, W);
        let drawing = false;
        let prevPy: number | null = null;
        ctx.beginPath();
        for (let i = 0; i <= dSamples; i++) {
          const wx = xMin + (i / dSamples) * xSpan;
          const wy = evalSlope(wx);
          if (!Number.isFinite(wy) || Math.abs(wy) > ySpan * 30) {
            drawing = false;
            prevPy = null;
            continue;
          }
          const px = mapX(wx);
          const py = mapY(wy);
          if (prevPy !== null && Math.abs(py - prevPy) > H * 0.9) {
            drawing = false;
          }
          if (!drawing) {
            ctx.moveTo(px, py);
            drawing = true;
          } else {
            ctx.lineTo(px, py);
          }
          prevPy = py;
        }
        ctx.stroke();
        ctx.restore();
      }

      // 9a2. Optional Taylor Polynomial T_n(x) in Signal Rose (#E11D48)
      if (showTaylor && taylorFn) {
        ctx.save();
        ctx.strokeStyle = '#E11D48';
        ctx.lineWidth = 2.0;
        ctx.setLineDash([6, 3]);
        const tSamples = Math.max(260, W);
        let drawing = false;
        let prevPy: number | null = null;
        ctx.beginPath();
        for (let i = 0; i <= tSamples; i++) {
          const wx = xMin + (i / tSamples) * xSpan;
          const wy = taylorFn(wx);
          if (!Number.isFinite(wy) || Math.abs(wy) > ySpan * 20) {
            drawing = false;
            prevPy = null;
            continue;
          }
          const px = mapX(wx);
          const py = mapY(wy);
          if (prevPy !== null && Math.abs(py - prevPy) > H * 0.9) {
            drawing = false;
          }
          if (!drawing) {
            ctx.moveTo(px, py);
            drawing = true;
          } else {
            ctx.lineTo(px, py);
          }
          prevPy = py;
        }
        ctx.stroke();
        ctx.restore();
      }

      // 9a3. Optional Critical Points (Roots, Extrema, Inflection) using strict 4-color semantics
      if (showCriticalPoints && criticalFeatures.length > 0) {
        for (const feat of criticalFeatures) {
          const px = mapX(feat.x);
          const py = mapY(feat.y);
          if (px < -10 || px > W + 10 || py < -10 || py > H + 10) continue;
          ctx.save();
          if (feat.kind === 'root') {
            ctx.fillStyle = LAB_COLORS.white;
            ctx.strokeStyle = LAB_COLORS.secondary;
            ctx.lineWidth = 2.2;
            ctx.beginPath();
            ctx.arc(px, py, 4.5, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
          } else if (feat.kind === 'max' || feat.kind === 'min') {
            ctx.fillStyle = LAB_COLORS.accent;
            ctx.strokeStyle = LAB_COLORS.white;
            ctx.lineWidth = 1.8;
            ctx.beginPath();
            ctx.moveTo(px, py - 5.5);
            ctx.lineTo(px + 5.5, py);
            ctx.lineTo(px, py + 5.5);
            ctx.lineTo(px - 5.5, py);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
          } else {
            ctx.fillStyle = LAB_COLORS.primary;
            ctx.strokeStyle = LAB_COLORS.white;
            ctx.lineWidth = 1.8;
            ctx.fillRect(px - 4, py - 4, 8, 8);
            ctx.strokeRect(px - 4, py - 4, 8, 8);
          }
          ctx.restore();
        }
      }

      // 9b. Inspector point (x0, f(x0)) + Tangent Line
      const y0 = fn(inspectX);
      const slope = evalSlope(inspectX);
      if (Number.isFinite(y0) && Math.abs(y0) < ySpan * 20) {
        const px0 = mapX(inspectX);
        const py0 = mapY(y0);

        // Dashed projection lines to axes
        ctx.save();
        ctx.strokeStyle = 'rgba(100, 116, 139, 0.45)';
        ctx.lineWidth = 1.1;
        ctx.setLineDash([3, 3]);
        ctx.beginPath();
        ctx.moveTo(px0, Math.max(0, Math.min(H, originY)));
        ctx.lineTo(px0, py0);
        ctx.moveTo(Math.max(0, Math.min(W, originX)), py0);
        ctx.lineTo(px0, py0);
        ctx.stroke();
        ctx.restore();

        // Tangent line in Braun Tangerine (#F97316)
        if (showTangent && Number.isFinite(slope) && Math.abs(slope) < 1e4) {
          const tLeftX = xMin;
          const tRightX = xMax;
          const tLeftY = y0 + slope * (tLeftX - inspectX);
          const tRightY = y0 + slope * (tRightX - inspectX);

          // Subtle right-angled slope triangle (dx = nice unit)
          const triDx = Math.min(xSpan * 0.16, 1);
          const triEndX = inspectX + triDx;
          const triEndY = y0 + slope * triDx;
          const pTriCornerX = mapX(triEndX);
          const pTriCornerY = py0;
          const pTriTopY = mapY(triEndY);
          if (Math.abs(pTriTopY - py0) > 6 && Math.abs(pTriTopY - py0) < H * 0.7) {
            ctx.save();
            ctx.fillStyle = 'rgba(249, 115, 22, 0.10)';
            ctx.beginPath();
            ctx.moveTo(px0, py0);
            ctx.lineTo(pTriCornerX, pTriCornerY);
            ctx.lineTo(pTriCornerX, pTriTopY);
            ctx.closePath();
            ctx.fill();
            ctx.restore();
          }

          ctx.save();
          ctx.strokeStyle = '#F97316';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(mapX(tLeftX), mapY(tLeftY));
          ctx.lineTo(mapX(tRightX), mapY(tRightY));
          ctx.stroke();
          ctx.restore();
        }

        // Synced point on derivative curve (x0, f'(x0))
        if (showDerivativeCurve && Number.isFinite(slope) && Math.abs(slope) < ySpan * 20) {
          ctx.save();
          ctx.fillStyle = '#0D9488';
          ctx.strokeStyle = '#FFFFFF';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(px0, mapY(slope), 4.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          ctx.restore();
        }

        // Tactile Braun Tangerine handle on curve (x0, f(x0))
        const isDragging = activeHandle === 'inspect';
        ctx.save();
        ctx.shadowColor = 'rgba(249, 115, 22, 0.42)';
        ctx.shadowBlur = isDragging ? 12 : 7;
        ctx.fillStyle = '#F97316';
        ctx.beginPath();
        ctx.arc(px0, py0, isDragging ? 8.5 : 7, 0, Math.PI * 2);
        ctx.fill();
        ctx.lineWidth = 2.2;
        ctx.strokeStyle = '#FFFFFF';
        ctx.stroke();
        ctx.restore();
      }
    }
  }, [
    fn,
    secondFn,
    intersections,
    derivFn,
    a,
    b,
    visualMode,
    riemannN,
    riemannMethod,
    analysis,
    preferPiScale,
    viewport,
    size,
    activeHandle,
    inspectX,
    showTangent,
    showDerivativeCurve,
    showCriticalPoints,
    criticalFeatures,
    showTaylor,
    taylorFn,
    arcPolyPoints,
    improperInfo,
  ]);

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const cx = e.clientX - rect.left;
    const cy = e.clientY - rect.top;

    pointersRef.current.set(e.pointerId, { x: cx, y: cy });
    e.currentTarget.setPointerCapture(e.pointerId);

    // Transition to 2-finger pinch-to-zoom
    if (pointersRef.current.size === 2) {
      const [p1, p2] = Array.from(pointersRef.current.values());
      const dist = Math.max(10, Math.hypot(p2.x - p1.x, p2.y - p1.y));
      setActiveHandle(null);
      dragRef.current = {
        mode: 'pinch',
        startClientX: 0,
        startClientY: 0,
        startVp: viewport,
        pinchStartDist: dist,
        pinchStartMidX: (p1.x + p2.x) * 0.5,
        pinchStartMidY: (p1.y + p2.y) * 0.5,
      };
      return;
    }

    if (pointersRef.current.size > 2) return;

    const handleY = Math.max(16, Math.min(size.height - 16, toCanvasY(0)));
    const ax = toCanvasX(a);
    const bx = toCanvasX(b);
    const distA = Math.hypot(cx - ax, cy - handleY);
    const distB = Math.hypot(cx - bx, cy - handleY);

    let mode: 'a' | 'b' | 'inspect' | 'pan' = 'pan';
    if (visualMode === 'graph' && fn) {
      // Check tap on critical feature first
      if (showCriticalPoints && criticalFeatures.length > 0) {
        let nearest: CriticalFeature | null = null;
        let nearestDist = 18;
        for (const feat of criticalFeatures) {
          const d = Math.hypot(cx - toCanvasX(feat.x), cy - toCanvasY(feat.y));
          if (d < nearestDist) {
            nearestDist = d;
            nearest = feat;
          }
        }
        if (nearest) {
          onInspectXChange(nearest.x);
          onSelectFeature?.(nearest);
          return;
        }
      }
      const y0 = fn(inspectX);
      const px0 = toCanvasX(inspectX);
      const py0 = Number.isFinite(y0) ? toCanvasY(y0) : -999;
      if (Math.hypot(cx - px0, cy - py0) <= 30 || Math.abs(cx - px0) <= 18) {
        mode = 'inspect';
        setActiveHandle('inspect');
      }
    } else if (visualMode !== 'graph' && (distA <= 26 || distB <= 26)) {
      const picked = distA <= distB ? 'a' : 'b';
      const isInfPicked =
        (picked === 'a' && improperInfo?.lowerInf) ||
        (picked === 'b' && improperInfo?.upperInf);
      if (!isInfPicked) {
        mode = picked;
        setActiveHandle(mode);
      }
    }

    dragRef.current = {
      mode,
      startClientX: e.clientX,
      startClientY: e.clientY,
      startVp: viewport,
      pinchStartDist: 1,
      pinchStartMidX: 0,
      pinchStartMidY: 0,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const cx = e.clientX - rect.left;
    const cy = e.clientY - rect.top;

    if (pointersRef.current.has(e.pointerId)) {
      pointersRef.current.set(e.pointerId, { x: cx, y: cy });
    }

    const drag = dragRef.current;
    if (drag.mode === 'none') return;

    // 2-finger pinch-to-zoom centered on midpoint between fingers
    if (drag.mode === 'pinch' && pointersRef.current.size >= 2) {
      const [p1, p2] = Array.from(pointersRef.current.values());
      const curDist = Math.max(10, Math.hypot(p2.x - p1.x, p2.y - p1.y));
      const curMidX = (p1.x + p2.x) * 0.5;
      const curMidY = (p1.y + p2.y) * 0.5;

      const scale = drag.pinchStartDist / curDist;
      const startXSpan = drag.startVp.xMax - drag.startVp.xMin;
      const startYSpan = drag.startVp.yMax - drag.startVp.yMin;
      const nextXSpan = Math.max(0.4, Math.min(160, startXSpan * scale));
      const nextYSpan = Math.max(0.4, Math.min(160, startYSpan * scale));

      const anchorWx = drag.startVp.xMin + (drag.pinchStartMidX / size.width) * startXSpan;
      const anchorWy = drag.startVp.yMax - (drag.pinchStartMidY / size.height) * startYSpan;

      const nextXMin = anchorWx - (curMidX / size.width) * nextXSpan;
      const nextYMax = anchorWy + (curMidY / size.height) * nextYSpan;

      onViewportChange({
        xMin: nextXMin,
        xMax: nextXMin + nextXSpan,
        yMin: nextYMax - nextYSpan,
        yMax: nextYMax,
      });
      return;
    }

    if (drag.mode === 'inspect') {
      const clampedX = Math.max(0, Math.min(size.width, cx));
      const rawWorldX = toWorldX(clampedX);
      const snapped = snapWorldX(
        rawWorldX,
        viewport.xMax - viewport.xMin,
        preferPiScale,
        viewport.xMin,
        viewport.xMax
      );
      onInspectXChange(snapped.value);
      return;
    }

    if (drag.mode === 'a' || drag.mode === 'b') {
      const clampedX = Math.max(0, Math.min(size.width, cx));
      const rawWorldX = toWorldX(clampedX);
      const snapped = snapWorldX(
        rawWorldX,
        viewport.xMax - viewport.xMin,
        preferPiScale,
        viewport.xMin,
        viewport.xMax
      );
      onDragBound(drag.mode, snapped.value, snapped.expr);
      return;
    }

    // Pan viewport
    const dxPx = e.clientX - drag.startClientX;
    const dyPx = e.clientY - drag.startClientY;
    const xSpan = drag.startVp.xMax - drag.startVp.xMin;
    const ySpan = drag.startVp.yMax - drag.startVp.yMin;
    const dxW = -(dxPx / size.width) * xSpan;
    const dyW = (dyPx / size.height) * ySpan;
    onViewportChange({
      xMin: drag.startVp.xMin + dxW,
      xMax: drag.startVp.xMax + dxW,
      yMin: drag.startVp.yMin + dyW,
      yMax: drag.startVp.yMax + dyW,
    });
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLCanvasElement>) => {
    pointersRef.current.delete(e.pointerId);
    if (pointersRef.current.size === 0) {
      dragRef.current.mode = 'none';
      setActiveHandle(null);
    } else if (pointersRef.current.size === 1) {
      // Prevent jump when lifting one finger after a pinch
      dragRef.current.mode = 'none';
      setActiveHandle(null);
    }
  };

  return (
    <div
      ref={wrapRef}
      className="relative h-[222px] w-full overflow-hidden rounded-[16px] border border-slate-200/70 bg-white select-none"
    >
      <canvas
        ref={canvasRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className="block h-full w-full touch-none cursor-grab active:cursor-grabbing"
      />

      {/* Top-left tiny legend pill */}
      <div className="pointer-events-none absolute top-2.5 left-2.5 flex items-center gap-2 rounded-full bg-white/88 px-2.5 py-1 text-[10px] font-medium text-slate-600 shadow-sm backdrop-blur-sm">
        <span className="flex items-center gap-1">
          <span className="h-2 w-2 rounded-full bg-[#4338CA]" />
          f(x)
        </span>
        {secondFn && (
          <span className="flex items-center gap-1">
            <span className="h-2 w-2 rounded-full bg-[#0D9488]" />
            g(x)
          </span>
        )}
        {visualMode === 'antiderivative' && (
          <span className="flex items-center gap-1">
            <span className="h-2 w-2 rounded-full bg-[#18191C]" />
            F(x)
          </span>
        )}
        {visualMode === 'graph' && showDerivativeCurve && (
          <span className="flex items-center gap-1">
            <span className="h-2 w-2 rounded-full bg-[#0D9488]" />
            f′(x)
          </span>
        )}
        {visualMode === 'graph' && showTaylor && (
          <span className="flex items-center gap-1">
            <span className="h-2 w-2 rounded-full bg-[#E11D48]" />
            T_{taylorDegree}
          </span>
        )}
        {visualMode === 'arclength' ? (
          <span className="flex items-center gap-1">
            <span className="h-2 w-2 rounded-full bg-[#F97316]" />
            Polygonzug
          </span>
        ) : visualMode !== 'graph' ? (
          <span className="flex items-center gap-1">
            <span className="h-2 w-2 rounded-full bg-[#F97316]" />
            a, b ziehen
          </span>
        ) : (
          <span className="flex items-center gap-1">
            <span className="h-2 w-2 rounded-full bg-[#F97316]" />
            Punkt ziehen
          </span>
        )}
      </div>

      {/* Bottom-right minimal Auto-Fit button (no +/- buttons; zoom directly by pinch or wheel) */}
      <button
        type="button"
        onClick={onAutoFit}
        aria-label="Ansicht anpassen"
        title="Auto-Fit"
        className="absolute right-2.5 bottom-2.5 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-slate-600 shadow-sm ring-1 ring-slate-200/70 backdrop-blur-sm transition hover:bg-slate-100 active:scale-95"
      >
        <Maximize2 className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}
