import { useEffect, useMemo, useRef, useState } from 'react';
import { CapsuleBar } from '@/components/ui/CapsuleBar';
import { RotateCcw } from 'lucide-react';
import { FitKaTeX } from '@/components/math/FitKaTeX';
import { LAB_COLORS } from './labTheme';
import { LabSlider } from './LabSlider';
import { LabTogglePill } from './LabTogglePill';
import { LabAccordionCard } from './LabAccordionCard';

interface MatrixPreset {
  id: string;
  label: string;
  a: number;
  b: number;
  c: number;
  d: number;
}

const MATRIX_PRESETS: MatrixPreset[] = [
  { id: 'sym', label: 'Symmetrisch', a: 2, b: 1, c: 1, d: 2 },
  { id: 'rot45', label: 'Drehung 45°', a: 0.71, b: -0.71, c: 0.71, d: 0.71 },
  { id: 'shear', label: 'Scherung', a: 1, b: 1.25, c: 0, d: 1 },
  { id: 'reflect', label: 'Spiegelung', a: 1, b: 0, c: 0, d: -1 },
  { id: 'singular', label: 'Singulär (det=0)', a: 2, b: 1, c: 1, d: 0.5 },
  { id: 'scale', label: 'Skalierung', a: 2, b: 0, c: 0, d: 0.5 },
];

type Mat2 = { a: number; b: number; c: number; d: number };

function mulMat2(m1: Mat2, m2: Mat2): Mat2 {
  return {
    a: m1.a * m2.a + m1.b * m2.c,
    b: m1.a * m2.b + m1.b * m2.d,
    c: m1.c * m2.a + m1.d * m2.c,
    d: m1.c * m2.b + m1.d * m2.d,
  };
}

const COMP_B_PRESETS: Array<{ id: string; label: string; mat: Mat2 }> = [
  { id: 'shear', label: 'Scherung', mat: { a: 1, b: 1, c: 0, d: 1 } },
  { id: 'rot45', label: 'Drehung 45°', mat: { a: 0.71, b: -0.71, c: 0.71, d: 0.71 } },
  { id: 'reflect', label: 'Spiegelung x', mat: { a: 1, b: 0, c: 0, d: -1 } },
];

function fmtDE(n: number, digits = 2): string {
  const clean = Math.abs(n) < 1e-6 ? 0 : n;
  const fixed = Number.isInteger(Number(clean.toFixed(digits)))
    ? String(Math.round(clean))
    : clean.toFixed(digits).replace(/0+$/, '').replace(/\.$/, '');
  return fixed.replace('.', '{,}');
}

function clamp(v: number, lo: number, hi: number): number {
  return Math.max(lo, Math.min(hi, v));
}

function snapQuarter(v: number): number {
  const nearest = Math.round(v * 4) / 4;
  return Math.abs(v - nearest) < 0.08 ? nearest : Number(v.toFixed(2));
}

function drawArrow(
  ctx: CanvasRenderingContext2D,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  color: string,
  lineWidth = 2.6
) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy);
  if (len < 1) return;
  const ux = dx / len;
  const uy = dy / len;
  const head = Math.min(10, len * 0.35);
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

