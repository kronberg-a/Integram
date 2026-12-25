import type { Lesson } from '@/types/lesson';
import type { TechniqueRadarItem } from '@/types/radar';
import type { VisualMode } from '@/components/lab/IntegralCanvas2D';

export type LabDimension =
  | '2d'
  | 'revolve'
  | '3d'
  | 'matrix'
  | 'stochastik'
  | 'mae'
  | 'complex'
  | 'ode';

export interface LabLaunchConfig {
  dimension: LabDimension;
  integrand: string;
  lower?: string;
  upper?: string;
  yLower?: string;
  yUpper?: string;
  mode?: VisualMode;
  maeSubMode?: 'seq' | 'cont' | 'cobweb';
  complexSubMode?: 'mul' | 'moivre' | 'roots';
  odeExpr?: string;
  nonce: number;
}

/**
 * Reads a balanced `{ ... }` group starting at `startIdx` (pointing at `{`).
 * Returns `{ content, endIdx }` where `endIdx` is the index right after `}`.
 */
function readBraceGroup(str: string, startIdx: number): { content: string; endIdx: number } | null {
  if (str[startIdx] !== '{') return null;
  let depth = 0;
  for (let i = startIdx; i < str.length; i++) {
    if (str[i] === '{') depth++;
    else if (str[i] === '}') {
      depth--;
      if (depth === 0) {
        return { content: str.slice(startIdx + 1, i), endIdx: i + 1 };
      }
    }
  }
  return null;
}

/**
 * Brace-balanced LaTeX -> Lab expression converter.
 */
