export const PAL = {
  grid: '#eef0f4',
  axis: '#64748b',
  ink: '#18191c',
  muted: '#64748b',
  blue: '#2563eb',
  blueSoft: 'rgba(37, 99, 235, 0.14)',
  teal: '#0d9488',
  tealSoft: 'rgba(13, 148, 136, 0.16)',
  orange: '#f97316',
  orangeSoft: 'rgba(249, 115, 22, 0.18)',
  rose: '#e11d48',
  roseSoft: 'rgba(225, 29, 72, 0.16)',
  violet: '#4338ca',
  violetSoft: 'rgba(67, 56, 202, 0.14)',
};

export interface CompactAxesOptions {
  xLabel?: string;
  yLabel?: string;
  xTicks?: number[];
  yTicks?: number[];
  padL?: number;
  padR?: number;
  padT?: number;
  padB?: number;
  formatX?: (v: number) => string;
  formatY?: (v: number) => string;
}

export function drawCompactAxes(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  xMin: number,
  xMax: number,
  yMin: number,
  yMax: number,
  opts: CompactAxesOptions = {}
) {
  const padL = opts.padL ?? 32;
  const padR = opts.padR ?? 12;
  const padT = opts.padT ?? 12;
  const padB = opts.padB ?? 22;
  const pw = Math.max(40, w - padL - padR);
  const ph = Math.max(40, h - padT - padB);
  const toX = (x: number) => padL + ((x - xMin) / (xMax - xMin)) * pw;
  const toY = (y: number) => padT + ph - ((y - yMin) / (yMax - yMin)) * ph;

  ctx.save();
  // Subtle grid
  ctx.strokeStyle = PAL.grid;
  ctx.lineWidth = 1;
  if (opts.xTicks && opts.xTicks.length > 0) {
    for (const v of opts.xTicks) {
      const gx = toX(v);
      ctx.beginPath();
      ctx.moveTo(gx, padT);
      ctx.lineTo(gx, padT + ph);
      ctx.stroke();
    }
  } else {
    for (let i = 0; i <= 5; i++) {
      const gx = padL + (pw * i) / 5;
      ctx.beginPath();
      ctx.moveTo(gx, padT);
      ctx.lineTo(gx, padT + ph);
      ctx.stroke();
    }
  }
  if (opts.yTicks && opts.yTicks.length > 0) {
    for (const v of opts.yTicks) {
      const gy = toY(v);
      ctx.beginPath();
      ctx.moveTo(padL, gy);
      ctx.lineTo(padL + pw, gy);
      ctx.stroke();
    }
  } else {
    for (let i = 0; i <= 4; i++) {
      const gy = padT + (ph * i) / 4;
      ctx.beginPath();
      ctx.moveTo(padL, gy);
      ctx.lineTo(padL + pw, gy);
      ctx.stroke();
    }
  }

  // Axes
  ctx.strokeStyle = PAL.axis;
  ctx.lineWidth = 1.4;
  const axisY = yMin <= 0 && yMax >= 0 ? toY(0) : padT + ph;
  const axisX = xMin <= 0 && xMax >= 0 ? toX(0) : padL;

  ctx.beginPath();
  ctx.moveTo(padL, axisY);
  ctx.lineTo(padL + pw, axisY);
  ctx.moveTo(axisX, padT);
  ctx.lineTo(axisX, padT + ph);
  ctx.stroke();

  // Numeric ticks
  ctx.fillStyle = PAL.muted;
  ctx.font = '600 9.5px ui-monospace, SFMono-Regular, monospace';
  if (opts.xTicks) {
    ctx.textAlign = 'center';
    for (const v of opts.xTicks) {
      const gx = toX(v);
      if (gx < padL + 4 || gx > padL + pw - 4) continue;
      ctx.beginPath();
      ctx.moveTo(gx, axisY - 3);
      ctx.lineTo(gx, axisY + 3);
      ctx.stroke();
      const label = opts.formatX ? opts.formatX(v) : String(v).replace('.', ',');
      ctx.fillText(label, gx, Math.min(h - 5, axisY + 13));
    }
  }
  if (opts.yTicks) {
    ctx.textAlign = 'right';
    for (const v of opts.yTicks) {
      const gy = toY(v);
      if (gy < padT + 4 || gy > padT + ph - 4) continue;
      ctx.beginPath();
      ctx.moveTo(axisX - 3, gy);
      ctx.lineTo(axisX + 3, gy);
      ctx.stroke();
      const label = opts.formatY ? opts.formatY(v) : String(v).replace('.', ',');
      ctx.fillText(label, Math.max(padL - 5, axisX - 5), gy + 3);
    }
  }

  // Axis names
  ctx.textAlign = 'right';
  if (opts.xLabel) {
    ctx.fillText(opts.xLabel, padL + pw - 2, Math.max(padT + 10, axisY - 5));
  }
  ctx.textAlign = 'left';
  if (opts.yLabel) {
    ctx.fillText(opts.yLabel, Math.min(w - 28, axisX + 5), padT + 9);
  }
  ctx.restore();

  return { toX, toY, padL, padR, padT, padB, pw, ph, axisX, axisY };
}

/** Crisp vector arrow with filled triangular arrowhead */
export function drawArrow(
  ctx: CanvasRenderingContext2D,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  color: string,
  lineWidth = 2.3,
  headLen = 8
) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy);
  if (len < 2) return;
  const ang = Math.atan2(dy, dx);
  const stopX = x2 - Math.cos(ang) * (headLen * 0.7);
  const stopY = y2 - Math.sin(ang) * (headLen * 0.7);

  ctx.save();
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = lineWidth;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(stopX, stopY);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(x2, y2);
  ctx.lineTo(x2 - headLen * Math.cos(ang - 0.42), y2 - headLen * Math.sin(ang - 0.42));
  ctx.lineTo(x2 - headLen * Math.cos(ang + 0.42), y2 - headLen * Math.sin(ang + 0.42));
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

/** Crisp floating pill badge so text never collides with curves or dashed lines */
export function drawBadge(
  ctx: CanvasRenderingContext2D,
  text: string,
  cx: number,
  cy: number,
  color: string,
  align: 'center' | 'left' | 'right' = 'center'
) {
  ctx.save();
  ctx.font = '700 10px ui-monospace, SFMono-Regular, monospace';
  const tw = ctx.measureText(text).width;
  const padX = 5;
  const bh = 16;
  const bw = tw + padX * 2;
  const x = align === 'left' ? cx : align === 'right' ? cx - bw : cx - bw / 2;
  const y = cy - bh / 2;

  ctx.fillStyle = 'rgba(255, 255, 255, 0.94)';
  ctx.strokeStyle = color;
  ctx.lineWidth = 1.1;
  ctx.beginPath();
  ctx.roundRect(x, y, bw, bh, 5);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = color;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, x + bw / 2, cy + 0.5);
  ctx.restore();
}
