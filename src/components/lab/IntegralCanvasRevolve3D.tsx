import { useEffect, useRef, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import type { CompiledFn1D } from '@/engine/math';

export type RevolveAxis = 'x' | 'y';

interface IntegralCanvasRevolve3DProps {
  fn: CompiledFn1D | null;
  secondFn?: CompiledFn1D | null;
  axis?: RevolveAxis;
  a: number;
  b: number;
  sliceX0: number;
  showDisk: boolean;
}

interface Projected {
  sx: number;
  sy: number;
  depth: number;
}

interface Quad3D {
  pts: Projected[];
  depth: number;
  fill: string;
  stroke: string;
  lineWidth?: number;
}

const DEFAULT_YAW = -0.58;
const DEFAULT_PITCH = 0.36;

function clamp(v: number, lo: number, hi: number): number {
  return Math.max(lo, Math.min(hi, v));
}

export function IntegralCanvasRevolve3D({
  fn,
  secondFn = null,
  axis = 'x',
  a,
  b,
  sliceX0,
  showDisk,
}: IntegralCanvasRevolve3DProps) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [size, setSize] = useState({ width: 360, height: 222 });
  const [orbit, setOrbit] = useState({ yaw: DEFAULT_YAW, pitch: DEFAULT_PITCH });
  const [zoom, setZoom] = useState(1);

  const pointersRef = useRef<Map<number, { x: number; y: number }>>(new Map());
  const dragRef = useRef<{
    mode: 'none' | 'orbit' | 'pinch';
    startX: number;
    startY: number;
    startYaw: number;
    startPitch: number;
    pinchStartDist: number;
    pinchStartZoom: number;
  }>({
    mode: 'none',
    startX: 0,
    startY: 0,
    startYaw: DEFAULT_YAW,
    startPitch: DEFAULT_PITCH,
    pinchStartDist: 1,
    pinchStartZoom: 1,
  });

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

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const factor = Math.exp(-e.deltaY * 0.0014);
      setZoom((prev) => clamp(prev * factor, 0.55, 2.5));
    };
    canvas.addEventListener('wheel', onWheel, { passive: false });
    return () => canvas.removeEventListener('wheel', onWheel);
  }, []);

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
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, W, H);

    if (!fn || !Number.isFinite(a) || !Number.isFinite(b) || Math.abs(b - a) < 1e-9) {
      return;
    }

    const xLo = Math.min(a, b);
    const xHi = Math.max(a, b);
    const NX = 22;
    const NT = 22;

    const xs: number[] = [];
    const ys1: number[] = [];
    const ys2: number[] = [];
    let maxAbsY = 0.5;
    let maxAbsX = Math.max(0.5, Math.abs(xLo), Math.abs(xHi));

    for (let i = 0; i <= NX; i++) {
      const x = xLo + (i / NX) * (xHi - xLo);
      const y1Raw = fn(x);
      const y1 = Number.isFinite(y1Raw) ? clamp(y1Raw, -30, 30) : NaN;
      const y2Raw = secondFn ? secondFn(x) : 0;
      const y2 = Number.isFinite(y2Raw) ? clamp(y2Raw, -30, 30) : NaN;
      xs.push(x);
      ys1.push(y1);
      ys2.push(y2);
      if (Number.isFinite(y1) && Math.abs(y1) > maxAbsY) maxAbsY = Math.abs(y1);
      if (secondFn && Number.isFinite(y2) && Math.abs(y2) > maxAbsY) maxAbsY = Math.abs(y2);
    }

    const xMid = (xLo + xHi) * 0.5;
    const xHalf = Math.max(0.5, (xHi - xLo) * 0.5);
    const rScale = Math.max(0.5, maxAbsY);

    const cosY = Math.cos(orbit.yaw);
    const sinY = Math.sin(orbit.yaw);
    const cosP = Math.cos(orbit.pitch);
    const sinP = Math.sin(orbit.pitch);

    const scale = Math.min(W, H) * 0.34 * zoom;
    const cx = W * 0.5;
    const cy = H * 0.52;
    const camDist = 5.4;

    const project = (wx: number, wy: number, wz: number): Projected => {
      const nx =
        axis === 'x' ? ((wx - xMid) / xHalf) * 1.15 : (wx / maxAbsX) * 1.0;
      const ny =
        axis === 'x' ? (wy / rScale) * 0.88 : (wy / maxAbsX) * 1.0;
      const nz = (wz / rScale) * 0.88;

      const rx = nx * cosY - ny * sinY;
      const ry = nx * sinY + ny * cosY;

      const py = ry * cosP - nz * sinP;
      const pz = ry * sinP + nz * sinP;

      const persp = camDist / (camDist + py);
      return {
        sx: cx + rx * scale * persp,
        sy: cy - pz * scale * persp,
        depth: py,
      };
    };

    const quads: Quad3D[] = [];
    const surfAlpha = showDisk ? 0.42 : 0.7;

    if (axis === 'x') {
      // 1. Central x-axis (axis of rotation)
      const axL = project(xLo - xHalf * 0.3, 0, 0);
      const axR = project(xHi + xHalf * 0.35, 0, 0);
      ctx.strokeStyle = '#94A3B8';
      ctx.lineWidth = 1.25;
      ctx.setLineDash([4, 3]);
      ctx.beginPath();
      ctx.moveTo(axL.sx, axL.sy);
      ctx.lineTo(axR.sx, axR.sy);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.fillStyle = '#475569';
      ctx.font = '600 10px Inter, system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('x', axR.sx + 8, axR.sy);

      // 2. Outer (and optional inner washer) surface quads around x-axis
      for (let i = 0; i < NX; i++) {
        const y10 = ys1[i];
        const y11 = ys1[i + 1];
        if (!Number.isFinite(y10) || !Number.isFinite(y11)) continue;
        const y20 = secondFn ? ys2[i] : 0;
        const y21 = secondFn ? ys2[i + 1] : 0;
        if (secondFn && (!Number.isFinite(y20) || !Number.isFinite(y21))) continue;

        const rOut0 = secondFn ? Math.max(Math.abs(y10), Math.abs(y20)) : Math.abs(y10);
        const rOut1 = secondFn ? Math.max(Math.abs(y11), Math.abs(y21)) : Math.abs(y11);
        const rIn0 = secondFn ? Math.min(Math.abs(y10), Math.abs(y20)) : 0;
        const rIn1 = secondFn ? Math.min(Math.abs(y11), Math.abs(y21)) : 0;

        const x0 = xs[i];
        const x1 = xs[i + 1];

        for (let j = 0; j < NT; j++) {
          const t0 = (j / NT) * Math.PI * 2;
          const t1 = ((j + 1) / NT) * Math.PI * 2;
          const c0 = Math.cos(t0);
          const s0 = Math.sin(t0);
          const c1 = Math.cos(t1);
          const s1 = Math.sin(t1);

          // Outer shell
          const p00 = project(x0, rOut0 * c0, rOut0 * s0);
          const p10 = project(x1, rOut1 * c0, rOut1 * s0);
          const p11 = project(x1, rOut1 * c1, rOut1 * s1);
          const p01 = project(x0, rOut0 * c1, rOut0 * s1);

          const depth = (p00.depth + p10.depth + p11.depth + p01.depth) * 0.25;
          const avgR = (rOut0 + rOut1) * 0.5;
          const normR = clamp(avgR / rScale, 0, 1);
          const shade = 0.5 + 0.5 * Math.sin((t0 + t1) * 0.5);

          const rCol = Math.round(13 + normR * 54 + shade * 14);
          const gCol = Math.round(148 - normR * 70 + shade * 12);
          const bCol = Math.round(136 + normR * 66);

          quads.push({
            pts: [p00, p10, p11, p01],
            depth,
            fill: `rgba(${rCol}, ${gCol}, ${bCol}, ${secondFn ? surfAlpha * 0.72 : surfAlpha})`,
            stroke: `rgba(67, 56, 202, ${showDisk ? 0.14 : 0.24})`,
            lineWidth: 0.5,
          });

          // Inner washer bore when g(x) is active
          if (secondFn && (rIn0 > 1e-3 || rIn1 > 1e-3)) {
            const q00 = project(x0, rIn0 * c0, rIn0 * s0);
            const q10 = project(x1, rIn1 * c0, rIn1 * s0);
            const q11 = project(x1, rIn1 * c1, rIn1 * s1);
            const q01 = project(x0, rIn0 * c1, rIn0 * s1);
            const innerDepth = (q00.depth + q10.depth + q11.depth + q01.depth) * 0.25;
            quads.push({
              pts: [q00, q10, q11, q01],
              depth: innerDepth,
              fill: `rgba(13, 148, 136, ${surfAlpha * 0.55})`,
              stroke: 'rgba(13, 148, 136, 0.24)',
              lineWidth: 0.45,
            });
          }
        }
      }

      // 3. Optional glowing Braun Tangerine Disk / Washer at x = sliceX0
      const outerRim: Projected[] = [];
      const innerRim: Projected[] = [];
      if (showDisk && Number.isFinite(sliceX0)) {
        const y1S = fn(sliceX0);
        const y2S = secondFn ? secondFn(sliceX0) : 0;
        const a1 = Number.isFinite(y1S) ? Math.min(30, Math.abs(y1S)) : 0;
        const a2 = secondFn && Number.isFinite(y2S) ? Math.min(30, Math.abs(y2S)) : 0;
        const rOut = secondFn ? Math.max(a1, a2) : a1;
        const rIn = secondFn ? Math.min(a1, a2) : 0;
        const centerP = project(sliceX0, 0, 0);
        const diskSegs = 28;
        for (let j = 0; j < diskSegs; j++) {
          const t0 = (j / diskSegs) * Math.PI * 2;
          const t1 = ((j + 1) / diskSegs) * Math.PI * 2;
          const po0 = project(sliceX0, rOut * Math.cos(t0), rOut * Math.sin(t0));
          const po1 = project(sliceX0, rOut * Math.cos(t1), rOut * Math.sin(t1));
          if (j === 0) outerRim.push(po0);
          outerRim.push(po1);

          if (rIn > 1e-3) {
            const pi0 = project(sliceX0, rIn * Math.cos(t0), rIn * Math.sin(t0));
            const pi1 = project(sliceX0, rIn * Math.cos(t1), rIn * Math.sin(t1));
            if (j === 0) innerRim.push(pi0);
            innerRim.push(pi1);
            const depth = (po0.depth + po1.depth + pi1.depth + pi0.depth) * 0.25 - 0.03;
            quads.push({
              pts: [pi0, po0, po1, pi1],
              depth,
              fill: 'rgba(249, 115, 22, 0.48)',
              stroke: 'rgba(249, 115, 22, 0.22)',
              lineWidth: 0.5,
            });
          } else {
            const depth = (centerP.depth + po0.depth + po1.depth) / 3 - 0.03;
            quads.push({
              pts: [centerP, po0, po1, centerP],
              depth,
              fill: 'rgba(249, 115, 22, 0.44)',
              stroke: 'rgba(249, 115, 22, 0.2)',
              lineWidth: 0.5,
            });
          }
        }
      }

      quads.sort((q1, q2) => q2.depth - q1.depth);
      for (const q of quads) {
        ctx.beginPath();
        ctx.moveTo(q.pts[0].sx, q.pts[0].sy);
        ctx.lineTo(q.pts[1].sx, q.pts[1].sy);
        ctx.lineTo(q.pts[2].sx, q.pts[2].sy);
        ctx.lineTo(q.pts[3].sx, q.pts[3].sy);
        ctx.closePath();
        ctx.fillStyle = q.fill;
        ctx.fill();
        ctx.strokeStyle = q.stroke;
        ctx.lineWidth = q.lineWidth ?? 0.55;
        ctx.stroke();
      }

      // 4. Profile curves y = f(x) (and g(x))
      const drawProfileX = (vals: number[], color: string) => {
        ctx.save();
        ctx.strokeStyle = color;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        let started = false;
        for (let i = 0; i <= NX; i++) {
          const y = vals[i];
          if (!Number.isFinite(y)) {
            started = false;
            continue;
          }
          const p = project(xs[i], 0, y);
          if (!started) {
            ctx.moveTo(p.sx, p.sy);
            started = true;
          } else {
            ctx.lineTo(p.sx, p.sy);
          }
        }
        ctx.stroke();
        ctx.restore();
      };
      drawProfileX(ys1, '#4338CA');
      if (secondFn) drawProfileX(ys2, '#0D9488');

      // 5. Crisp orange rim(s) of the disk / washer slice
      const drawRim = (pts: Projected[]) => {
        if (pts.length <= 2) return;
        ctx.save();
        ctx.strokeStyle = '#F97316';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(pts[0].sx, pts[0].sy);
        for (let k = 1; k < pts.length; k++) ctx.lineTo(pts[k].sx, pts[k].sy);
        ctx.stroke();
        ctx.restore();
      };
      if (showDisk) {
        drawRim(outerRim);
        drawRim(innerRim);
      }
    } else {
      // ── Y-AXIS ROTATION (Cylindrical Shells) ──────────────────────────
      // 1. Vertical y-axis (axis of rotation along z in 3D space)
      const axB = project(0, 0, -rScale * 0.25);
      const axT = project(0, 0, rScale * 1.25);
      ctx.strokeStyle = '#94A3B8';
      ctx.lineWidth = 1.25;
      ctx.setLineDash([4, 3]);
      ctx.beginPath();
      ctx.moveTo(axB.sx, axB.sy);
      ctx.lineTo(axT.sx, axT.sy);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.fillStyle = '#475569';
      ctx.font = '600 10px Inter, system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('y', axT.sx, axT.sy - 8);

      // 2. Top revolved surface (x, f(x)) rotated around vertical axis
      for (let i = 0; i < NX; i++) {
        const y0 = ys1[i];
        const y1 = ys1[i + 1];
        if (!Number.isFinite(y0) || !Number.isFinite(y1)) continue;
        const r0 = Math.abs(xs[i]);
        const r1 = Math.abs(xs[i + 1]);

        for (let j = 0; j < NT; j++) {
          const t0 = (j / NT) * Math.PI * 2;
          const t1 = ((j + 1) / NT) * Math.PI * 2;
          const p00 = project(r0 * Math.cos(t0), r0 * Math.sin(t0), y0);
          const p10 = project(r1 * Math.cos(t0), r1 * Math.sin(t0), y1);
          const p11 = project(r1 * Math.cos(t1), r1 * Math.sin(t1), y1);
          const p01 = project(r0 * Math.cos(t1), r0 * Math.sin(t1), y0);
          const depth = (p00.depth + p10.depth + p11.depth + p01.depth) * 0.25;
          const normH = clamp(Math.abs((y0 + y1) * 0.5) / rScale, 0, 1);
          const shade = 0.5 + 0.5 * Math.cos((t0 + t1) * 0.5);

          const rCol = Math.round(20 + normH * 48 + shade * 14);
          const gCol = Math.round(145 - normH * 65 + shade * 12);
          const bCol = Math.round(142 + normH * 60);

          quads.push({
            pts: [p00, p10, p11, p01],
            depth,
            fill: `rgba(${rCol}, ${gCol}, ${bCol}, ${surfAlpha * 0.8})`,
            stroke: `rgba(67, 56, 202, ${showDisk ? 0.14 : 0.22})`,
            lineWidth: 0.5,
          });
        }
      }

      // 3. Glowing Braun Tangerine Cylindrical Shell at r = |sliceX0|
      const topRim: Projected[] = [];
      const botRim: Projected[] = [];
      if (showDisk && Number.isFinite(sliceX0)) {
        const rShell = Math.abs(sliceX0);
        const yTopRaw = fn(sliceX0);
        const yBotRaw = secondFn ? secondFn(sliceX0) : 0;
        const yTop = Number.isFinite(yTopRaw) ? clamp(yTopRaw, -30, 30) : 0;
        const yBot = Number.isFinite(yBotRaw) ? clamp(yBotRaw, -30, 30) : 0;
        const segs = 28;
        for (let j = 0; j < segs; j++) {
          const t0 = (j / segs) * Math.PI * 2;
          const t1 = ((j + 1) / segs) * Math.PI * 2;
          const pb0 = project(rShell * Math.cos(t0), rShell * Math.sin(t0), yBot);
          const pb1 = project(rShell * Math.cos(t1), rShell * Math.sin(t1), yBot);
          const pt1 = project(rShell * Math.cos(t1), rShell * Math.sin(t1), yTop);
          const pt0 = project(rShell * Math.cos(t0), rShell * Math.sin(t0), yTop);
          if (j === 0) {
            topRim.push(pt0);
            botRim.push(pb0);
          }
          topRim.push(pt1);
          botRim.push(pb1);
          const depth = (pb0.depth + pb1.depth + pt1.depth + pt0.depth) * 0.25 - 0.03;
          quads.push({
            pts: [pb0, pb1, pt1, pt0],
            depth,
            fill: 'rgba(249, 115, 22, 0.44)',
            stroke: 'rgba(249, 115, 22, 0.24)',
            lineWidth: 0.5,
          });
        }
      }

      quads.sort((q1, q2) => q2.depth - q1.depth);
      for (const q of quads) {
        ctx.beginPath();
        ctx.moveTo(q.pts[0].sx, q.pts[0].sy);
        ctx.lineTo(q.pts[1].sx, q.pts[1].sy);
        ctx.lineTo(q.pts[2].sx, q.pts[2].sy);
        ctx.lineTo(q.pts[3].sx, q.pts[3].sy);
        ctx.closePath();
        ctx.fillStyle = q.fill;
        ctx.fill();
        ctx.strokeStyle = q.stroke;
        ctx.lineWidth = q.lineWidth ?? 0.55;
        ctx.stroke();
      }

      // Profile curve in xz-plane (t = 0)
      ctx.save();
      ctx.strokeStyle = '#4338CA';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      let started = false;
      for (let i = 0; i <= NX; i++) {
        const y = ys1[i];
        if (!Number.isFinite(y)) {
          started = false;
          continue;
        }
        const p = project(Math.abs(xs[i]), 0, y);
        if (!started) {
          ctx.moveTo(p.sx, p.sy);
          started = true;
        } else {
          ctx.lineTo(p.sx, p.sy);
        }
      }
      ctx.stroke();
      ctx.restore();

      const drawRim = (pts: Projected[]) => {
        if (pts.length <= 2) return;
        ctx.save();
        ctx.strokeStyle = '#F97316';
        ctx.lineWidth = 2.1;
        ctx.beginPath();
        ctx.moveTo(pts[0].sx, pts[0].sy);
        for (let k = 1; k < pts.length; k++) ctx.lineTo(pts[k].sx, pts[k].sy);
        ctx.stroke();
        ctx.restore();
      };
      if (showDisk) {
        drawRim(topRim);
        drawRim(botRim);
      }
    }
  }, [fn, secondFn, axis, a, b, sliceX0, showDisk, orbit, zoom, size]);

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    pointersRef.current.set(e.pointerId, {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
    e.currentTarget.setPointerCapture(e.pointerId);

    if (pointersRef.current.size === 2) {
      const [p1, p2] = Array.from(pointersRef.current.values());
      dragRef.current = {
        mode: 'pinch',
        startX: 0,
        startY: 0,
        startYaw: orbit.yaw,
        startPitch: orbit.pitch,
        pinchStartDist: Math.max(10, Math.hypot(p2.x - p1.x, p2.y - p1.y)),
        pinchStartZoom: zoom,
      };
      return;
    }
    if (pointersRef.current.size > 2) return;

    dragRef.current = {
      mode: 'orbit',
      startX: e.clientX,
      startY: e.clientY,
      startYaw: orbit.yaw,
      startPitch: orbit.pitch,
      pinchStartDist: 1,
      pinchStartZoom: zoom,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (pointersRef.current.has(e.pointerId)) {
      pointersRef.current.set(e.pointerId, {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      });
    }
    const d = dragRef.current;
    if (d.mode === 'none') return;

    if (d.mode === 'pinch' && pointersRef.current.size >= 2) {
      const [p1, p2] = Array.from(pointersRef.current.values());
      const curDist = Math.max(10, Math.hypot(p2.x - p1.x, p2.y - p1.y));
      setZoom(clamp(d.pinchStartZoom * (curDist / d.pinchStartDist), 0.55, 2.5));
      return;
    }

    const dx = e.clientX - d.startX;
    const dy = e.clientY - d.startY;
    setOrbit({
      yaw: d.startYaw + dx * 0.012,
      pitch: clamp(d.startPitch + dy * 0.01, -0.35, 1.35),
    });
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLCanvasElement>) => {
    pointersRef.current.delete(e.pointerId);
    if (pointersRef.current.size <= 1) {
      dragRef.current.mode = 'none';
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

      <div className="pointer-events-none absolute top-2.5 left-2.5 flex items-center gap-2 rounded-full bg-white/88 px-2.5 py-1 text-[10px] font-medium text-slate-600 shadow-sm backdrop-blur-sm">
        <span className="flex items-center gap-1">
          <span className="h-2 w-2 rounded-full bg-[#4338CA]" />
          f(x) Profil
        </span>
        {showDisk && (
          <span className="flex items-center gap-1">
            <span className="h-2 w-2 rounded-full bg-[#F97316]" />
            {axis === 'y'
              ? 'Schale 2π|x₀|h'
              : secondFn
              ? 'Ring π|f²−g²|'
              : 'Scheibe π·f(x₀)²'}
          </span>
        )}
      </div>

      <button
        type="button"
        onClick={() => {
          setOrbit({ yaw: DEFAULT_YAW, pitch: DEFAULT_PITCH });
          setZoom(1);
        }}
        aria-label="3D-Ansicht zurücksetzen"
        title="Ansicht zurücksetzen"
        className="absolute right-2.5 bottom-2.5 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-slate-600 shadow-sm ring-1 ring-slate-200/70 backdrop-blur-sm transition hover:bg-slate-100 active:scale-95"
      >
        <RotateCcw className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}