function latexToExpr(raw: string): string {
  let s = raw
    .replace(/\\left|\\right/g, '')
    .replace(/\\quad.*$/g, '')
    .replace(/\\;\\longleftrightarrow.*$/g, '')
    .replace(/\\,|\\;|\\!|\\:/g, ' ')
    .trim();

  // Iteratively expand \dfrac{A}{B} and \frac{A}{B} with balanced braces
  for (let pass = 0; pass < 8; pass++) {
    const idx = s.search(/\\d?frac\s*\{/);
    if (idx === -1) break;
    const braceStart = s.indexOf('{', idx);
    const numGrp = readBraceGroup(s, braceStart);
    if (!numGrp) break;
    let denStart = numGrp.endIdx;
    while (denStart < s.length && s[denStart] === ' ') denStart++;
    const denGrp = readBraceGroup(s, denStart);
    if (!denGrp) break;

    let numText = numGrp.content.trim();
    // Handle \dfrac{dx}{...} -> 1/(...)
    if (/^d[xtu]$/.test(numText)) numText = '1';
    const replaced = `((${numText})/(${denGrp.content.trim()}))`;
    s = s.slice(0, idx) + replaced + s.slice(denGrp.endIdx);
  }

  // Iteratively expand \sqrt{A} with balanced braces
  for (let pass = 0; pass < 8; pass++) {
    const idx = s.search(/\\sqrt\s*\{/);
    if (idx === -1) break;
    const braceStart = s.indexOf('{', idx);
    const grp = readBraceGroup(s, braceStart);
    if (!grp) break;
    s = s.slice(0, idx) + `sqrt(${grp.content.trim()})` + s.slice(grp.endIdx);
  }

  // Replace LaTeX math commands
  s = s
    .replace(/\\arctan/g, 'atan')
    .replace(/\\arcsin/g, 'asin')
    .replace(/\\arccos/g, 'acos')
    .replace(/\\sinh/g, 'sinh')
    .replace(/\\cosh/g, 'cosh')
    .replace(/\\tanh/g, 'tanh')
    .replace(/\\sin/g, 'sin')
    .replace(/\\cos/g, 'cos')
    .replace(/\\tan/g, 'tan')
    .replace(/\\ln/g, 'ln')
    .replace(/\\log/g, 'log')
    .replace(/\\exp/g, 'exp')
    .replace(/\\pi/g, 'pi')
    .replace(/\\cdot/g, '*')
    .replace(/\{/g, '(')
    .replace(/\}/g, ')')
    .replace(/\s+/g, ' ')
    .trim();

  return s;
}

/**
 * Curated overrides for parametric / special / 2D Technique Radar items so 100% open cleanly.
 */
const RADAR_CURATED_OVERRIDES: Record<string, Omit<LabLaunchConfig, 'nonce'>> = {
  'rad-07': {
    dimension: '2d',
    integrand: '(e^(-x) - e^(-2*x))/x',
    lower: '0.01',
    upper: '5',
    mode: 'area',
  },
  'rad-09': {
    dimension: '2d',
    integrand: '(x^2 - 1)/ln(x)',
    lower: '0.01',
    upper: '0.99',
    mode: 'area',
  },
  'rad-14': {
    dimension: '3d',
    integrand: 'e^(-x^2)',
    lower: '0',
    upper: '1',
    yLower: '0',
    yUpper: 'x',
  },
  'rad-21': {
    dimension: '2d',
    integrand: '(1 - cos(x))/x^2',
    lower: '0.01',
    upper: '6',
    mode: 'area',
  },
  'rad-23': {
    dimension: '2d',
    integrand: 'x * abs(sin(pi*x))',
    lower: '0',
    upper: '4',
    mode: 'area',
  },
  'rad-26': {
    dimension: '2d',
    integrand: 'e^(-x^2) * cos(2*x)',
    lower: '-3',
    upper: '3',
    mode: 'area',
  },
  'rad-27': {
    dimension: '2d',
    integrand: 'x / (1 + x)^3',
    lower: '0',
    upper: '5',
    mode: 'area',
  },
  'rad-29': {
    dimension: '2d',
    integrand: '(1/pi) * x^2',
    lower: '-pi',
    upper: 'pi',
    mode: 'area',
  },
  'rad-30': {
    dimension: '2d',
    integrand: '1 / (x^2 + 1)',
    lower: '-4',
    upper: '4',
    mode: 'area',
  },
};

export function radarItemToLabConfig(item: TechniqueRadarItem): LabLaunchConfig {
  const curated = RADAR_CURATED_OVERRIDES[item.id];
  if (curated) {
    return { ...curated, nonce: Date.now() };
  }

  const tex = item.integralLatex.trim();
  let lower = '0';
  let upper = 'pi';
  let cursor = 0;

  const intIdx = tex.indexOf('\\int');
  if (intIdx !== -1) {
    cursor = intIdx + 4;
    // Parse optional _lower
    if (tex[cursor] === '_') {
      cursor++;
      if (tex[cursor] === '{') {
        const grp = readBraceGroup(tex, cursor);
        if (grp) {
          lower = grp.content.includes('\\infty') ? '-4' : latexToExpr(grp.content);
          cursor = grp.endIdx;
        }
      } else {
        lower = tex[cursor];
        cursor++;
      }
    }
    // Parse optional ^upper
    if (tex[cursor] === '^') {
      cursor++;
      if (tex[cursor] === '{') {
        const grp = readBraceGroup(tex, cursor);
        if (grp) {
          upper = grp.content.includes('\\infty') ? '4' : latexToExpr(grp.content);
          cursor = grp.endIdx;
        }
      } else {
        upper = tex[cursor];
        cursor++;
      }
    }
  }

  let body = tex.slice(cursor).trim();
  body = body.replace(/\\quad.*$/g, '').replace(/\\,?\s*d[xtu]\s*$/i, '').trim();
  const expr = latexToExpr(body);

  return {
    dimension: '2d',
    integrand: expr || 'x*sin(x)',
    lower: lower || '0',
    upper: upper || 'pi',
    mode: 'area',
    nonce: Date.now(),
  };
}

export function lessonToLabConfig(lesson: Lesson): LabLaunchConfig {
  const id = lesson.id.toLowerCase();
  const title = lesson.title.toLowerCase();

  // Lineare Algebra & Matrizen -> Matrix-Labor
  if (
    lesson.courseId === 'linalg' ||
    title.includes('matrix') ||
    title.includes('eigenwert') ||
    title.includes('determinante') ||
    id.includes('gauss-lgs')
  ) {
    return { dimension: 'matrix', integrand: 'x', nonce: Date.now() };
  }

  // Stochastik -> Stochastik-Labor
  if (
    lesson.courseId === 'stochastik' ||
    title.includes('binomial') ||
    title.includes('hypothesen') ||
    title.includes('normalverteilung')
  ) {
    return { dimension: 'stochastik', integrand: 'x', nonce: Date.now() };
  }

  // Komplexe Zahlen -> ℂ-Labor
  if (
    id.includes('complex') ||
    id.includes('moivre') ||
    title.includes('komplex') ||
    title.includes('moivre')
  ) {
    return {
      dimension: 'complex',
      integrand: 'x',
      complexSubMode: id.includes('moivre') ? 'moivre' : 'mul',
      nonce: Date.now(),
    };
  }

  // maE (Mathe*): Folgen, Stetigkeit, Banach-Fixpunkt -> maE-Labor
  if (lesson.courseId === 'mae') {
    const maeSubMode =
      id.includes('continuity') || id.includes('ivt') || title.includes('stetig')
        ? 'cont'
        : id.includes('banach') || id.includes('cauchy')
        ? 'cobweb'
        : 'seq';
    return {
      dimension: 'mae',
      integrand: 'x',
      maeSubMode,
      nonce: Date.now(),
    };
  }

  // Differentialgleichungen -> DGL-Labor
  if (title.includes('differentialgleich') || id.includes('ode') || id.includes('dgl')) {
    return {
      dimension: 'ode',
      integrand: 'y*(1 - y)',
      odeExpr: 'y*(1 - y)',
      nonce: Date.now(),
    };
  }

  if (lesson.courseId === 'calc3' || id.includes('fubini') || title.includes('doppel')) {
    return {
      dimension: '3d',
      integrand: '4 - x^2 - y^2',
      lower: '0',
      upper: '1',
      yLower: '0',
      yUpper: '1',
      nonce: Date.now(),
    };
  }

  if (title.includes('rotation') || title.includes('volumen')) {
    return {
      dimension: 'revolve',
      integrand: 'sqrt(x)',
      lower: '0',
      upper: '4',
      nonce: Date.now(),
    };
  }

  if (
    title.includes('ableit') ||
    title.includes('tangente') ||
    title.includes('kettenregel') ||
    title.includes('produktregel')
  ) {
    return {
      dimension: '2d',
      integrand: 'x*sin(x)',
      lower: '0',
      upper: 'pi',
      mode: 'graph',
      nonce: Date.now(),
    };
  }

  if (id.includes('di') || title.includes('partiell')) {
    return {
      dimension: '2d',
      integrand: 'x*sin(x)',
      lower: '0',
      upper: 'pi',
      mode: 'area',
      nonce: Date.now(),
    };
  }

  if (id.includes('gauss') || title.includes('gauß')) {
    return {
      dimension: '2d',
      integrand: 'e^(-x^2)',
      lower: '-2',
      upper: '2',
      mode: 'area',
      nonce: Date.now(),
    };
  }

  if (title.includes('subst')) {
    return {
      dimension: '2d',
      integrand: '2*x*cos(x^2)',
      lower: '0',
      upper: 'sqrt(pi)',
      mode: 'area',
      nonce: Date.now(),
    };
  }

  if (title.includes('riemann') || title.includes('ober')) {
    return {
      dimension: '2d',
      integrand: 'x^2',
      lower: '0',
      upper: '2',
      mode: 'riemann',
      nonce: Date.now(),
    };
  }

  return {
    dimension: '2d',
    integrand: 'x^2 - 1',
    lower: '-2',
    upper: '2',
    mode: 'area',
    nonce: Date.now(),
  };
}
