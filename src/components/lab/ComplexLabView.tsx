import { useEffect, useMemo, useRef, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { FitKaTeX } from '@/components/math/FitKaTeX';
import { CapsuleBar } from '@/components/ui/CapsuleBar';
import { LabSlider } from './LabSlider';

export type ComplexSubMode = 'mul' | 'moivre' | 'roots';

interface CNum {
  re: number;
  im: number;
}

function fmtDE(v: number, digits = 2): string {
  const clean = Math.abs(v) < 1e-6 ? 0 : v;
  return clean.toFixed(digits).replace('.', '{,}');
}

function fmtRect(z: CNum): string {
  const re = Math.abs(z.re) < 1e-4 ? 0 : z.re;
  const im = Math.abs(z.im) < 1e-4 ? 0 : z.im;
  const sign = im >= 0 ? '+' : '-';
  return `${fmtDE(re, 2)} ${sign} ${fmtDE(Math.abs(im), 2)}\\,i`;
}

function clamp(v: number, lo: number, hi: number): number {
  return Math.max(lo, Math.min(hi, v));
}

function drawArrow(
  ctx: CanvasRenderingContext2D,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  color: string,
  lineWidth = 2.4
) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy);
  if (len < 2) return;
  const ux = dx / len;
  const uy = dy / len;
  const head = Math.min(9, len * 0.35);
  ctx.save();
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = lineWidth;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2 - ux * head * 0.7, y2 - uy * head * 0.7);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x2, y2);
  ctx.lineTo(x2 - ux * head - uy * head * 0.45, y2 - uy * head + ux * head * 0.45);
  ctx.lineTo(x2 - ux * head + uy * head * 0.45, y2 - uy * head - ux * head * 0.45);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

interface ComplexLabViewProps {
  initialSubMode?: ComplexSubMode;
}