export function MatrixLabView() {
  const [a, setA] = useState(2);
  const [b, setB] = useState(1);
  const [c, setC] = useState(1);
  const [d, setD] = useState(2);
  const [activePreset, setActivePreset] = useState<string | null>('sym');
  const [showEllipse, setShowEllipse] = useState(true);
  const [showEigen, setShowEigen] = useState(true);
  const [showInverseView, setShowInverseView] = useState(false);
  const [showOrbit, setShowOrbit] = useState(false);
  const [orbitSteps, setOrbitSteps] = useState(4);
  const [startVec, setStartVec] = useState<{ x: number; y: number }>({ x: 1, y: 0.5 });
  const [compBId, setCompBId] = useState<string>('shear');
  const [compOrder, setCompOrder] = useState<'BA' | 'AB'>('BA');
  const [showCompOnCanvas, setShowCompOnCanvas] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [canvasTick, setCanvasTick] = useState(0);
  const activeHandleRef = useRef<'e1' | 'e2' | 'v0' | null>(null);
  const [activeHandle, setActiveHandle] = useState<'e1' | 'e2' | 'v0' | null>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setCanvasTick((t) => t + 1));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const analysis = useMemo(() => {
    const det = a * d - b * c;
    const tr = a + d;
    const isSingular = Math.abs(det) < 0.04;
    const isZero = Math.abs(a) < 1e-4 && Math.abs(b) < 1e-4 && Math.abs(c) < 1e-4 && Math.abs(d) < 1e-4;
    const rank = isZero ? 0 : isSingular ? 1 : 2;

    // Eigenvalues: lambda^2 - tr*lambda + det = 0
    const disc = tr * tr - 4 * det;
    const realEigen = disc >= -1e-6;
    const eig1 = realEigen ? (tr + Math.sqrt(Math.max(0, disc))) / 2 : tr / 2;
    const eig2 = realEigen ? (tr - Math.sqrt(Math.max(0, disc))) / 2 : tr / 2;
    const eigImag = realEigen ? 0 : Math.sqrt(-disc) / 2;

    const getEigenDir = (lam: number): { x: number; y: number } | null => {
      // Solve (a - lam)x + b y = 0 and c x + (d - lam)y = 0
      const r1x = a - lam;
      const r1y = b;
      const r2x = c;
      const r2y = d - lam;
      let vx = -r1y;
      let vy = r1x;
      if (Math.hypot(vx, vy) < 1e-4) {
        vx = -r2y;
        vy = r2x;
      }
      const len = Math.hypot(vx, vy);
      if (len < 1e-4) return null;
      return { x: vx / len, y: vy / len };
    };

    const eigenVec1 = realEigen ? getEigenDir(eig1) : null;
    const eigenVec2 = realEigen && Math.abs(eig1 - eig2) > 1e-3 ? getEigenDir(eig2) : null;

    // Singular values from eigenvalues of A^T A
    const ata11 = a * a + c * c;
    const ata12 = a * b + c * d;
    const ata22 = b * b + d * d;
    const ataTr = ata11 + ata22;
    const ataDet = Math.max(0, ata11 * ata22 - ata12 * ata12);
    const ataDisc = Math.sqrt(Math.max(0, ataTr * ataTr - 4 * ataDet));
    const sigma1 = Math.sqrt(Math.max(0, (ataTr + ataDisc) / 2));
    const sigma2 = Math.sqrt(Math.max(0, (ataTr - ataDisc) / 2));

    // Kernel & Image directions when singular & rank === 1
    let kernelDir: { x: number; y: number } | null = null;
    let imageDir: { x: number; y: number } | null = null;
    if (rank === 1) {
      let kx = -b;
      let ky = a;
      if (Math.hypot(kx, ky) < 1e-4) {
        kx = -d;
        ky = c;
      }
      const len = Math.hypot(kx, ky);
      if (len > 1e-4) kernelDir = { x: kx / len, y: ky / len };

      // Image (column space) spanned by non-zero column
      let ix = a;
      let iy = c;
      if (Math.hypot(ix, iy) < 1e-4) {
        ix = b;
        iy = d;
      }
      const ilen = Math.hypot(ix, iy);
      if (ilen > 1e-4) imageDir = { x: ix / ilen, y: iy / ilen };
    }

    return {
      det,
      tr,
      rank,
      isSingular,
      realEigen,
      eig1,
      eig2,
      eigImag,
      eigenVec1,
      eigenVec2,
      sigma1,
      sigma2,
      kernelDir,
      imageDir,
    };
  }, [a, b, c, d]);

  const compB = useMemo(
    () => COMP_B_PRESETS.find((p) => p.id === compBId) ?? COMP_B_PRESETS[0],
    [compBId]
  );

  const compBA = useMemo(() => mulMat2(compB.mat, { a, b, c, d }), [compB, a, b, c, d]);
  const compAB = useMemo(() => mulMat2({ a, b, c, d }, compB.mat), [compB, a, b, c, d]);

  // Active matrix rendered on the 2D canvas (A, A^-1, or B·A / A·B)
  const displayMat = useMemo<Mat2>(() => {
    if (showCompOnCanvas) {
      return compOrder === 'BA' ? compBA : compAB;
    }
    if (showInverseView && !analysis.isSingular) {
      return {
        a: d / analysis.det,
        b: -b / analysis.det,
        c: -c / analysis.det,
        d: a / analysis.det,
      };
    }
    return { a, b, c, d };
  }, [showCompOnCanvas, compOrder, compBA, compAB, showInverseView, analysis.isSingular, analysis.det, a, b, c, d]);

  // Dynamics trajectory v, A v, A^2 v, ..., A^k v
  const orbitPoints = useMemo(() => {
    if (!showOrbit) return [];
    const pts: Array<{ x: number; y: number }> = [{ x: startVec.x, y: startVec.y }];
    let vx = startVec.x;
    let vy = startVec.y;
    for (let k = 1; k <= orbitSteps; k++) {
      const nx = displayMat.a * vx + displayMat.b * vy;
      const ny = displayMat.c * vx + displayMat.d * vy;
      if (!Number.isFinite(nx) || !Number.isFinite(ny) || Math.hypot(nx, ny) > 200) break;
      pts.push({ x: nx, y: ny });
      vx = nx;
      vy = ny;
    }
    return pts;
  }, [showOrbit, startVec, orbitSteps, displayMat]);

  // Render live 2D canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = container.getBoundingClientRect();
    const w = Math.max(240, Math.floor(rect.width));
    const h = Math.max(220, Math.floor(rect.height));

    if (canvas.width !== Math.floor(w * dpr) || canvas.height !== Math.floor(h * dpr)) {
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
    }

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, w, h);

    const scale = Math.min(w, h) / 7.2;
    const cx = w * 0.5;
    const cy = h * 0.52;
    const toS = (x: number, y: number) => ({ x: cx + x * scale, y: cy - y * scale });
    const ma = displayMat.a;
    const mb = displayMat.b;
    const mc = displayMat.c;
    const md = displayMat.d;
    const mapPt = (x: number, y: number) => toS(ma * x + mb * y, mc * x + md * y);

    // Base grid
    ctx.strokeStyle = '#eef0f4';
    ctx.lineWidth = 1;
    for (let i = -5; i <= 5; i++) {
      ctx.beginPath();
      ctx.moveTo(cx + i * scale, 0);
      ctx.lineTo(cx + i * scale, h);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, cy - i * scale);
      ctx.lineTo(w, cy - i * scale);
      ctx.stroke();
    }

    // Transformed grid
    ctx.strokeStyle = LAB_COLORS.primarySoft;
    ctx.lineWidth = 1.1;
    for (let i = -4; i <= 4; i++) {
      const p1 = mapPt(i, -4);
      const p2 = mapPt(i, 4);
      ctx.beginPath();
      ctx.moveTo(p1.x, p1.y);
      ctx.lineTo(p2.x, p2.y);
      ctx.stroke();

      const q1 = mapPt(-4, i);
      const q2 = mapPt(4, i);
      ctx.beginPath();
      ctx.moveTo(q1.x, q1.y);
      ctx.lineTo(q2.x, q2.y);
      ctx.stroke();
    }

    // Axes
    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.moveTo(0, cy);
    ctx.lineTo(w, cy);
    ctx.moveTo(cx, 0);
    ctx.lineTo(cx, h);
    ctx.stroke();

    // Unit circle & image ellipse A(S^1)
    if (showEllipse) {
      ctx.beginPath();
      ctx.arc(cx, cy, scale, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(100, 116, 139, 0.28)';
      ctx.lineWidth = 1.3;
      ctx.stroke();

      ctx.beginPath();
      for (let i = 0; i <= 90; i++) {
        const th = (i / 90) * Math.PI * 2;
        const p = mapPt(Math.cos(th), Math.sin(th));
        if (i === 0) ctx.moveTo(p.x, p.y);
        else ctx.lineTo(p.x, p.y);
      }
      ctx.closePath();
      ctx.fillStyle = 'rgba(67, 56, 202, 0.10)';
      ctx.fill();
      ctx.strokeStyle = '#4338ca';
      ctx.lineWidth = 1.8;
      ctx.stroke();
    }

    // Real eigendirections
    if (showEigen && analysis.realEigen) {
      ctx.save();
      ctx.setLineDash([5, 4]);
      ctx.lineWidth = 1.5;
      for (const [vec, col] of [
        [analysis.eigenVec1, LAB_COLORS.secondary],
        [analysis.eigenVec2, LAB_COLORS.accent],
      ] as const) {
        if (!vec) continue;
        const p1 = toS(-vec.x * 4.5, -vec.y * 4.5);
        const p2 = toS(vec.x * 4.5, vec.y * 4.5);
        ctx.strokeStyle = col;
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.stroke();
      }
      ctx.restore();
    }

    // Kernel & Image lines if singular (only for base A)
    if (!showCompOnCanvas && analysis.kernelDir) {
      ctx.save();
      ctx.setLineDash([6, 4]);
      ctx.strokeStyle = LAB_COLORS.danger;
      ctx.lineWidth = 2.4;
      const k1 = toS(-analysis.kernelDir.x * 4.5, -analysis.kernelDir.y * 4.5);
      const k2 = toS(analysis.kernelDir.x * 4.5, analysis.kernelDir.y * 4.5);
      ctx.beginPath();
      ctx.moveTo(k1.x, k1.y);
      ctx.lineTo(k2.x, k2.y);
      ctx.stroke();
      ctx.restore();
    }
    if (!showCompOnCanvas && analysis.imageDir) {
      ctx.save();
      ctx.strokeStyle = LAB_COLORS.primary;
      ctx.lineWidth = 2.8;
      const i1 = toS(-analysis.imageDir.x * 4.5, -analysis.imageDir.y * 4.5);
      const i2 = toS(analysis.imageDir.x * 4.5, analysis.imageDir.y * 4.5);
      ctx.beginPath();
      ctx.moveTo(i1.x, i1.y);
      ctx.lineTo(i2.x, i2.y);
      ctx.stroke();
      ctx.restore();
    }

    // Transformed unit square parallelogram
    const O = toS(0, 0);
    const E1 = toS(ma, mc);
    const E2 = toS(mb, md);
    const SUM = toS(ma + mb, mc + md);

    ctx.beginPath();
    ctx.moveTo(O.x, O.y);
    ctx.lineTo(E1.x, E1.y);
    ctx.lineTo(SUM.x, SUM.y);
    ctx.lineTo(E2.x, E2.y);
    ctx.closePath();
    ctx.fillStyle = analysis.isSingular
      ? LAB_COLORS.accentSoft
      : analysis.det < 0
        ? LAB_COLORS.dangerSoft
        : LAB_COLORS.secondarySoft;
    ctx.fill();
    ctx.strokeStyle = analysis.isSingular
      ? LAB_COLORS.accent
      : analysis.det < 0
        ? LAB_COLORS.danger
        : LAB_COLORS.secondary;
    ctx.lineWidth = 1.6;
    ctx.stroke();

    // Basis arrows
    drawArrow(ctx, O.x, O.y, E1.x, E1.y, LAB_COLORS.primary, 2.8);
    drawArrow(ctx, O.x, O.y, E2.x, E2.y, LAB_COLORS.secondary, 2.8);

    // Draggable handles
    const drawDot = (pt: { x: number; y: number }, col: string, lbl: string, isAct: boolean) => {
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, isAct ? 18 : 12, 0, Math.PI * 2);
      ctx.fillStyle = isAct ? `${col}30` : `${col}1a`;
      ctx.fill();
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, isAct ? 7.5 : 6, 0, Math.PI * 2);
      ctx.fillStyle = col;
      ctx.fill();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.fillStyle = '#18191c';
      ctx.font = '700 11px "JetBrains Mono", monospace';
      ctx.fillText(lbl, pt.x + 10, pt.y - 8);
    };

    drawDot(E1, LAB_COLORS.primary, showInverseView && !showCompOnCanvas ? 'A⁻¹e₁' : 'e₁′', activeHandle === 'e1');
    drawDot(E2, LAB_COLORS.secondary, showInverseView && !showCompOnCanvas ? 'A⁻¹e₂' : 'e₂′', activeHandle === 'e2');

    // Dynamics trajectory v -> Av -> A^2v -> ... -> A^k v
    if (showOrbit && orbitPoints.length > 0) {
      ctx.save();
      ctx.strokeStyle = '#F97316';
      ctx.lineWidth = 1.8;
      ctx.setLineDash([4, 3]);
      ctx.beginPath();
      orbitPoints.forEach((pt, idx) => {
        const s = toS(pt.x, pt.y);
        if (idx === 0) ctx.moveTo(s.x, s.y);
        else ctx.lineTo(s.x, s.y);
      });
      ctx.stroke();
      ctx.setLineDash([]);

      orbitPoints.forEach((pt, idx) => {
        const s = toS(pt.x, pt.y);
        if (idx === 0) {
          drawArrow(ctx, O.x, O.y, s.x, s.y, '#F97316', 2.2);
          drawDot(s, '#F97316', 'v', activeHandle === 'v0');
        } else {
          ctx.fillStyle = idx === orbitPoints.length - 1 ? '#EA580C' : '#FDBA74';
          ctx.strokeStyle = '#FFFFFF';
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.arc(s.x, s.y, idx === orbitPoints.length - 1 ? 5.5 : 4, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          if (idx === orbitPoints.length - 1) {
            ctx.fillStyle = '#EA580C';
            ctx.font = '700 10px "JetBrains Mono", monospace';
            ctx.fillText(`A^${idx}v`, s.x + 8, s.y - 6);
          }
        }
      });
      ctx.restore();
    }

    ctx.restore();
  }, [displayMat, showEllipse, showEigen, showInverseView, showCompOnCanvas, showOrbit, orbitPoints, analysis, activeHandle, canvasTick]);

  const applyPointer = (clientX: number, clientY: number) => {
    const container = containerRef.current;
    if (!container || !activeHandleRef.current) return;
    const rect = container.getBoundingClientRect();
    const scale = Math.min(rect.width, rect.height) / 7.2;
    const cx = rect.width * 0.5;
    const cy = rect.height * 0.52;
    const vx = snapQuarter(clamp((clientX - rect.left - cx) / scale, -3, 3));
    const vy = snapQuarter(clamp((cy - (clientY - rect.top)) / scale, -3, 3));
    if (activeHandleRef.current === 'v0') {
      setStartVec({ x: vx, y: vy });
      return;
    }
    setActivePreset(null);
    setShowInverseView(false);
    setShowCompOnCanvas(false);
    if (activeHandleRef.current === 'e1') {
      setA(vx);
      setC(vy);
    } else {
      setB(vx);
      setD(vy);
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const container = containerRef.current;
    if (!container) return;
    const rect = container.getBoundingClientRect();
    const scale = Math.min(rect.width, rect.height) / 7.2;
    const cx = rect.width * 0.5;
    const cy = rect.height * 0.52;
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;
    const d1 = Math.hypot(px - (cx + displayMat.a * scale), py - (cy - displayMat.c * scale));
    const d2 = Math.hypot(px - (cx + displayMat.b * scale), py - (cy - displayMat.d * scale));
    const dv = showOrbit
      ? Math.hypot(px - (cx + startVec.x * scale), py - (cy - startVec.y * scale))
      : Infinity;
    const picked: 'e1' | 'e2' | 'v0' =
      dv <= 24 && dv <= Math.min(d1, d2) ? 'v0' : d1 <= d2 ? 'e1' : 'e2';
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

  const applyPreset = (p: MatrixPreset) => {
    setA(p.a);
    setB(p.b);
    setC(p.c);
    setD(p.d);
    setActivePreset(p.id);
  };

  const trSign = analysis.tr >= 0 ? `-${fmtDE(analysis.tr)}` : `+${fmtDE(-analysis.tr)}`;
  const detSign = analysis.det >= 0 ? `+${fmtDE(analysis.det)}` : `-${fmtDE(-analysis.det)}`;

  return (
    <div className="space-y-3 pb-28">
      {/* Einheitliche Preset-Kapsel (Konzept B) */}
      <CapsuleBar
        size="sm"
        options={MATRIX_PRESETS.map((p) => ({ id: p.id, label: p.label }))}
        value={activePreset}
        onChange={(id) => {
          const hit = MATRIX_PRESETS.find((p) => p.id === id);
          if (hit) applyPreset(hit);
        }}
      />

      {/* Interaktive 2D-Matrix-Bühne (Sticky oben im Blick) */}
      <div className="ceramic-card sticky top-0 z-[5] overflow-hidden p-2.5">
        <div ref={containerRef} className="relative h-[222px] w-full overflow-hidden rounded-[16px] border border-slate-200/70 bg-white">
          <canvas
            ref={canvasRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            className="block h-full w-full touch-none cursor-grab active:cursor-grabbing"
          />
          <div className="pointer-events-none absolute top-2.5 left-2.5 flex items-center gap-2 rounded-full bg-white/88 px-2.5 py-1 text-[10px] font-medium text-slate-600 shadow-sm backdrop-blur-sm">
            <span className="flex items-center gap-1">
              <span className="h-2 w-2 rounded-full bg-[#4338CA]" />
              e₁′
            </span>
            <span className="flex items-center gap-1">
              <span className="h-2 w-2 rounded-full bg-[#0D9488]" />
              e₂′
            </span>
            <span className="text-slate-400">
              {showCompOnCanvas
                ? compOrder === 'BA'
                  ? 'B·A'
                  : 'A·B'
                : showInverseView && !analysis.isSingular
                ? 'A⁻¹'
                : 'Ziehbar'}
            </span>
          </div>
          <button
            type="button"
            onClick={() => {
              setShowInverseView(false);
              setShowCompOnCanvas(false);
              setShowOrbit(false);
              applyPreset(MATRIX_PRESETS[0]);
            }}
            aria-label="Zurücksetzen"
            title="Zurücksetzen"
            className="absolute right-2.5 bottom-2.5 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-slate-600 shadow-sm ring-1 ring-slate-200/70 backdrop-blur-sm transition hover:bg-slate-100 active:scale-95"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Kompakte Braun-Toggles direkt unter dem Canvas */}
        <div className="mt-2.5 flex flex-wrap items-center justify-between gap-1.5">
          <div className="flex flex-wrap items-center gap-1.5">
            <LabTogglePill label="Ellipse" active={showEllipse} onClick={() => setShowEllipse((v) => !v)} role="primary" />
            <LabTogglePill label="Eigen" active={showEigen} onClick={() => setShowEigen((v) => !v)} role="secondary" />
            <LabTogglePill label="Aᵏv" active={showOrbit} onClick={() => setShowOrbit((v) => !v)} role="accent" />
            {!analysis.isSingular && (
              <LabTogglePill
                label="A⁻¹"
                active={showInverseView && !showCompOnCanvas}
                onClick={() => {
                  setShowCompOnCanvas(false);
                  setShowInverseView((v) => !v);
                }}
                role="ink"
              />
            )}
          </div>
          <span className="font-mono-tech text-[11px] font-bold text-[#18191C]">
            det = {analysis.det.toFixed(2).replace('.', ',')}
          </span>
        </div>
      </div>

      {/* Dynamik-Slider A^k v (wenn aktiv) */}
      {showOrbit && (
        <div className="ceramic-card space-y-2 p-4">
          <LabSlider
            label="Bahn v → Aᵏv (v orange ziehbar)"
            valueLabel={`k = ${orbitSteps}`}
            min={1}
            max={8}
            step={1}
            value={orbitSteps}
            onChange={setOrbitSteps}
            role="accent"
          />
          {orbitPoints.length > 1 && (
            <div className="rounded-xl bg-[#F5F6F8] px-3 py-2">
              <FitKaTeX
                latex={`${
                  showCompOnCanvas
                    ? compOrder === 'BA'
                      ? '(BA)'
                      : '(AB)'
                    : showInverseView && !analysis.isSingular
                    ? '(A^{-1})'
                    : 'A'
                }^{${orbitPoints.length - 1}}\\begin{pmatrix}${fmtDE(startVec.x)}\\\\${fmtDE(startVec.y)}\\end{pmatrix} = \\begin{pmatrix}${fmtDE(orbitPoints[orbitPoints.length - 1].x)}\\\\${fmtDE(orbitPoints[orbitPoints.length - 1].y)}\\end{pmatrix}`}
              />
            </div>
          )}
        </div>
      )}

      {/* 4 kompakte Braun-Präzisions-Slider für a, b, c, d */}
      <div className="ceramic-card grid grid-cols-2 gap-x-4 gap-y-2.5 p-4">
        <LabSlider
          label="a (e₁′ x)"
          valueLabel={a.toFixed(2).replace('.', ',')}
          min={-3}
          max={3}
          step={0.05}
          value={a}
          onChange={(v) => {
            setActivePreset(null);
            setA(v);
          }}
          role="primary"
        />
        <LabSlider
          label="b (e₂′ x)"
          valueLabel={b.toFixed(2).replace('.', ',')}
          min={-3}
          max={3}
          step={0.05}
          value={b}
          onChange={(v) => {
            setActivePreset(null);
            setB(v);
          }}
          role="secondary"
        />
        <LabSlider
          label="c (e₁′ y)"
          valueLabel={c.toFixed(2).replace('.', ',')}
          min={-3}
          max={3}
          step={0.05}
          value={c}
          onChange={(v) => {
            setActivePreset(null);
            setC(v);
          }}
          role="primary"
        />
        <LabSlider
          label="d (e₂′ y)"
          valueLabel={d.toFixed(2).replace('.', ',')}
          min={-3}
          max={3}
          step={0.05}
          value={d}
          onChange={(v) => {
            setActivePreset(null);
            setD(v);
          }}
          role="secondary"
        />
      </div>

      {/* Live-Analyse-Monolith */}
      <div className="ceramic-card divide-y divide-slate-100 overflow-hidden">
        {/* Matrix + KPI-Zeile */}
        <div className="space-y-2.5 p-4">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold uppercase tracking-[0.06em] text-slate-400">
              Live-Matrix-Analyse
            </span>
            <span
              className={`rounded-full px-2.5 py-0.5 text-[10.5px] font-semibold ${
                analysis.isSingular
                  ? 'bg-rose-50 text-rose-700'
                  : analysis.det < 0
                    ? 'bg-amber-50 text-amber-700'
                    : 'bg-emerald-50 text-emerald-700'
              }`}
            >
              {analysis.isSingular
                ? 'Singulär · Kollaps'
                : analysis.det < 0
                  ? 'Gespiegelt (det < 0)'
                  : 'Orientierung erhalten'}
            </span>
          </div>

          <div className="flex justify-center py-1">
            <FitKaTeX
              latex={`A = \\begin{pmatrix} ${fmtDE(a)} & ${fmtDE(b)} \\\\ ${fmtDE(c)} & ${fmtDE(d)} \\end{pmatrix}`}
            />
          </div>

          <div className="grid grid-cols-3 gap-2 pt-1 text-center">
            <div className="rounded-xl bg-[#F5F6F8] py-2">
              <div className="text-[10px] font-medium text-slate-500">det(A)</div>
              <div className="font-mono-tech text-sm font-bold text-[#18191C]">
                {analysis.det.toFixed(2).replace('.', ',')}
              </div>
            </div>
            <div className="rounded-xl bg-[#F5F6F8] py-2">
              <div className="text-[10px] font-medium text-slate-500">Spur tr(A)</div>
              <div className="font-mono-tech text-sm font-bold text-[#18191C]">
                {analysis.tr.toFixed(2).replace('.', ',')}
              </div>
            </div>
            <div className="rounded-xl bg-[#F5F6F8] py-2">
              <div className="text-[10px] font-medium text-slate-500">Rang / Kern</div>
              <div className="font-mono-tech text-sm font-bold text-[#18191C]">
                {analysis.rank} / {2 - analysis.rank}
              </div>
            </div>
          </div>
        </div>

        {/* Inverse oder Kern & Bild */}
        <div className="space-y-1.5 px-4 py-3">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold uppercase tracking-[0.06em] text-slate-400">
              {analysis.isSingular ? 'Kern ker(A) & Bild im(A)' : 'Inverse Matrix A⁻¹'}
            </span>
            {!analysis.isSingular && (
              <button
                type="button"
                onClick={() => {
                  const invA = Number((d / analysis.det).toFixed(2));
                  const invB = Number((-b / analysis.det).toFixed(2));
                  const invC = Number((-c / analysis.det).toFixed(2));
                  const invD = Number((a / analysis.det).toFixed(2));
                  setA(clamp(invA, -3, 3));
                  setB(clamp(invB, -3, 3));
                  setC(clamp(invC, -3, 3));
                  setD(clamp(invD, -3, 3));
                  setShowInverseView(false);
                  setActivePreset(null);
                }}
                className="rounded-full bg-[#F5F6F8] px-2.5 py-0.5 text-[10px] font-semibold text-[#4338CA] hover:bg-indigo-50"
              >
                A := A⁻¹ setzen
              </button>
            )}
          </div>
          {analysis.isSingular ? (
            <div className="space-y-1.5 py-1">
              <FitKaTeX
                latex={
                  analysis.kernelDir
                    ? `\\color{#e11d48}{\\ker(A)} = \\operatorname{span}\\!\\begin{pmatrix} ${fmtDE(analysis.kernelDir.x)} \\\\ ${fmtDE(analysis.kernelDir.y)} \\end{pmatrix}`
                    : `\\det(A) = 0 \\implies \\ker(A) = \\mathbb{R}^2`
                }
              />
              {analysis.imageDir && (
                <FitKaTeX
                  latex={`\\color{#4338ca}{\\operatorname{im}(A)} = \\operatorname{span}\\!\\begin{pmatrix} ${fmtDE(analysis.imageDir.x)} \\\\ ${fmtDE(analysis.imageDir.y)} \\end{pmatrix}`}
                />
              )}
            </div>
          ) : (
            <div className="py-1">
              <FitKaTeX
                latex={`A^{-1} = \\begin{pmatrix} ${fmtDE(d / analysis.det)} & ${fmtDE(-b / analysis.det)} \\\\ ${fmtDE(-c / analysis.det)} & ${fmtDE(a / analysis.det)} \\end{pmatrix}`}
              />
            </div>
          )}
        </div>
      </div>

      {/* Aufklappbare Detail-Karten */}
      <LabAccordionCard
        title="Komposition B · A vs. A · B"
        badge={showCompOnCanvas ? (compOrder === 'BA' ? 'B·A aktiv' : 'A·B aktiv') : 'Nicht-kommutativ'}
      >
        <div className="space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-1.5">
            <div className="flex flex-wrap gap-1">
              {COMP_B_PRESETS.map((bp) => (
                <button
                  key={bp.id}
                  type="button"
                  onClick={() => setCompBId(bp.id)}
                  className={`rounded-full px-2.5 py-0.5 text-[10.5px] font-semibold transition ${
                    compBId === bp.id
                      ? 'bg-[#18191C] text-white'
                      : 'bg-[#F5F6F8] text-slate-600'
                  }`}
                >
                  B: {bp.label}
                </button>
              ))}
            </div>
            <div className="inline-flex rounded-full bg-[#E8EAEE] p-0.5 text-[10px] font-semibold">
              {(['BA', 'AB'] as const).map((ord) => (
                <button
                  key={ord}
                  type="button"
                  onClick={() => {
                    setCompOrder(ord);
                    setShowCompOnCanvas(true);
                    setShowInverseView(false);
                  }}
                  className={`rounded-full px-2 py-0.5 ${
                    compOrder === ord && showCompOnCanvas
                      ? 'bg-white text-[#18191C] shadow-2xs'
                      : 'text-slate-500'
                  }`}
                >
                  {ord === 'BA' ? 'B·A' : 'A·B'}
                </button>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div className="rounded-xl bg-[#F5F6F8] p-2">
              <FitKaTeX
                latex={`B\\cdot A = \\begin{pmatrix} ${fmtDE(compBA.a)} & ${fmtDE(compBA.b)} \\\\ ${fmtDE(compBA.c)} & ${fmtDE(compBA.d)} \\end{pmatrix}`}
              />
            </div>
            <div className="rounded-xl bg-[#F5F6F8] p-2">
              <FitKaTeX
                latex={`A\\cdot B = \\begin{pmatrix} ${fmtDE(compAB.a)} & ${fmtDE(compAB.b)} \\\\ ${fmtDE(compAB.c)} & ${fmtDE(compAB.d)} \\end{pmatrix}`}
              />
            </div>
          </div>
          {showCompOnCanvas && (
            <button
              type="button"
              onClick={() => setShowCompOnCanvas(false)}
              className="w-full rounded-xl bg-[#F5F6F8] py-1.5 text-[11px] font-semibold text-slate-600 hover:bg-slate-200/70"
            >
              Zurück zu Matrix A im Gitter
            </button>
          )}
        </div>
      </LabAccordionCard>

      <LabAccordionCard title="Eigenwerte, SVD & Cayley–Hamilton">
        <div className="space-y-2.5">
          <FitKaTeX
            latex={
              analysis.realEigen
                ? `\\lambda_1 = ${fmtDE(analysis.eig1)}, \\qquad \\lambda_2 = ${fmtDE(analysis.eig2)}`
                : `\\lambda_{1,2} = ${fmtDE(analysis.eig1)} \\pm ${fmtDE(analysis.eigImag)}\\,i \\;(\\text{komplex!})`
            }
          />
          <FitKaTeX
            latex={`\\sigma_1 = ${fmtDE(analysis.sigma1)}, \\qquad \\sigma_2 = ${fmtDE(analysis.sigma2)} \\;(\\text{Halbachsen})`}
          />
          <div className="border-t border-slate-100 pt-2">
            <FitKaTeX latex={`A^2 ${trSign}\\,A ${detSign}\\,I = 0`} />
          </div>
        </div>
      </LabAccordionCard>
    </div>
  );
}
