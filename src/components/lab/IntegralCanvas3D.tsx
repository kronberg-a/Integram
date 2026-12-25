import { useEffect, useRef, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import type { CompiledFn1D, CompiledFn2D } from '@/engine/math';

export type VisualMode3D = 'surface' | 'gradient' | 'volume' | 'fubini';
export type CoordSystem3D = 'cartesian' | 'polar';

interface IntegralCanvas3DProps {
  fn: CompiledFn2D | null;
  a: number;
  b: number;
  yLoFn: CompiledFn1D | null;
  yHiFn: CompiledFn1D | null;
  visualMode3D: VisualMode3D;
  fubiniX0: number;
  // Wave 3 additions
  coordSystem?: CoordSystem3D;
  polarRMax?: number;
  polarThetaMax?: number;
  gradPoint?: { x0: number; y0: number };
  gradInfo?: { z0: number; fx: number; fy: number } | null;
  showTangentPlane?: boolean;
  showPartialCurves?: boolean;
}

interface Vec3 {
  x: number;
  y: number;
  z: number;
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

const DEFAULT_YAW = -0.68;
const DEFAULT_PITCH = 0.48;

function clamp(v: number, lo: number, hi: number): number {
  return Math.max(lo, Math.min(hi, v));
}

export function IntegralCanvas3D({
  fn,
  a,
  b,
  yLoFn,
  yHiFn,
  visualMode3D,
  fubiniX0,
  coordSystem = 'cartesian',
  polarRMax = 1.5,
  polarThetaMax = Math.PI * 2,
  gradPoint,
  gradInfo = null,
  showTangentPlane = true,
  showPartialCurves = true,
}: IntegralCanvas3DProps) {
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

  // Non-passive wheel listener for smooth 3D zoom on desktop/trackpad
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
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    canvas.width = size.width * dpr;
    canvas.height = size.height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const { width: W, height: H } = size;
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, W, H);

    if (!fn) return;
    const isPolar = coordSystem === 'polar';
    if (
      !isPolar &&
      (!yLoFn || !yHiFn || !Number.isFinite(a) || !Number.isFinite(b) || Math.abs(b - a) < 1e-9)
    ) {
      return;
    }

    const N = 20;
    const xLo = isPolar ? -polarRMax : Math.min(a, b);
    const xHi = isPolar ? polarRMax : Math.max(a, b);

    // Sample mesh over parametric (u, v) in [0, 1]^2 (Cartesian or Polar)
    const grid: Vec3[][] = [];
    let yMin = isPolar ? -polarRMax : Infinity;
    let yMax = isPolar ? polarRMax : -Infinity;
    let zMin = 0;
    let zMax = 0;

    for (let i = 0; i <= N; i++) {
      const u = i / N;
      const row: Vec3[] = [];
      if (isPolar) {
        const r = u * polarRMax;
        for (let j = 0; j <= N; j++) {
          const v = j / N;
          const th = v * polarThetaMax;
          const x = r * Math.cos(th);
          const y = r * Math.sin(th);
          const rawZ = fn(x, y);
          const z = Number.isFinite(rawZ) ? clamp(rawZ, -50, 50) : NaN;
          if (Number.isFinite(z)) {
            if (z < zMin) zMin = z;
            if (z > zMax) zMax = z;
          }
          row.push({ x, y, z });
        }
      } else {
        const x = xLo + u * (xHi - xLo);
        const c = yLoFn!(x);
        const d = yHiFn!(x);
        for (let j = 0; j <= N; j++) {
          const v = j / N;
          const y = Number.isFinite(c) && Number.isFinite(d) ? c + v * (d - c) : NaN;
          const rawZ = Number.isFinite(y) ? fn(x, y) : NaN;
          const z = Number.isFinite(rawZ) ? clamp(rawZ, -50, 50) : NaN;
          if (Number.isFinite(y)) {
            if (y < yMin) yMin = y;
            if (y > yMax) yMax = y;
          }
          if (Number.isFinite(z)) {
            if (z < zMin) zMin = z;
            if (z > zMax) zMax = z;
          }
          row.push({ x, y, z });
        }
      }
      grid.push(row);
    }

    if (!Number.isFinite(yMin) || !Number.isFinite(yMax)) return;
    if (Math.abs(yMax - yMin) < 1e-6) {
      yMin -= 1;
      yMax += 1;
    }
    if (Math.abs(zMax - zMin) < 1e-6) {
      zMax = zMin + 1;
    }

    const xMid = (xLo + xHi) * 0.5;
    const yMid = (yMin + yMax) * 0.5;
    const zMid = (zMin + zMax) * 0.5;
    const xHalf = Math.max(0.5, (xHi - xLo) * 0.5);
    const yHalf = Math.max(0.5, (yMax - yMin) * 0.5);
    const zHalf = Math.max(0.5, (zMax - zMin) * 0.5);

    const cosY = Math.cos(orbit.yaw);
    const sinY = Math.sin(orbit.yaw);
    const cosP = Math.cos(orbit.pitch);
    const sinP = Math.sin(orbit.pitch);

    const scale = Math.min(W, H) * 0.34 * zoom;
    const cx = W * 0.5;
    const cy = H * 0.54;
    const camDist = 5.4;

    const project = (wx: number, wy: number, wz: number): Projected => {
      // Normalize to [-1, 1] box (z slightly shorter for clean perspective)
      const nx = (wx - xMid) / xHalf;
      const ny = (wy - yMid) / yHalf;
      const nz = ((wz - zMid) / zHalf) * 0.78;

      // Rotate around Z (yaw) then X (pitch)
      const rx = nx * cosY - ny * sinY;
      const ry = nx * sinY + ny * cosY;

      const py = ry * cosP - nz * sinP;
      const pz = ry * sinP + nz * cosP;

      const persp = camDist / (camDist + py);
      return {
        sx: cx + rx * scale * persp,
        sy: cy - pz * scale * persp,
        depth: py,
      };
    };

    // 1. Floor grid on z = 0
    ctx.strokeStyle = '#ECEFF4';
    ctx.lineWidth = 1;
    const gridLines = 6;
    ctx.beginPath();
    for (let k = 0; k <= gridLines; k++) {
      const t = k / gridLines;
      const gx = xLo + t * (xHi - xLo);
      const gy = yMin + t * (yMax - yMin);
      const p1 = project(gx, yMin, 0);
      const p2 = project(gx, yMax, 0);
      ctx.moveTo(p1.sx, p1.sy);
      ctx.lineTo(p2.sx, p2.sy);

      const q1 = project(xLo, gy, 0);
      const q2 = project(xHi, gy, 0);
      ctx.moveTo(q1.sx, q1.sy);
      ctx.lineTo(q2.sx, q2.sy);
    }
    ctx.stroke();

    // 2. Coordinate Axes (x, y, z)
    const drawAxis = (from: Vec3, to: Vec3, label: string) => {
      const p0 = project(from.x, from.y, from.z);
      const p1 = project(to.x, to.y, to.z);
      ctx.strokeStyle = '#94A3B8';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(p0.sx, p0.sy);
      ctx.lineTo(p1.sx, p1.sy);
      ctx.stroke();

      ctx.fillStyle = '#475569';
      ctx.font = '600 10px Inter, system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(label, p1.sx + (p1.sx - p0.sx) * 0.08, p1.sy + (p1.sy - p0.sy) * 0.08);
    };

    drawAxis({ x: xLo, y: yMin, z: 0 }, { x: xHi + xHalf * 0.2, y: yMin, z: 0 }, 'x');
    drawAxis({ x: xLo, y: yMin, z: 0 }, { x: xLo, y: yMax + yHalf * 0.2, z: 0 }, 'y');
    drawAxis({ x: xLo, y: yMin, z: zMin }, { x: xLo, y: yMin, z: zMax + zHalf * 0.18 }, 'z');

    // 3. Collect all depth-sorted quads (base domain R + volume walls + surface + Fubini slice)
    const quads: Quad3D[] = [];

    // 3a. Base domain R footprint on z = 0 (with Polar Jacobi r dr dphi highlight!)
    for (let i = 0; i < N; i += 2) {
      for (let j = 0; j < N; j += 2) {
        const i2 = Math.min(N, i + 2);
        const j2 = Math.min(N, j + 2);
        const p00 = grid[i][j];
        const p10 = grid[i2][j];
        const p11 = grid[i2][j2];
        const p01 = grid[i][j2];
        if (!Number.isFinite(p00.y) || !Number.isFinite(p11.y)) continue;
        const qPts = [
          project(p00.x, p00.y, 0),
          project(p10.x, p10.y, 0),
          project(p11.x, p11.y, 0),
          project(p01.x, p01.y, 0),
        ];
        const depth = (qPts[0].depth + qPts[1].depth + qPts[2].depth + qPts[3].depth) * 0.25 + 0.04;
        // Highlight inner vs outer polar cells (same dr, dphi -> outer cell area is r-times larger!)
        const isJacobiHighlight = isPolar && j === 4 && (i === 4 || i === 14);
        quads.push({
          pts: qPts,
          depth: isJacobiHighlight ? depth - 0.02 : depth,
          fill: isJacobiHighlight ? 'rgba(249, 115, 22, 0.36)' : 'rgba(67, 56, 202, 0.06)',
          stroke: isJacobiHighlight ? '#F97316' : 'rgba(67, 56, 202, 0.14)',
          lineWidth: isJacobiHighlight ? 1.3 : 0.6,
        });
      }
    }

    // 3b. Extruded perimeter volume walls (only in volume & fubini modes)
    if (visualMode3D === 'volume' || visualMode3D === 'fubini') {
      const addWallEdge = (pA: Vec3, pB: Vec3) => {
        if (!Number.isFinite(pA.z) || !Number.isFinite(pB.z)) return;
        const avgZ = (pA.z + pB.z) * 0.5;
        const pts = [
          project(pA.x, pA.y, 0),
          project(pB.x, pB.y, 0),
          project(pB.x, pB.y, pB.z),
          project(pA.x, pA.y, pA.z),
        ];
        const depth = (pts[0].depth + pts[1].depth + pts[2].depth + pts[3].depth) * 0.25;
        const wallAlpha = visualMode3D === 'fubini' ? 0.08 : 0.16;
        quads.push({
          pts,
          depth,
          fill: avgZ >= 0 ? `rgba(13, 148, 136, ${wallAlpha})` : `rgba(225, 29, 72, ${wallAlpha})`,
          stroke: avgZ >= 0 ? 'rgba(13, 148, 136, 0.22)' : 'rgba(225, 29, 72, 0.22)',
          lineWidth: 0.6,
        });
      };

      for (let i = 0; i < N; i++) {
        addWallEdge(grid[i][0], grid[i + 1][0]);
        addWallEdge(grid[i][N], grid[i + 1][N]);
      }
      for (let j = 0; j < N; j++) {
        addWallEdge(grid[0][j], grid[0][j + 1]);
        addWallEdge(grid[N][j], grid[N][j + 1]);
      }
    }

    // 3c. Surface mesh quads z = f(x, y)
    const surfAlpha = visualMode3D === 'fubini' || visualMode3D === 'gradient' ? 0.52 : 0.78;
    for (let i = 0; i < N; i++) {
      for (let j = 0; j < N; j++) {
        const p00 = grid[i][j];
        const p10 = grid[i + 1][j];
        const p11 = grid[i + 1][j + 1];
        const p01 = grid[i][j + 1];
        if (
          !Number.isFinite(p00.z) ||
          !Number.isFinite(p10.z) ||
          !Number.isFinite(p11.z) ||
          !Number.isFinite(p01.z)
        ) {
          continue;
        }
        const pts = [
          project(p00.x, p00.y, p00.z),
          project(p10.x, p10.y, p10.z),
          project(p11.x, p11.y, p11.z),
          project(p01.x, p01.y, p01.z),
        ];
        const depth = (pts[0].depth + pts[1].depth + pts[2].depth + pts[3].depth) * 0.25;
        const avgZ = (p00.z + p10.z + p11.z + p01.z) * 0.25;
        const normH = clamp((avgZ - zMin) / Math.max(1e-6, zMax - zMin), 0, 1);

        let fill: string;
        let stroke: string;
        if (avgZ >= 0) {
          // Blend Precision Emerald (#0D9488) -> Cobalt Violet (#4338CA) with height
          const r = Math.round(13 + normH * 54);
          const g = Math.round(148 - normH * 72);
          const bCol = Math.round(136 + normH * 66);
          fill = `rgba(${r}, ${g}, ${bCol}, ${surfAlpha})`;
          stroke = `rgba(67, 56, 202, ${visualMode3D === 'fubini' ? 0.18 : 0.32})`;
        } else {
          // Signal Carmine (#E11D48) shading for negative volume
          const r = Math.round(225 - (1 - normH) * 20);
          const g = Math.round(29 + normH * 35);
          const bCol = Math.round(72 + normH * 28);
          fill = `rgba(${r}, ${g}, ${bCol}, ${surfAlpha})`;
          stroke = `rgba(190, 18, 60, ${visualMode3D === 'fubini' ? 0.18 : 0.34})`;
        }

        quads.push({ pts, depth, fill, stroke, lineWidth: 0.65 });
      }
    }

    // 3d. Fubini Slice Plane at x = fubiniX0 (Cartesian only)
    const sliceTopPts: Projected[] = [];
    const sliceBasePts: Projected[] = [];
    if (visualMode3D === 'fubini' && !isPolar && yLoFn && yHiFn && Number.isFinite(fubiniX0)) {
      const c0 = yLoFn(fubiniX0);
      const d0 = yHiFn(fubiniX0);
      if (Number.isFinite(c0) && Number.isFinite(d0)) {
        const sliceSteps = 24;
        for (let k = 0; k < sliceSteps; k++) {
          const y0 = c0 + (k / sliceSteps) * (d0 - c0);
          const y1 = c0 + ((k + 1) / sliceSteps) * (d0 - c0);
          const z0 = clamp(fn(fubiniX0, y0), -50, 50);
          const z1 = clamp(fn(fubiniX0, y1), -50, 50);
          if (!Number.isFinite(z0) || !Number.isFinite(z1)) continue;
          const b0 = project(fubiniX0, y0, 0);
          const b1 = project(fubiniX0, y1, 0);
          const t1 = project(fubiniX0, y1, z1);
          const t0 = project(fubiniX0, y0, z0);
          if (k === 0) {
            sliceBasePts.push(b0);
            sliceTopPts.push(t0);
          }
          sliceBasePts.push(b1);
          sliceTopPts.push(t1);

          const depth = (b0.depth + b1.depth + t1.depth + t0.depth) * 0.25 - 0.03;
          quads.push({
            pts: [b0, b1, t1, t0],
            depth,
            fill: 'rgba(249, 115, 22, 0.44)',
            stroke: 'rgba(249, 115, 22, 0.25)',
            lineWidth: 0.6,
          });
        }
      }
    }

    // 3e. Tangent Plane patch in Gradient mode
    if (visualMode3D === 'gradient' && showTangentPlane && gradPoint && gradInfo) {
      const { x0, y0 } = gradPoint;
      const { z0, fx, fy } = gradInfo;
      const rx = xHalf * 0.42;
      const ry = yHalf * 0.42;
      const evalT = (x: number, y: number) => clamp(z0 + fx * (x - x0) + fy * (y - y0), zMin - zHalf, zMax + zHalf);
      const tPts = [
        project(x0 - rx, y0 - ry, evalT(x0 - rx, y0 - ry)),
        project(x0 + rx, y0 - ry, evalT(x0 + rx, y0 - ry)),
        project(x0 + rx, y0 + ry, evalT(x0 + rx, y0 + ry)),
        project(x0 - rx, y0 + ry, evalT(x0 - rx, y0 + ry)),
      ];
      const depth = (tPts[0].depth + tPts[1].depth + tPts[2].depth + tPts[3].depth) * 0.25 - 0.04;
      quads.push({
        pts: tPts,
        depth,
        fill: 'rgba(249, 115, 22, 0.34)',
        stroke: '#F97316',
        lineWidth: 1.5,
      });
    }

    // Painter's algorithm: farthest (largest depth) first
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
      ctx.lineWidth = q.lineWidth ?? 0.6;
      ctx.stroke();
    }

    // Crisp Braun Tangerine outline on top of the Fubini slice
    if (visualMode3D === 'fubini' && sliceTopPts.length > 1) {
      ctx.save();
      ctx.strokeStyle = '#F97316';
      ctx.lineWidth = 2.4;
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(sliceTopPts[0].sx, sliceTopPts[0].sy);
      for (let k = 1; k < sliceTopPts.length; k++) {
        ctx.lineTo(sliceTopPts[k].sx, sliceTopPts[k].sy);
      }
      ctx.stroke();

      ctx.strokeStyle = 'rgba(249, 115, 22, 0.7)';
      ctx.lineWidth = 1.4;
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.moveTo(sliceBasePts[0].sx, sliceBasePts[0].sy);
      for (let k = 1; k < sliceBasePts.length; k++) {
        ctx.lineTo(sliceBasePts[k].sx, sliceBasePts[k].sy);
      }
      ctx.stroke();
      ctx.restore();
    }

    // 4. Gradient mode overlays: partial slice curves, anchor point & gradient arrow on z=0
    if (visualMode3D === 'gradient' && gradPoint && gradInfo) {
      const { x0, y0 } = gradPoint;
      const { z0, fx, fy } = gradInfo;

      if (showPartialCurves) {
        // y = y0 slice (varying x -> slope fx) in Cobalt Violet
        ctx.save();
        ctx.strokeStyle = '#4338CA';
        ctx.lineWidth = 2.1;
        ctx.beginPath();
        let started = false;
        for (let k = 0; k <= 36; k++) {
          const x = xLo + (k / 36) * (xHi - xLo);
          const z = fn(x, y0);
          if (!Number.isFinite(z)) {
            started = false;
            continue;
          }
          const p = project(x, y0, clamp(z, -50, 50));
          if (!started) {
            ctx.moveTo(p.sx, p.sy);
            started = true;
          } else ctx.lineTo(p.sx, p.sy);
        }
        ctx.stroke();

        // x = x0 slice (varying y -> slope fy) in Precision Emerald
        ctx.strokeStyle = '#0D9488';
        ctx.beginPath();
        started = false;
        for (let k = 0; k <= 36; k++) {
          const y = yMin + (k / 36) * (yMax - yMin);
          const z = fn(x0, y);
          if (!Number.isFinite(z)) {
            started = false;
            continue;
          }
          const p = project(x0, y, clamp(z, -50, 50));
          if (!started) {
            ctx.moveTo(p.sx, p.sy);
            started = true;
          } else ctx.lineTo(p.sx, p.sy);
        }
        ctx.stroke();
        ctx.restore();
      }

      // Vertical projection dashed line from (x0, y0, 0) to (x0, y0, z0)
      const pBase = project(x0, y0, 0);
      const pTop = project(x0, y0, clamp(z0, -50, 50));
      ctx.save();
      ctx.strokeStyle = 'rgba(24, 25, 28, 0.45)';
      ctx.setLineDash([3, 3]);
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(pBase.sx, pBase.sy);
      ctx.lineTo(pTop.sx, pTop.sy);
      ctx.stroke();
      ctx.setLineDash([]);

      // Gradient arrow on base plane z = 0 in Signal Rose (#E11D48)
      const gNorm = Math.hypot(fx, fy);
      if (gNorm > 1e-4) {
        const gScale = Math.min(0.55, 0.35 + 0.12 * Math.log1p(gNorm));
        const gx = x0 + (fx / gNorm) * xHalf * gScale;
        const gy = y0 + (fy / gNorm) * yHalf * gScale;
        const pTip = project(gx, gy, 0);
        const dx = pTip.sx - pBase.sx;
        const dy = pTip.sy - pBase.sy;
        const len = Math.hypot(dx, dy);
        if (len > 4) {
          const ux = dx / len;
          const uy = dy / len;
          const head = Math.min(9, len * 0.35);
          ctx.strokeStyle = '#E11D48';
          ctx.fillStyle = '#E11D48';
          ctx.lineWidth = 2.4;
          ctx.beginPath();
          ctx.moveTo(pBase.sx, pBase.sy);
          ctx.lineTo(pTip.sx, pTip.sy);
          ctx.stroke();

          ctx.beginPath();
          ctx.moveTo(pTip.sx, pTip.sy);
          ctx.lineTo(pTip.sx - ux * head - uy * head * 0.45, pTip.sy - uy * head + ux * head * 0.45);
          ctx.lineTo(pTip.sx - ux * head + uy * head * 0.45, pTip.sy - uy * head - ux * head * 0.45);
          ctx.closePath();
          ctx.fill();

          ctx.font = '700 10px Inter, system-ui, sans-serif';
          ctx.fillText('∇f', pTip.sx + 7, pTip.sy - 6);
        }
      }

      // Surface point (x0, y0, z0)
      ctx.fillStyle = '#F97316';
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(pTop.sx, pTop.sy, 5.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }
  }, [
    fn,
    a,
    b,
    yLoFn,
    yHiFn,
    visualMode3D,
    fubiniX0,
    coordSystem,
    polarRMax,
    polarThetaMax,
    gradPoint,
    gradInfo,
    showTangentPlane,
    showPartialCurves,
    orbit,
    zoom,
    size,
  ]);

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

      {/* Top-left legend pill */}
      <div className="pointer-events-none absolute top-2.5 left-2.5 flex items-center gap-2 rounded-full bg-white/88 px-2.5 py-1 text-[10px] font-medium text-slate-600 shadow-sm backdrop-blur-sm">
        <span className="flex items-center gap-1">
          <span className="h-2 w-2 rounded-full bg-[#0D9488]" />
          z ≥ 0
        </span>
        <span className="flex items-center gap-1">
          <span className="h-2 w-2 rounded-full bg-[#E11D48]" />
          z &lt; 0
        </span>
        {visualMode3D === 'fubini' ? (
          <span className="flex items-center gap-1">
            <span className="h-2 w-2 rounded-full bg-[#F97316]" />
            Schnitt A(x₀)
          </span>
        ) : visualMode3D === 'gradient' ? (
          <span className="flex items-center gap-1">
            <span className="h-2 w-2 rounded-full bg-[#E11D48]" />
            ∇f &amp; Tangentialebene
          </span>
        ) : coordSystem === 'polar' ? (
          <span className="flex items-center gap-1">
            <span className="h-2 w-2 rounded-full bg-[#F97316]" />
            dA = r·dr·dφ
          </span>
        ) : (
          <span className="text-slate-400">Ziehen zum Drehen</span>
        )}
      </div>

      {/* Bottom-right Reset View button */}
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
