import { useEffect, useMemo, useRef, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { FitKaTeX } from '@/components/math/FitKaTeX';
import { CapsuleBar } from '@/components/ui/CapsuleBar';
import { astToLatex, compileExpr2D, parseExpression, type CompiledFn2D } from '@/engine/math';
import { LAB_COLORS } from './labTheme';

interface OdePreset {
  id: string;
  label: string;
  expr: string;
  x0: number;
  y0: number;
}

const ODE_PRESETS: OdePreset[] = [
  { id: 'logistic', label: 'Logistisch', expr: 'y*(1 - y)', x0: 0, y0: 0.2 },
  { id: 'decay', label: 'Zerfall', expr: '-0.5*y', x0: -2, y0: 2 },
  { id: 'circles', label: 'Kreise', expr: '-x/y', x0: 0, y0: 1.5 },
  { id: 'wave', label: 'Schwingung', expr: 'cos(x) - 0.3*y', x0: -2, y0: 0.5 },
  { id: 'parab', label: 'x² − y', expr: 'x^2 - y', x0: -1.5, y0: 1 },
];

function clamp(v: number, lo: number, hi: number): number {
  return Math.max(lo, Math.min(hi, v));
}

function integrateRK4(
  fn: CompiledFn2D,
  x0: number,
  y0: number,
  dir: 1 | -1,
  xLimit: number,
  yLimit: number
): Array<{ x: number; y: number }> {
  const pts: Array<{ x: number; y: number }> = [{ x: x0, y: y0 }];
  const h = 0.04 * dir;
  let x = x0;
  let y = y0;
  for (let i = 0; i < 240; i++) {
    const k1 = fn(x, y);
    if (!Number.isFinite(k1) || Math.abs(k1) > 80) break;
    const k2 = fn(x + 0.5 * h, y + 0.5 * h * k1);
    const k3 = fn(x + 0.5 * h, y + 0.5 * h * k2);
    const k4 = fn(x + h, y + h * k3);
    if (!Number.isFinite(k2) || !Number.isFinite(k3) || !Number.isFinite(k4)) break;
    const ny = y + (h / 6) * (k1 + 2 * k2 + 2 * k3 + k4);
    const nx = x + h;
    if (!Number.isFinite(ny) || Math.abs(nx) > xLimit + 0.2 || Math.abs(ny) > yLimit + 0.5) break;
    pts.push({ x: nx, y: ny });
    x = nx;
    y = ny;
  }
  return pts;
}

interface OdeLabViewProps {
  initialExpr?: string;
}

export function OdeLabView({ initialExpr }: OdeLabViewProps = {}) {
  const [expr, setExpr] = useState(initialExpr ?? 'y*(1 - y)');
  const [activePreset, setActivePreset] = useState<string | null>(initialExpr ? null : 'logistic');
  const [x0, setX0] = useState(0);
  const [y0, setY0] = useState(0.2);
  const [canvasTick, setCanvasTick] = useState(0);

  useEffect(() => {
    if (initialExpr) {
      setExpr(initialExpr);
      setActivePreset(null);
    }
  }, [initialExpr]);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const draggingRef = useRef(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setCanvasTick((t) => t + 1));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const parsed = useMemo(() => parseExpression(expr), [expr]);
  const compiled = useMemo(() => (parsed.ok ? compileExpr2D(parsed.ast) : null), [parsed]);
  const slopeAtP0 = useMemo(() => {
    if (!compiled) return null;
    const s = compiled(x0, y0);
    return Number.isFinite(s) ? s : null;
  }, [compiled, x0, y0]);

  const xMin = -4;
  const xMax = 4;
  const yMin = -3;
  const yMax = 3;

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const rect = container.getBoundingClientRect();
    const w = Math.max(240, Math.floor(rect.width));
    const h = 228;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);

    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, w, h);

    const toX = (wx: number) => ((wx - xMin) / (xMax - xMin)) * w;
    const toY = (wy: number) => ((yMax - wy) / (yMax - yMin)) * h;

    // Subtle grid
    ctx.strokeStyle = LAB_COLORS.grid;
    ctx.lineWidth = 1;
    for (let gx = Math.ceil(xMin); gx <= Math.floor(xMax); gx++) {
      const px = toX(gx);
      ctx.beginPath();
      ctx.moveTo(px, 0);
      ctx.lineTo(px, h);
      ctx.stroke();
    }
    for (let gy = Math.ceil(yMin); gy <= Math.floor(yMax); gy++) {
      const py = toY(gy);
      ctx.beginPath();
      ctx.moveTo(0, py);
      ctx.lineTo(w, py);
      ctx.stroke();
    }

    // Axes
    ctx.strokeStyle = LAB_COLORS.axis;
    ctx.lineWidth = 1.25;
    ctx.beginPath();
    ctx.moveTo(0, toY(0));
    ctx.lineTo(w, toY(0));
    ctx.moveTo(toX(0), 0);
    ctx.lineTo(toX(0), h);
    ctx.stroke();

    // Direction field (slope segments in Kobalt-Violett)
    if (compiled) {
      const cols = 17;
      const rows = 13;
      const segLenPx = 9;
      ctx.strokeStyle = 'rgba(67, 56, 202, 0.42)';
      ctx.lineWidth = 1.3;
      ctx.lineCap = 'round';
      for (let i = 0; i < cols; i++) {
        const wx = xMin + ((i + 0.5) / cols) * (xMax - xMin);
        for (let j = 0; j < rows; j++) {
          const wy = yMin + ((j + 0.5) / rows) * (yMax - yMin);
          const m = compiled(wx, wy);
          if (!Number.isFinite(m) || Math.abs(m) > 100) continue;
          const px = toX(wx);
          const py = toY(wy);
          // Scale slope into pixel space
          const dxPx = 1;
          const dyPx = -m * ((h / (yMax - yMin)) / (w / (xMax - xMin)));
          const norm = Math.hypot(dxPx, dyPx);
          const ux = (dxPx / norm) * (segLenPx * 0.5);
          const uy = (dyPx / norm) * (segLenPx * 0.5);
          ctx.beginPath();
          ctx.moveTo(px - ux, py - uy);
          ctx.lineTo(px + ux, py + uy);
          ctx.stroke();
        }
      }

      // RK4 solution curve through (x0, y0) in Precision Emerald (#0D9488)
      const fwd = integrateRK4(compiled, x0, y0, 1, xMax, yMax);
      const bwd = integrateRK4(compiled, x0, y0, -1, xMax, yMax).reverse();
      const fullCurve = [...bwd.slice(0, -1), ...fwd];

      if (fullCurve.length > 1) {
        ctx.save();
        ctx.strokeStyle = LAB_COLORS.secondary;
        ctx.lineWidth = 2.6;
        ctx.lineJoin = 'round';
        ctx.beginPath();
        fullCurve.forEach((pt, idx) => {
          const px = toX(pt.x);
          const py = toY(pt.y);
          if (idx === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        });
        ctx.stroke();
        ctx.restore();
      }
    }

    // Initial condition handle (x0, y0) in Braun Tangerine
    const hx = toX(x0);
    const hy = toY(y0);
    ctx.beginPath();
    ctx.arc(hx, hy, 12, 0, Math.PI * 2);
    ctx.fillStyle = LAB_COLORS.accentSoft;
    ctx.fill();
    ctx.beginPath();
    ctx.arc(hx, hy, 6, 0, Math.PI * 2);
    ctx.fillStyle = LAB_COLORS.accent;
    ctx.fill();
    ctx.strokeStyle = LAB_COLORS.white;
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.restore();
  }, [compiled, x0, y0, canvasTick]);

  const updatePointFromEvent = (clientX: number, clientY: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const wx = xMin + ((clientX - rect.left) / rect.width) * (xMax - xMin);
    const wy = yMax - ((clientY - rect.top) / 228) * (yMax - yMin);
    setX0(Number(clamp(wx, xMin + 0.1, xMax - 0.1).toFixed(2)));
    setY0(Number(clamp(wy, yMin + 0.1, yMax - 0.1).toFixed(2)));
  };

  return (
    <div className="space-y-3 pb-28">
      {/* Presets */}
      <CapsuleBar
        size="sm"
        options={ODE_PRESETS.map((p) => ({ id: p.id, label: p.label }))}
        value={activePreset}
        onChange={(id) => {
          const hit = ODE_PRESETS.find((p) => p.id === id);
          if (hit) {
            setExpr(hit.expr);
            setX0(hit.x0);
            setY0(hit.y0);
            setActivePreset(hit.id);
          }
        }}
      />

      {/* DGL Eingabe */}
      <div className="ceramic-card px-3.5 py-2.5">
        <div className="flex items-center gap-2">
          <span className="font-mono-tech shrink-0 text-xs font-bold text-[#4338CA]">y′ =</span>
          <input
            type="text"
            value={expr}
            onChange={(e) => {
              setExpr(e.target.value);
              setActivePreset(null);
            }}
            placeholder="z. B. y*(1 - y) oder -x/y"
            className="font-mono-tech min-w-0 flex-1 rounded-xl bg-[#F5F6F8] px-2.5 py-1.5 text-xs font-medium text-[#18191C] outline-none ring-1 ring-transparent focus:bg-white focus:ring-[#F97316]"
          />
        </div>
        {!parsed.ok && (
          <div className="mt-1.5 text-[11px] font-medium text-[#E11D48]">{parsed.error}</div>
        )}
      </div>

      {/* Sticky Richtungsfeld Canvas + Messzeile */}
      <div className="ceramic-card sticky top-0 z-[5] space-y-2.5 p-2.5">
        <div
          ref={containerRef}
          className="relative h-[228px] w-full overflow-hidden rounded-[16px] border border-slate-200/70 bg-white"
        >
          <canvas
            ref={canvasRef}
            onPointerDown={(e) => {
              draggingRef.current = true;
              e.currentTarget.setPointerCapture(e.pointerId);
              updatePointFromEvent(e.clientX, e.clientY);
            }}
            onPointerMove={(e) => {
              if (!draggingRef.current) return;
              updatePointFromEvent(e.clientX, e.clientY);
            }}
            onPointerUp={() => {
              draggingRef.current = false;
            }}
            onPointerCancel={() => {
              draggingRef.current = false;
            }}
            className="block h-full w-full touch-none cursor-crosshair"
          />
          <div className="pointer-events-none absolute top-2.5 left-2.5 flex items-center gap-2 rounded-full bg-white/88 px-2.5 py-1 text-[10px] font-medium text-slate-600 shadow-sm backdrop-blur-sm">
            <span className="flex items-center gap-1">
              <span className="h-2 w-2 rounded-full bg-[#4338CA]" />
              Feld
            </span>
            <span className="flex items-center gap-1">
              <span className="h-2 w-2 rounded-full bg-[#0D9488]" />
              RK4-Lösung
            </span>
            <span className="text-slate-400">Tippen/Ziehen</span>
          </div>
          <button
            type="button"
            onClick={() => {
              const cur = ODE_PRESETS.find((p) => p.id === activePreset) ?? ODE_PRESETS[0];
              setX0(cur.x0);
              setY0(cur.y0);
            }}
            aria-label="Startpunkt zurücksetzen"
            title="Startpunkt zurücksetzen"
            className="absolute right-2.5 bottom-2.5 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-slate-600 shadow-sm ring-1 ring-slate-200/70 backdrop-blur-sm transition hover:bg-slate-100 active:scale-95"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="flex items-center justify-between gap-2 rounded-2xl bg-[#F5F6F8] px-3.5 py-2.5">
          <div>
            <div className="text-[10px] font-semibold uppercase tracking-wide text-slate-500">
              Anfangswert (x₀ ; y₀)
            </div>
            <div className="font-mono-tech mt-0.5 text-sm font-bold text-[#18191C]">
              ({x0.toFixed(2).replace('.', ',')} ; {y0.toFixed(2).replace('.', ',')})
            </div>
          </div>
          <div className="text-right">
            <div className="text-[10px] font-semibold uppercase tracking-wide text-slate-500">
              Steigung y′(x₀, y₀)
            </div>
            <div className="font-mono-tech mt-0.5 text-base font-bold text-[#F97316]">
              {slopeAtP0 !== null ? slopeAtP0.toFixed(3).replace('.', ',') : '—'}
            </div>
          </div>
        </div>
      </div>

      {/* DGL-Gleichung als KaTeX */}
      {parsed.ok && (
        <div className="ceramic-card px-4 py-3">
          <FitKaTeX latex={`y' = \\dfrac{dy}{dx} = ${astToLatex(parsed.ast)}`} />
        </div>
      )}
    </div>
  );
}