export function ComplexLabView({ initialSubMode }: ComplexLabViewProps = {}) {
  const [subMode, setSubMode] = useState<ComplexSubMode>(initialSubMode ?? 'mul');

  useEffect(() => {
    if (initialSubMode) setSubMode(initialSubMode);
  }, [initialSubMode]);
  const [z1, setZ1] = useState<CNum>({ re: 1.2, im: 0.8 });
  const [z2, setZ2] = useState<CNum>({ re: 0.6, im: 1.0 });
  const [moivreN, setMoivreN] = useState(5);
  const [rootsN, setRootsN] = useState(5);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [canvasTick, setCanvasTick] = useState(0);
  const activeHandleRef = useRef<'z1' | 'z2' | null>(null);
  const [activeHandle, setActiveHandle] = useState<'z1' | 'z2' | null>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setCanvasTick((t) => t + 1));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const prod = useMemo<CNum>(
    () => ({
      re: z1.re * z2.re - z1.im * z2.im,
      im: z1.re * z2.im + z1.im * z2.re,
    }),
    [z1, z2]
  );

  const polar1 = useMemo(
    () => ({ r: Math.hypot(z1.re, z1.im), phi: Math.atan2(z1.im, z1.re) }),
    [z1]
  );
  const polar2 = useMemo(
    () => ({ r: Math.hypot(z2.re, z2.im), phi: Math.atan2(z2.im, z2.re) }),
    [z2]
  );

  const moivrePowers = useMemo(() => {
    const pts: CNum[] = [{ re: 1, im: 0 }];
    let cur: CNum = { re: 1, im: 0 };
    for (let k = 1; k <= moivreN; k++) {
      cur = {
        re: cur.re * z1.re - cur.im * z1.im,
        im: cur.re * z1.im + cur.im * z1.re,
      };
      pts.push(cur);
    }
    return pts;
  }, [z1, moivreN]);

  const unityRoots = useMemo(() => {
    const pts: CNum[] = [];
    for (let k = 0; k < rootsN; k++) {
      const ang = (2 * Math.PI * k) / rootsN;
      pts.push({ re: Math.cos(ang), im: Math.sin(ang) });
    }
    return pts;
  }, [rootsN]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = container.getBoundingClientRect();
    const w = Math.max(240, Math.floor(rect.width));
    const h = 250;
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);

    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, w, h);

    const range = subMode === 'roots' ? 1.55 : 2.8;
    const scale = Math.min(w, h) / (range * 2);
    const cx = w * 0.5;
    const cy = h * 0.5;
    const toS = (re: number, im: number) => ({ x: cx + re * scale, y: cy - im * scale });

    // Light grid
    ctx.strokeStyle = '#eef0f4';
    ctx.lineWidth = 1;
    for (let i = -4; i <= 4; i++) {
      ctx.beginPath();
      ctx.moveTo(cx + i * scale, 0);
      ctx.lineTo(cx + i * scale, h);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, cy - i * scale);
      ctx.lineTo(w, cy - i * scale);
      ctx.stroke();
    }

    // Unit circle
    ctx.beginPath();
    ctx.arc(cx, cy, scale, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(100, 116, 139, 0.35)';
    ctx.setLineDash([4, 3]);
    ctx.lineWidth = 1.3;
    ctx.stroke();
    ctx.setLineDash([]);

    // Re & Im axes
    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.moveTo(0, cy);
    ctx.lineTo(w, cy);
    ctx.moveTo(cx, 0);
    ctx.lineTo(cx, h);
    ctx.stroke();

    ctx.fillStyle = '#64748b';
    ctx.font = '600 10px Inter, system-ui, sans-serif';
    ctx.fillText('Re', w - 20, cy - 6);
    ctx.fillText('Im', cx + 6, 14);

    const drawHandle = (z: CNum, color: string, label: string, active: boolean) => {
      const p = toS(z.re, z.im);
      ctx.beginPath();
      ctx.arc(p.x, p.y, active ? 16 : 11, 0, Math.PI * 2);
      ctx.fillStyle = `${color}22`;
      ctx.fill();
      ctx.beginPath();
      ctx.arc(p.x, p.y, active ? 7 : 5.5, 0, Math.PI * 2);
      ctx.fillStyle = color;
      ctx.fill();
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.fillStyle = '#18191C';
      ctx.font = '700 11px "JetBrains Mono", monospace';
      ctx.fillText(label, p.x + 9, p.y - 7);
    };

    if (subMode === 'mul') {
      const p1 = toS(z1.re, z1.im);
      const p2 = toS(z2.re, z2.im);
      const pp = toS(prod.re, prod.im);

      // Angle arcs for phi1, phi2
      ctx.save();
      ctx.strokeStyle = 'rgba(67, 56, 202, 0.5)';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(cx, cy, scale * 0.34, 0, -polar1.phi, polar1.phi > 0);
      ctx.stroke();

      ctx.strokeStyle = 'rgba(13, 148, 136, 0.5)';
      ctx.beginPath();
      ctx.arc(cx, cy, scale * 0.48, 0, -polar2.phi, polar2.phi > 0);
      ctx.stroke();
      ctx.restore();

      drawArrow(ctx, cx, cy, pp.x, pp.y, '#F97316', 2.8);
      drawArrow(ctx, cx, cy, p1.x, p1.y, '#4338CA', 2.4);
      drawArrow(ctx, cx, cy, p2.x, p2.y, '#0D9488', 2.4);

      drawHandle(z1, '#4338CA', 'z₁', activeHandle === 'z1');
      drawHandle(z2, '#0D9488', 'z₂', activeHandle === 'z2');

      ctx.fillStyle = '#EA580C';
      ctx.font = '700 11px "JetBrains Mono", monospace';
      ctx.fillText('z₁·z₂', pp.x + 8, pp.y - 8);
    } else if (subMode === 'moivre') {
      // Spiral polyline 1 -> z -> z^2 -> ... -> z^n
      ctx.save();
      ctx.strokeStyle = 'rgba(249, 115, 22, 0.75)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      moivrePowers.forEach((pt, idx) => {
        const p = toS(pt.re, pt.im);
        if (idx === 0) ctx.moveTo(p.x, p.y);
        else ctx.lineTo(p.x, p.y);
      });
      ctx.stroke();

      moivrePowers.forEach((pt, idx) => {
        const p = toS(pt.re, pt.im);
        if (idx === 1) return; // drawn as handle
        ctx.fillStyle = idx === moivrePowers.length - 1 ? '#F97316' : '#FDBA74';
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(p.x, p.y, idx === moivrePowers.length - 1 ? 5.5 : 3.8, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        if (idx === moivrePowers.length - 1) {
          ctx.fillStyle = '#EA580C';
          ctx.font = '700 10.5px "JetBrains Mono", monospace';
          ctx.fillText(`z^${idx}`, p.x + 8, p.y - 6);
        }
      });
      ctx.restore();

      const p1 = toS(z1.re, z1.im);
      drawArrow(ctx, cx, cy, p1.x, p1.y, '#4338CA', 2.4);
      drawHandle(z1, '#4338CA', 'z', activeHandle === 'z1');
    } else {
      // Regular n-gon of nth roots of unity
      ctx.save();
      ctx.fillStyle = 'rgba(67, 56, 202, 0.08)';
      ctx.strokeStyle = '#4338CA';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      unityRoots.forEach((pt, idx) => {
        const p = toS(pt.re, pt.im);
        if (idx === 0) ctx.moveTo(p.x, p.y);
        else ctx.lineTo(p.x, p.y);
      });
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      unityRoots.forEach((pt, idx) => {
        const p = toS(pt.re, pt.im);
        drawArrow(ctx, cx, cy, p.x, p.y, idx === 1 ? '#F97316' : 'rgba(13, 148, 136, 0.65)', idx === 1 ? 2.4 : 1.5);
        ctx.fillStyle = idx === 1 ? '#F97316' : '#0D9488';
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(p.x, p.y, idx === 1 ? 6 : 4.8, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = idx === 1 ? '#EA580C' : '#18191C';
        ctx.font = '700 10px "JetBrains Mono", monospace';
        const lx = cx + pt.re * scale * 1.18;
        const ly = cy - pt.im * scale * 1.18;
        ctx.fillText(`ζ${idx}`, lx - 6, ly + 3);
      });
      ctx.restore();
    }

    ctx.restore();
  }, [subMode, z1, z2, prod, polar1, polar2, moivrePowers, unityRoots, activeHandle, canvasTick]);

  const applyPointer = (clientX: number, clientY: number) => {
    const container = containerRef.current;
    if (!container || !activeHandleRef.current) return;
    const rect = container.getBoundingClientRect();
    const scale = Math.min(rect.width, 250) / (2.8 * 2);
    const cx = rect.width * 0.5;
    const cy = 125;
    const re = Number(clamp((clientX - rect.left - cx) / scale, -2.5, 2.5).toFixed(2));
    const im = Number(clamp((cy - (clientY - rect.top)) / scale, -2.5, 2.5).toFixed(2));
    if (activeHandleRef.current === 'z1') setZ1({ re, im });
    else setZ2({ re, im });
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (subMode === 'roots') return;
    const container = containerRef.current;
    if (!container) return;
    const rect = container.getBoundingClientRect();
    const scale = Math.min(rect.width, 250) / (2.8 * 2);
    const cx = rect.width * 0.5;
    const cy = 125;
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;
    const d1 = Math.hypot(px - (cx + z1.re * scale), py - (cy - z1.im * scale));
    const d2 =
      subMode === 'mul'
        ? Math.hypot(px - (cx + z2.re * scale), py - (cy - z2.im * scale))
        : Infinity;
    const picked: 'z1' | 'z2' = d1 <= d2 ? 'z1' : 'z2';
    activeHandleRef.current = picked;
    setActiveHandle(picked);
    e.currentTarget.setPointerCapture(e.pointerId);
    applyPointer(e.clientX, e.clientY);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!activeHandleRef.current) return;
    applyPointer(e.clientX, e.clientY);
  };

  const handlePointerUp = () => {
    activeHandleRef.current = null;
    setActiveHandle(null);
  };

  const deg1 = Math.round((polar1.phi * 180) / Math.PI);
  const deg2 = Math.round((polar2.phi * 180) / Math.PI);
  const lastPow = moivrePowers[moivrePowers.length - 1];

  return (
    <div className="space-y-3 pb-28">
      <CapsuleBar
        layout="equal"
        options={[
          { id: 'mul', label: 'z₁ · z₂' },
          { id: 'moivre', label: 'zⁿ Moivre' },
          { id: 'roots', label: 'ⁿ√1 Wurzeln' },
        ]}
        value={subMode}
        onChange={(m) => setSubMode(m as ComplexSubMode)}
      />

      <div className="ceramic-card sticky top-0 z-[5] overflow-hidden p-2.5">
        <div ref={containerRef} className="relative h-[222px] w-full overflow-hidden rounded-[16px] border border-slate-200/70 bg-white">
          <canvas
            ref={canvasRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            className={`block h-full w-full touch-none ${
              subMode === 'roots' ? 'cursor-default' : 'cursor-grab active:cursor-grabbing'
            }`}
          />
          <div className="pointer-events-none absolute top-2.5 left-2.5 flex items-center gap-2 rounded-full bg-white/88 px-2.5 py-1 text-[10px] font-medium text-slate-600 shadow-sm backdrop-blur-sm">
            {subMode === 'mul' ? (
              <>
                <span className="flex items-center gap-1">
                  <span className="h-2 w-2 rounded-full bg-[#4338CA]" />
                  z₁
                </span>
                <span className="flex items-center gap-1">
                  <span className="h-2 w-2 rounded-full bg-[#0D9488]" />
                  z₂
                </span>
                <span className="flex items-center gap-1">
                  <span className="h-2 w-2 rounded-full bg-[#F97316]" />
                  z₁·z₂
                </span>
              </>
            ) : subMode === 'moivre' ? (
              <span className="flex items-center gap-1">
                <span className="h-2 w-2 rounded-full bg-[#F97316]" />
                Spirale z → zⁿ
              </span>
            ) : (
              <span className="flex items-center gap-1">
                <span className="h-2 w-2 rounded-full bg-[#4338CA]" />
                {rootsN}-Eck auf |z| = 1
              </span>
            )}
          </div>
          <button
            type="button"
            onClick={() => {
              setZ1({ re: 1.2, im: 0.8 });
              setZ2({ re: 0.6, im: 1.0 });
              setMoivreN(5);
              setRootsN(5);
            }}
            aria-label="Zurücksetzen"
            title="Zurücksetzen"
            className="absolute right-2.5 bottom-2.5 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-slate-600 shadow-sm ring-1 ring-slate-200/70 backdrop-blur-sm transition hover:bg-slate-100 active:scale-95"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>

        {subMode === 'moivre' && (
          <div className="mt-2 flex items-center justify-between px-1 text-[11px]">
            <span className="font-medium text-slate-500">
              |z| = {polar1.r.toFixed(2).replace('.', ',')} · φ = {deg1}°
            </span>
            <button
              type="button"
              onClick={() => {
                const r = Math.max(0.01, polar1.r);
                setZ1({
                  re: Number((z1.re / r).toFixed(2)),
                  im: Number((z1.im / r).toFixed(2)),
                });
              }}
              className="rounded-full bg-[#18191C] px-2.5 py-0.5 text-[10.5px] font-semibold text-white transition active:scale-95"
            >
              |z| = 1 setzen
            </button>
          </div>
        )}
      </div>

      {/* Live Formulas & Sliders */}
      {subMode === 'mul' && (
        <div className="ceramic-card space-y-2.5 p-4 text-xs">
          <div className="grid grid-cols-2 gap-2">
            <div className="rounded-xl bg-indigo-50/60 p-2.5">
              <div className="text-[10px] font-semibold text-[#4338CA]">z₁ (r₁ · e^(iφ₁))</div>
              <div className="mt-1">
                <FitKaTeX latex={`z_1 = ${fmtRect(z1)}`} />
              </div>
              <div className="font-mono-tech mt-1 text-[10.5px] text-slate-500">
                |z₁| = {polar1.r.toFixed(2).replace('.', ',')} · φ₁ = {deg1}°
              </div>
            </div>
            <div className="rounded-xl bg-teal-50/60 p-2.5">
              <div className="text-[10px] font-semibold text-[#0D9488]">z₂ (r₂ · e^(iφ₂))</div>
              <div className="mt-1">
                <FitKaTeX latex={`z_2 = ${fmtRect(z2)}`} />
              </div>
              <div className="font-mono-tech mt-1 text-[10.5px] text-slate-500">
                |z₂| = {polar2.r.toFixed(2).replace('.', ',')} · φ₂ = {deg2}°
              </div>
            </div>
          </div>

          <div className="rounded-xl bg-orange-50/70 p-2.5 ring-1 ring-orange-200/70">
            <div className="text-[10px] font-semibold uppercase tracking-wide text-[#EA580C]">
              Drehstreckung z₁ · z₂
            </div>
            <div className="mt-1">
              <FitKaTeX latex={`z_1 \\cdot z_2 = ${fmtRect(prod)}`} />
            </div>
            <div className="font-mono-tech mt-1 text-[10.5px] text-slate-600">
              |z₁·z₂| = {(polar1.r * polar2.r).toFixed(2).replace('.', ',')} (= r₁·r₂) · φ ={' '}
              {deg1 + deg2}° (= φ₁ + φ₂)
            </div>
          </div>
        </div>
      )}

      {subMode === 'moivre' && (
        <div className="ceramic-card space-y-3 p-4 text-xs">
          <LabSlider
            label="Exponent n"
            valueLabel={`n = ${moivreN}`}
            min={1}
            max={12}
            step={1}
            value={moivreN}
            onChange={setMoivreN}
            role="accent"
          />
          <div className="space-y-1.5 rounded-xl bg-[#F5F6F8] p-3">
            <FitKaTeX
              latex={`z^{${moivreN}} = r^{${moivreN}} e^{i\\,${moivreN}\\varphi} = ${fmtRect(lastPow)}`}
            />
            <div className="text-[10.5px] text-slate-500">
              |z| = {polar1.r.toFixed(2).replace('.', ',')} →{' '}
              {polar1.r < 0.98
                ? 'Spiralt nach innen (|z| < 1)'
                : polar1.r > 1.02
                ? 'Spiralt nach außen (|z| > 1)'
                : 'Reine Drehung auf dem Einheitskreis (|z| = 1)'}
            </div>
          </div>
        </div>
      )}

      {subMode === 'roots' && (
        <div className="ceramic-card space-y-3 p-4 text-xs">
          <LabSlider
            label="Wurzelgrad n (Lösungen von zⁿ = 1)"
            valueLabel={`n = ${rootsN}`}
            min={2}
            max={12}
            step={1}
            value={rootsN}
            onChange={setRootsN}
            role="primary"
          />
          <div className="space-y-1.5 rounded-xl bg-[#F5F6F8] p-3">
            <FitKaTeX
              latex={`\\zeta_k = e^{\\frac{2\\pi i\\,k}{${rootsN}}}, \\quad k = 0, 1, \\dots, ${rootsN - 1}`}
            />
            <FitKaTeX latex={`\\sum_{k=0}^{${rootsN - 1}} \\zeta_k = 0 \\quad (\\text{Schwerpunkt im Ursprung})`} />
          </div>
        </div>
      )}
    </div>
  );
}
