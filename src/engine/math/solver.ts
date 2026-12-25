import type { ExprNode, MathFunctionName } from './ast';
import { compileExpr1D, evaluateExpr } from './evaluate';
import { astToLatex } from './latex';
import { formatDecimalDE, matchExactHint } from './integrate';

export type SolverStatus = 'symbolic' | 'non-elementary' | 'numeric-only';

export interface SolutionStep {
  title: string;
  explanation?: string;
  latex: string;
}

export interface SolveResult {
  status: SolverStatus;
  techniqueLabel: string;
  antiderivative?: ExprNode;
  antiderivativeLatex?: string;
  steps: SolutionStep[];
}

// ── AST Constructors ────────────────────────────────────────────────────
const num = (value: number): ExprNode => ({ type: 'number', value });
const variable = (name: 'x' | 'y'): ExprNode => ({ type: 'variable', name });
const neg = (operand: ExprNode): ExprNode => ({ type: 'unary', op: '-', operand });
const add = (left: ExprNode, right: ExprNode): ExprNode => ({ type: 'binary', op: '+', left, right });
const sub = (left: ExprNode, right: ExprNode): ExprNode => ({ type: 'binary', op: '-', left, right });
const mul = (left: ExprNode, right: ExprNode): ExprNode => ({ type: 'binary', op: '*', left, right });
const div = (left: ExprNode, right: ExprNode): ExprNode => ({ type: 'binary', op: '/', left, right });
const pow = (left: ExprNode, right: ExprNode): ExprNode => ({ type: 'binary', op: '^', left, right });
const call = (fn: MathFunctionName, arg: ExprNode): ExprNode => ({ type: 'call', fn, arg });

export function dependsOn(node: ExprNode, v: 'x' | 'y'): boolean {
  switch (node.type) {
    case 'number':
    case 'constant':
      return false;
    case 'variable':
      return node.name === v;
    case 'unary':
    case 'deg':
      return dependsOn(node.operand, v);
    case 'binary':
      return dependsOn(node.left, v) || dependsOn(node.right, v);
    case 'call':
      return dependsOn(node.arg, v);
  }
}

export function substituteVar(node: ExprNode, v: 'x' | 'y', replacement: ExprNode): ExprNode {
  switch (node.type) {
    case 'number':
    case 'constant':
      return node;
    case 'variable':
      return node.name === v ? replacement : node;
    case 'unary':
      return { type: 'unary', op: node.op, operand: substituteVar(node.operand, v, replacement) };
    case 'deg':
      return { type: 'deg', operand: substituteVar(node.operand, v, replacement) };
    case 'binary':
      return {
        type: 'binary',
        op: node.op,
        left: substituteVar(node.left, v, replacement),
        right: substituteVar(node.right, v, replacement),
      };
    case 'call':
      return { type: 'call', fn: node.fn, arg: substituteVar(node.arg, v, replacement) };
  }
}

function isZero(n: ExprNode): boolean {
  return n.type === 'number' && Math.abs(n.value) < 1e-12;
}

function isOne(n: ExprNode): boolean {
  return n.type === 'number' && Math.abs(n.value - 1) < 1e-12;
}

function isNegOne(n: ExprNode): boolean {
  return (
    (n.type === 'number' && Math.abs(n.value + 1) < 1e-12) ||
    (n.type === 'unary' && n.op === '-' && isOne(n.operand))
  );
}

function isCleanNumber(n: number): boolean {
  return Number.isFinite(n) && (Number.isInteger(n) || Math.abs(n * 8 - Math.round(n * 8)) < 1e-10);
}

export function simplify(node: ExprNode): ExprNode {
  switch (node.type) {
    case 'number':
      return Math.abs(node.value) < 1e-12 ? num(0) : node;
    case 'constant':
    case 'variable':
      return node;
    case 'deg':
      return { type: 'deg', operand: simplify(node.operand) };
    case 'unary': {
      const op = simplify(node.operand);
      if (node.op === '+') return op;
      if (isZero(op)) return num(0);
      if (op.type === 'number') return num(-op.value);
      if (op.type === 'unary' && op.op === '-') return op.operand;
      if (op.type === 'binary' && op.op === '*' && op.left.type === 'number') {
        return simplify(mul(num(-op.left.value), op.right));
      }
      return neg(op);
    }
    case 'call': {
      const a = simplify(node.arg);
      if (node.fn === 'exp') return simplify(pow({ type: 'constant', name: 'e' }, a));
      return call(node.fn, a);
    }
    case 'binary': {
      const l = simplify(node.left);
      const r = simplify(node.right);

      if (node.op === '+') {
        if (isZero(l)) return r;
        if (isZero(r)) return l;
        if (l.type === 'number' && r.type === 'number' && isCleanNumber(l.value + r.value)) {
          return num(l.value + r.value);
        }
        if (r.type === 'unary' && r.op === '-') return simplify(sub(l, r.operand));
        if (r.type === 'number' && r.value < 0) return simplify(sub(l, num(-r.value)));
        return add(l, r);
      }

      if (node.op === '-') {
        if (isZero(r)) return l;
        if (isZero(l)) return simplify(neg(r));
        if (l.type === 'number' && r.type === 'number' && isCleanNumber(l.value - r.value)) {
          return num(l.value - r.value);
        }
        if (r.type === 'unary' && r.op === '-') return simplify(add(l, r.operand));
        if (r.type === 'number' && r.value < 0) return simplify(add(l, num(-r.value)));
        return sub(l, r);
      }

      if (node.op === '*') {
        if (isZero(l) || isZero(r)) return num(0);
        if (isOne(l)) return r;
        if (isOne(r)) return l;
        if (isNegOne(l)) return simplify(neg(r));
        if (isNegOne(r)) return simplify(neg(l));
        if (l.type === 'number' && r.type === 'number' && isCleanNumber(l.value * r.value)) {
          return num(l.value * r.value);
        }
        if (l.type === 'unary' && l.op === '-' && r.type === 'unary' && r.op === '-') {
          return simplify(mul(l.operand, r.operand));
        }
        if (l.type === 'unary' && l.op === '-') {
          return simplify(neg(mul(l.operand, r)));
        }
        if (r.type === 'unary' && r.op === '-') {
          return simplify(neg(mul(l, r.operand)));
        }
        // Pull division out of multiplication: a * (b / c) -> (a * b) / c, (a / c) * b -> (a * b) / c
        if (r.type === 'binary' && r.op === '/') {
          return simplify(div(mul(l, r.left), r.right));
        }
        if (l.type === 'binary' && l.op === '/') {
          return simplify(div(mul(l.left, r), l.right));
        }
        // Combine like variable powers: x * x -> x^2, x * x^n -> x^(n+1), x^m * x^n -> x^(m+n)
        if (l.type === 'variable' && r.type === 'variable' && l.name === r.name) {
          return pow(l, num(2));
        }
        if (l.type === 'variable' && r.type === 'binary' && r.op === '^' && r.left.type === 'variable' && r.left.name === l.name) {
          return simplify(pow(l, add(num(1), r.right)));
        }
        if (r.type === 'variable' && l.type === 'binary' && l.op === '^' && l.left.type === 'variable' && l.left.name === r.name) {
          return simplify(pow(r, add(l.right, num(1))));
        }
        if (
          l.type === 'binary' && l.op === '^' && l.left.type === 'variable' &&
          r.type === 'binary' && r.op === '^' && r.left.type === 'variable' &&
          l.left.name === r.left.name
        ) {
          return simplify(pow(l.left, add(l.right, r.right)));
        }
        if (l.type === 'number' && r.type === 'binary' && r.op === '*' && r.left.type === 'number') {
          if (isCleanNumber(l.value * r.left.value)) {
            return simplify(mul(num(l.value * r.left.value), r.right));
          }
        }
        if (r.type === 'number' && l.type !== 'number') {
          return simplify(mul(r, l));
        }
        return mul(l, r);
      }

      if (node.op === '/') {
        if (isZero(l)) return num(0);
        if (isOne(r)) return l;
        if (isNegOne(r)) return simplify(neg(l));
        // Flatten nested division: (a / b) / c -> a / (b * c)
        if (l.type === 'binary' && l.op === '/') {
          return simplify(div(l.left, mul(l.right, r)));
        }
        // Cancel common constant factor in (c1 * rest) / c2
        if (l.type === 'binary' && l.op === '*' && l.left.type === 'number' && r.type === 'number' && r.value !== 0) {
          if (Number.isInteger(l.left.value) && Number.isInteger(r.value)) {
            const g = gcd(Math.abs(l.left.value), Math.abs(r.value));
            if (g > 1) {
              return simplify(div(mul(num(l.left.value / g), l.right), num(r.value / g)));
            }
          }
        }
        if (l.type === 'number' && r.type === 'number' && r.value !== 0) {
          if (Number.isInteger(l.value / r.value)) return num(l.value / r.value);
          // Reduce simple integer fractions
          if (Number.isInteger(l.value) && Number.isInteger(r.value)) {
            const g = gcd(Math.abs(l.value), Math.abs(r.value));
            const s = r.value < 0 ? -1 : 1;
            const p = (l.value / g) * s;
            const q = (r.value / g) * s;
            if (q === 1) return num(p);
            return p < 0 ? neg(div(num(-p), num(q))) : div(num(p), num(q));
          }
        }
        if (l.type === 'unary' && l.op === '-') {
          return simplify(neg(div(l.operand, r)));
        }
        if (r.type === 'unary' && r.op === '-') {
          return simplify(neg(div(l, r.operand)));
        }
        return div(l, r);
      }

      if (node.op === '^') {
        if (isZero(r)) return num(1);
        if (isOne(r)) return l;
        if (isZero(l)) return num(0);
        if (isOne(l)) return num(1);
        // (sqrt(u))^2 -> u
        if (l.type === 'call' && l.fn === 'sqrt' && r.type === 'number' && Math.abs(r.value - 2) < 1e-10) {
          return l.arg;
        }
        if (l.type === 'number' && r.type === 'number' && Number.isInteger(r.value) && r.value >= 0 && r.value <= 6) {
          const val = Math.pow(l.value, r.value);
          if (isCleanNumber(val)) return num(val);
        }
        return pow(l, r);
      }

      return node;
    }
  }
}

function gcd(a: number, b: number): number {
  let x = Math.round(a);
  let y = Math.round(b);
  while (y !== 0) {
    const t = x % y;
    x = y;
    y = t;
  }
  return x || 1;
}

export function differentiate(node: ExprNode, v: 'x' | 'y'): ExprNode {
  if (!dependsOn(node, v)) return num(0);

  switch (node.type) {
    case 'number':
    case 'constant':
      return num(0);
    case 'variable':
      return node.name === v ? num(1) : num(0);
    case 'unary':
      return simplify(neg(differentiate(node.operand, v)));
    case 'deg':
      return simplify(mul(div({ type: 'constant', name: 'pi' }, num(180)), differentiate(node.operand, v)));
    case 'binary': {
      const { op, left, right } = node;
      const dl = differentiate(left, v);
      const dr = differentiate(right, v);
      if (op === '+') return simplify(add(dl, dr));
      if (op === '-') return simplify(sub(dl, dr));
      if (op === '*') return simplify(add(mul(dl, right), mul(left, dr)));
      if (op === '/') return simplify(div(sub(mul(dl, right), mul(left, dr)), pow(right, num(2))));
      if (op === '^') {
        if (!dependsOn(right, v)) {
          return simplify(mul(mul(right, pow(left, simplify(sub(right, num(1))))), dl));
        }
        if (!dependsOn(left, v)) {
          if (left.type === 'constant' && left.name === 'e') {
            return simplify(mul(node, dr));
          }
          return simplify(mul(mul(node, call('ln', left)), dr));
        }
        // General f(x)^g(x)
        return simplify(
          mul(node, add(mul(dr, call('ln', left)), mul(right, div(dl, left))))
        );
      }
      return num(0);
    }
    case 'call': {
      const u = node.arg;
      const du = differentiate(u, v);
      switch (node.fn) {
        case 'sin':
          return simplify(mul(call('cos', u), du));
        case 'cos':
          return simplify(mul(neg(call('sin', u)), du));
        case 'tan':
          return simplify(div(du, pow(call('cos', u), num(2))));
        case 'ln':
          return simplify(div(du, u));
        case 'exp':
          return simplify(mul(node, du));
        case 'sqrt':
          return simplify(div(du, mul(num(2), call('sqrt', u))));
        case 'atan':
          return simplify(div(du, add(num(1), pow(u, num(2)))));
        case 'asin':
          return simplify(div(du, call('sqrt', sub(num(1), pow(u, num(2))))));
        case 'sinh':
          return simplify(mul(call('cosh', u), du));
        case 'cosh':
          return simplify(mul(call('sinh', u), du));
        default:
          return num(0);
      }
    }
  }
}

// ── Helper: Extract linear form k*v + d ─────────────────────────────────
function matchLinear(node: ExprNode, v: 'x' | 'y'): { k: ExprNode; d: ExprNode } | null {
  const s = simplify(node);
  if (!dependsOn(s, v)) return { k: num(0), d: s };
  if (s.type === 'variable' && s.name === v) return { k: num(1), d: num(0) };
  if (s.type === 'unary' && s.op === '-') {
    const inner = matchLinear(s.operand, v);
    if (!inner) return null;
    return { k: simplify(neg(inner.k)), d: simplify(neg(inner.d)) };
  }
  if (s.type === 'binary') {
    if (s.op === '+') {
      const l = matchLinear(s.left, v);
      const r = matchLinear(s.right, v);
      if (l && r) return { k: simplify(add(l.k, r.k)), d: simplify(add(l.d, r.d)) };
    }
    if (s.op === '-') {
      const l = matchLinear(s.left, v);
      const r = matchLinear(s.right, v);
      if (l && r) return { k: simplify(sub(l.k, r.k)), d: simplify(sub(l.d, r.d)) };
    }
    if (s.op === '*') {
      if (!dependsOn(s.left, v)) {
        const r = matchLinear(s.right, v);
        if (r) return { k: simplify(mul(s.left, r.k)), d: simplify(mul(s.left, r.d)) };
      }
      if (!dependsOn(s.right, v)) {
        const l = matchLinear(s.left, v);
        if (l) return { k: simplify(mul(s.right, l.k)), d: simplify(mul(s.right, l.d)) };
      }
    }
    if (s.op === '/' && !dependsOn(s.right, v)) {
      const l = matchLinear(s.left, v);
      if (l) return { k: simplify(div(l.k, s.right)), d: simplify(div(l.d, s.right)) };
    }
  }
  return null;
}

// ── Helper: Extract constant factor from product/quotient ───────────────
function splitConstFactor(node: ExprNode, v: 'x' | 'y'): { coeff: ExprNode; rest: ExprNode } {
  const s = simplify(node);
  if (!dependsOn(s, v)) return { coeff: s, rest: num(1) };
  if (s.type === 'unary' && s.op === '-') {
    const inner = splitConstFactor(s.operand, v);
    return { coeff: simplify(neg(inner.coeff)), rest: inner.rest };
  }
  if (s.type === 'binary' && s.op === '*') {
    const l = splitConstFactor(s.left, v);
    const r = splitConstFactor(s.right, v);
    return { coeff: simplify(mul(l.coeff, r.coeff)), rest: simplify(mul(l.rest, r.rest)) };
  }
  if (s.type === 'binary' && s.op === '/' && !dependsOn(s.right, v)) {
    const l = splitConstFactor(s.left, v);
    return { coeff: simplify(div(l.coeff, s.right)), rest: l.rest };
  }
  return { coeff: num(1), rest: s };
}

// ── Helper: Detect famous non-elementary integrands ─────────────────────
function detectNonElementary(node: ExprNode, v: 'x' | 'y'): string | null {
  const s = simplify(node);
  // e^(±x^2) or e^(-(x^2+y^2))
  if (s.type === 'binary' && s.op === '^' && s.left.type === 'constant' && s.left.name === 'e') {
    const exp = s.right;
    if (dependsOn(exp, v) && !matchLinear(exp, v)) {
      return 'Gaußsches / nicht-elementares Exponentialintegral (keine elementare Stammfunktion)';
    }
  }
  if (s.type === 'call' && s.fn === 'exp' && dependsOn(s.arg, v) && !matchLinear(s.arg, v)) {
    return 'Gaußsches / nicht-elementares Exponentialintegral (keine elementare Stammfunktion)';
  }
  // sin(x)/x, cos(x)/x, e^x/x, 1/ln(x)
  if (s.type === 'binary' && s.op === '/') {
    if (
      s.right.type === 'variable' &&
      s.right.name === v &&
      s.left.type === 'call' &&
      (s.left.fn === 'sin' || s.left.fn === 'cos') &&
      s.left.arg.type === 'variable' &&
      s.left.arg.name === v
    ) {
      return 'Sinus-/Cosinus-Integral (Si/Ci) — keine elementare Stammfunktion';
    }
    if (
      !dependsOn(s.left, v) &&
      s.right.type === 'call' &&
      s.right.fn === 'ln' &&
      s.right.arg.type === 'variable' &&
      s.right.arg.name === v
    ) {
      return 'Logarithmisches Integral li(x) — keine elementare Stammfunktion';
    }
  }
  // sin(x^2), cos(x^2) (Fresnel)
  if (
    s.type === 'call' &&
    (s.fn === 'sin' || s.fn === 'cos') &&
    s.arg.type === 'binary' &&
    s.arg.op === '^' &&
    s.arg.left.type === 'variable' &&
    s.arg.left.name === v &&
    s.arg.right.type === 'number' &&
    s.arg.right.value >= 2
  ) {
    return 'Fresnel-Integral — keine elementare Stammfunktion';
  }
  return null;
}

// ── Numerical Ratio Check: is f(x) / g(x) constant c? ───────────────────
function constantRatio1D(f: ExprNode, g: ExprNode, v: 'x' | 'y'): number | null {
  if (v !== 'x' && dependsOn(f, 'x')) return null;
  if (v === 'x' && (dependsOn(f, 'y') || dependsOn(g, 'y'))) return null;
  const fnF = compileExpr1D(f);
  const fnG = compileExpr1D(g);
  const testPts = [0.37, 0.83, 1.41, 2.13, -0.61];
  let ratio: number | null = null;
  for (const t of testPts) {
    const fv = fnF(t);
    const gv = fnG(t);
    if (!Number.isFinite(fv) || !Number.isFinite(gv) || Math.abs(gv) < 1e-8) continue;
    const r = fv / gv;
    if (ratio === null) ratio = r;
    else if (Math.abs(r - ratio) > 1e-5 * Math.max(1, Math.abs(ratio))) return null;
  }
  if (ratio === null || !Number.isFinite(ratio)) return null;
  return ratio;
}

function numberToCleanNode(val: number): ExprNode | null {
  if (Math.abs(val - Math.round(val)) < 1e-6) return num(Math.round(val));
  for (let q = 2; q <= 12; q++) {
    const p = Math.round(val * q);
    if (Math.abs(val - p / q) < 1e-6) {
      return simplify(div(num(p), num(q)));
    }
  }
  return null;
}

// ── Core Recursive Symbolic Integrator ──────────────────────────────────
interface InternalIntResult {
  expr: ExprNode;
  technique: string;
  steps: SolutionStep[];
}

function integrateBasicOfVar(
  node: ExprNode,
  v: 'x' | 'y',
  depth = 0
): InternalIntResult | null {
  if (depth > 6) return null;
  const s = simplify(node);

  // 1. Constant w.r.t. v
  if (!dependsOn(s, v)) {
    const res = simplify(mul(s, variable(v)));
    return {
      expr: res,
      technique: 'Konstantenregel',
      steps: [
        {
          title: 'Konstantenregel',
          latex: `\\int ${astToLatex(s)}\\,d${v} = ${astToLatex(res)}`,
        },
      ],
    };
  }

  // 2. Variable v itself
  if (s.type === 'variable' && s.name === v) {
    const res = div(pow(variable(v), num(2)), num(2));
    return {
      expr: res,
      technique: 'Potenzregel',
      steps: [
        {
          title: 'Potenzregel',
          latex: `\\int ${v}\\,d${v} = ${astToLatex(res)}`,
        },
      ],
    };
  }

  // 3. Linearity: Sum / Difference
  if (s.type === 'binary' && (s.op === '+' || s.op === '-')) {
    const leftInt = integrateBasicOfVar(s.left, v, depth + 1);
    const rightInt = integrateBasicOfVar(s.right, v, depth + 1);
    if (leftInt && rightInt) {
      const combined = simplify(
        s.op === '+' ? add(leftInt.expr, rightInt.expr) : sub(leftInt.expr, rightInt.expr)
      );
      const steps: SolutionStep[] = [];
      if (depth === 0) {
        steps.push({
          title: 'Summenregel (Linearität)',
          explanation: 'Jeden Summanden einzeln integrieren.',
          latex: `\\int \\left(${astToLatex(s)}\\right)\\,d${v} = \\int ${astToLatex(s.left)}\\,d${v} ${s.op} \\int ${astToLatex(s.right)}\\,d${v}`,
        });
        steps.push({
          title: 'Stammfunktionen zusammenfassen',
          latex: `= ${astToLatex(combined)}`,
        });
      }
      return {
        expr: combined,
        technique:
          leftInt.technique === rightInt.technique ? leftInt.technique : 'Linearität & Grundregeln',
        steps,
      };
    }
  }

  // 4. Constant Factor Pull-Out
  const { coeff, rest } = splitConstFactor(s, v);
  if (!isOne(coeff)) {
    const inner = integrateBasicOfVar(rest, v, depth + 1);
    if (inner) {
      const res = simplify(mul(coeff, inner.expr));
      const steps: SolutionStep[] = [];
      if (depth === 0) {
        steps.push({
          title: 'Faktorregel',
          explanation: `Konstanten Faktor $${astToLatex(coeff)}$ vor das Integral ziehen.`,
          latex: `\\int ${astToLatex(s)}\\,d${v} = ${astToLatex(coeff)} \\cdot \\int ${astToLatex(rest)}\\,d${v}`,
        });
        steps.push(...inner.steps);
        steps.push({
          title: 'Zusammenfassen',
          latex: `= ${astToLatex(res)}`,
        });
      }
      return { expr: res, technique: inner.technique, steps };
    }
  }

  // 5. Power Rule: v^n or (kv+d)^n
  if (s.type === 'binary' && s.op === '^' && !dependsOn(s.right, v)) {
    const lin = matchLinear(s.left, v);
    if (lin && !isZero(lin.k)) {
      const nNode = s.right;
      const isReciprocal = nNode.type === 'number' && Math.abs(nNode.value + 1) < 1e-10;
      const isSimpleVar = isOne(lin.k) && isZero(lin.d);
      if (isReciprocal) {
        const res = simplify(div(call('ln', call('abs', s.left)), lin.k));
        return {
          expr: res,
          technique: isSimpleVar ? 'Logarithmusregel' : 'Lineare Substitution',
          steps: [
            {
              title: isSimpleVar ? 'Stammfunktion von 1/x' : 'Lineare Substitution',
              latex: `\\int ${astToLatex(s)}\\,d${v} = ${astToLatex(res)}`,
            },
          ],
        };
      }
      const nPlus1 = simplify(add(nNode, num(1)));
      const res = simplify(div(pow(s.left, nPlus1), mul(lin.k, nPlus1)));
      return {
        expr: res,
        technique: isSimpleVar ? 'Potenzregel' : 'Lineare Substitution',
        steps: [
          {
            title: isSimpleVar ? 'Potenzregel' : 'Potenzregel + lineare Substitution',
            explanation: isSimpleVar
              ? 'Exponent um 1 erhöhen und durch den neuen Exponenten teilen.'
              : `Innere lineare Funktion $u = ${astToLatex(s.left)}$ mit $u' = ${astToLatex(lin.k)}$.`,
            latex: `\\int ${astToLatex(s)}\\,d${v} = ${astToLatex(res)}`,
          },
        ],
      };
    }
  }

  // 6. Exponential: e^(kv+d) or a^(kv+d)
  if (s.type === 'binary' && s.op === '^' && !dependsOn(s.left, v)) {
    const lin = matchLinear(s.right, v);
    if (lin && !isZero(lin.k)) {
      const isBaseE = s.left.type === 'constant' && s.left.name === 'e';
      const denom = isBaseE ? lin.k : simplify(mul(lin.k, call('ln', s.left)));
      const res = simplify(div(s, denom));
      return {
        expr: res,
        technique: isBaseE ? 'Exponentialregel' : 'Exponentialregel (Basis a)',
        steps: [
          {
            title: 'Exponentialregel',
            latex: `\\int ${astToLatex(s)}\\,d${v} = ${astToLatex(res)}`,
          },
        ],
      };
    }
  }

  // 7. Standard Function Calls with Linear Argument: sin, cos, sqrt, ln, sinh, cosh
  if (s.type === 'call') {
    const lin = matchLinear(s.arg, v);
    if (lin && !isZero(lin.k)) {
      const u = s.arg;
      const isSimple = isOne(lin.k) && isZero(lin.d);
      let antideriv: ExprNode | null = null;
      let ruleName = 'Grundintegral';

      if (s.fn === 'sin') {
        antideriv = simplify(div(neg(call('cos', u)), lin.k));
        ruleName = 'Trigonometrisches Grundintegral';
      } else if (s.fn === 'cos') {
        antideriv = simplify(div(call('sin', u), lin.k));
        ruleName = 'Trigonometrisches Grundintegral';
      } else if (s.fn === 'sinh') {
        antideriv = simplify(div(call('cosh', u), lin.k));
        ruleName = 'Hyperbolisches Grundintegral';
      } else if (s.fn === 'cosh') {
        antideriv = simplify(div(call('sinh', u), lin.k));
        ruleName = 'Hyperbolisches Grundintegral';
      } else if (s.fn === 'sqrt') {
        antideriv = simplify(div(mul(div(num(2), num(3)), pow(u, div(num(3), num(2)))), lin.k));
        ruleName = 'Potenzregel (Wurzel)';
      } else if (s.fn === 'ln') {
        antideriv = simplify(div(sub(mul(u, call('ln', u)), u), lin.k));
        ruleName = 'Partielle Integration (ln)';
      }

      if (antideriv) {
        return {
          expr: antideriv,
          technique: isSimple ? ruleName : 'Lineare Substitution',
          steps: [
            {
              title: isSimple ? ruleName : `${ruleName} (lineare Substitution)`,
              explanation: isSimple
                ? undefined
                : `Lineare innere Funktion $u = ${astToLatex(u)}$ liefert Faktor $\\dfrac{1}{${astToLatex(lin.k)}}$.`,
              latex: `\\int ${astToLatex(s)}\\,d${v} = ${astToLatex(antideriv)}`,
            },
          ],
        };
      }
    }
  }

  // 8. Rational patterns: 1/(kv+d), 1/(a^2 + v^2), 1/v^n
  if (s.type === 'binary' && s.op === '/' && !dependsOn(s.left, v)) {
    const lin = matchLinear(s.right, v);
    if (lin && !isZero(lin.k)) {
      const res = simplify(mul(div(s.left, lin.k), call('ln', call('abs', s.right))));
      return {
        expr: res,
        technique: 'Logarithmusregel',
        steps: [
          {
            title: 'Logarithmusregel',
            latex: `\\int ${astToLatex(s)}\\,d${v} = ${astToLatex(res)}`,
          },
        ],
      };
    }

    // 1 / (c + v^2) -> (1/sqrt(c)) * arctan(v / sqrt(c))
    if (s.right.type === 'binary' && s.right.op === '+') {
      const tryArctan = (constTerm: ExprNode, varSqTerm: ExprNode): InternalIntResult | null => {
        if (
          !dependsOn(constTerm, v) &&
          varSqTerm.type === 'binary' &&
          varSqTerm.op === '^' &&
          varSqTerm.left.type === 'variable' &&
          varSqTerm.left.name === v &&
          varSqTerm.right.type === 'number' &&
          varSqTerm.right.value === 2
        ) {
          const cVal = !dependsOn(constTerm, 'x') && !dependsOn(constTerm, 'y') ? evaluateExpr(constTerm) : NaN;
          if (Number.isFinite(cVal) && cVal > 0) {
            const aNode = isOne(constTerm)
              ? num(1)
              : Number.isInteger(Math.sqrt(cVal))
              ? num(Math.sqrt(cVal))
              : call('sqrt', constTerm);
            const arg = isOne(aNode) ? variable(v) : div(variable(v), aNode);
            const res = simplify(mul(div(s.left, aNode), call('atan', arg)));
            return {
              expr: res,
              technique: 'Arctan-Grundintegral',
              steps: [
                {
                  title: 'Arctan-Grundintegral',
                  explanation: 'Standardform ∫ 1/(a² + x²) dx = (1/a) · arctan(x/a).',
                  latex: `\\int ${astToLatex(s)}\\,d${v} = ${astToLatex(res)}`,
                },
              ],
            };
          }
        }
        return null;
      };
      const hit = tryArctan(s.right.left, s.right.right) ?? tryArctan(s.right.right, s.right.left);
      if (hit) return hit;
    }

    // 1 / v^n -> v^(-n)
    if (
      s.right.type === 'binary' &&
      s.right.op === '^' &&
      !dependsOn(s.right.right, v) &&
      matchLinear(s.right.left, v)
    ) {
      return integrateBasicOfVar(
        simplify(mul(s.left, pow(s.right.left, neg(s.right.right)))),
        v,
        depth + 1
      );
    }
  }

  // 9. Integration by Parts (LIATE): polynomial(deg 1-2) * sin/cos/e^(kx) OR x^n * ln(x)
  if (s.type === 'binary' && s.op === '*') {
    const ibpHit = tryIntegrationByParts(s.left, s.right, v, depth) ??
      tryIntegrationByParts(s.right, s.left, v, depth);
    if (ibpHit) return ibpHit;
  }

  // 10. Automatic u-Substitution (for 1D x expressions)
  if (v === 'x' && depth <= 2) {
    const uSubHit = tryUSubstitution(s);
    if (uSubHit) return uSubHit;
  }

  return null;
}

function matchPolynomialPower(node: ExprNode, v: 'x' | 'y'): number | null {
  if (node.type === 'variable' && node.name === v) return 1;
  if (
    node.type === 'binary' &&
    node.op === '^' &&
    node.left.type === 'variable' &&
    node.left.name === v &&
    node.right.type === 'number' &&
    Number.isInteger(node.right.value) &&
    node.right.value >= 1 &&
    node.right.value <= 2
  ) {
    return node.right.value;
  }
  return null;
}

function tryIntegrationByParts(
  uCand: ExprNode,
  dvCand: ExprNode,
  v: 'x' | 'y',
  depth: number
): InternalIntResult | null {
  if (depth > 2) return null;

  // Case A: u = x or x^2, dv = sin/cos/e^(kx)
  const polyDeg = matchPolynomialPower(uCand, v);
  const dvIsTrigOrExp =
    (dvCand.type === 'call' && (dvCand.fn === 'sin' || dvCand.fn === 'cos')) ||
    (dvCand.type === 'binary' && dvCand.op === '^' && dvCand.left.type === 'constant' && dvCand.left.name === 'e');

  if (polyDeg !== null && dvIsTrigOrExp) {
    const vInt = integrateBasicOfVar(dvCand, v, depth + 1);
    if (!vInt) return null;
    const du = differentiate(uCand, v);
    const uv = simplify(mul(uCand, vInt.expr));
    const remIntegrand = simplify(mul(du, vInt.expr));
    const remInt = integrateBasicOfVar(remIntegrand, v, depth + 1);
    if (!remInt) return null;

    const total = simplify(sub(uv, remInt.expr));
    const steps: SolutionStep[] = [
      {
        title: 'Partielle Integration (LIATE / DI-Methode)',
        explanation: `Wähle $u = ${astToLatex(uCand)}$ (wird abgeleitet) und $v' = ${astToLatex(dvCand)}$ (wird integriert).`,
        latex: `u = ${astToLatex(uCand)} \\implies u' = ${astToLatex(du)}, \\qquad v' = ${astToLatex(dvCand)} \\implies v = ${astToLatex(vInt.expr)}`,
      },
      {
        title: 'Formel ∫ u·v′ = u·v − ∫ u′·v anwenden',
        latex: `\\int ${astToLatex(mul(uCand, dvCand))}\\,d${v} = ${astToLatex(uv)} - \\int ${astToLatex(remIntegrand)}\\,d${v}`,
      },
      {
        title: 'Restintegral auswerten',
        latex: `= ${astToLatex(total)}`,
      },
    ];
    return { expr: total, technique: 'Partielle Integration', steps };
  }

  // Case B: u = ln(x), dv = x^n
  if (
    uCand.type === 'call' &&
    uCand.fn === 'ln' &&
    uCand.arg.type === 'variable' &&
    uCand.arg.name === v &&
    matchPolynomialPower(dvCand, v) !== null
  ) {
    const vInt = integrateBasicOfVar(dvCand, v, depth + 1);
    if (!vInt) return null;
    const du = div(num(1), variable(v));
    const uv = simplify(mul(uCand, vInt.expr));
    const remIntegrand = simplify(div(vInt.expr, variable(v)));
    const remInt = integrateBasicOfVar(remIntegrand, v, depth + 1);
    if (!remInt) return null;

    const total = simplify(sub(uv, remInt.expr));
    return {
      expr: total,
      technique: 'Partielle Integration',
      steps: [
        {
          title: 'Partielle Integration (LIATE: ln zuerst)',
          latex: `u = \\ln(${v}) \\implies u' = ${astToLatex(du)}, \\qquad v' = ${astToLatex(dvCand)} \\implies v = ${astToLatex(vInt.expr)}`,
        },
        {
          title: 'Produktformel & Restintegral',
          latex: `\\int ${astToLatex(mul(uCand, dvCand))}\\,d${v} = ${astToLatex(total)}`,
        },
      ],
    };
  }

  return null;
}

function collectSubCandidates(node: ExprNode, out: ExprNode[]): void {
  switch (node.type) {
    case 'call':
      if (dependsOn(node.arg, 'x') && !(node.arg.type === 'variable' && node.arg.name === 'x')) {
        out.push(node.arg);
      }
      if (node.fn === 'sin' || node.fn === 'cos' || node.fn === 'ln') {
        out.push(node);
      }
      collectSubCandidates(node.arg, out);
      break;
    case 'binary':
      if (node.op === '^') {
        if (node.left.type === 'constant' && node.left.name === 'e' && dependsOn(node.right, 'x')) {
          out.push(node.right);
        } else if (dependsOn(node.left, 'x') && !(node.left.type === 'variable' && node.left.name === 'x')) {
          out.push(node.left);
        }
      }
      if (node.op === '/' && dependsOn(node.right, 'x')) {
        out.push(node.right);
      }
      collectSubCandidates(node.left, out);
      collectSubCandidates(node.right, out);
      break;
    case 'unary':
      collectSubCandidates(node.operand, out);
      break;
    default:
      break;
  }
}

function tryUSubstitution(node: ExprNode): InternalIntResult | null {
  const candidates: ExprNode[] = [];
  collectSubCandidates(node, candidates);

  for (const u of candidates) {
    const du = differentiate(u, 'x');
    if (isZero(du)) continue;

    // Test 1: f(x) = c * u'(x) / u(x) -> c * ln|u(x)|
    const ratioLn = constantRatio1D(node, div(du, u), 'x');
    if (ratioLn !== null && Math.abs(ratioLn) > 1e-8) {
      const cNode = numberToCleanNode(ratioLn);
      if (cNode) {
        const res = simplify(mul(cNode, call('ln', call('abs', u))));
        return {
          expr: res,
          technique: 'u-Substitution',
          steps: [
            {
              title: 'Substitution erkennen (u′/u-Muster)',
              explanation: `Setze $u = ${astToLatex(u)}$ mit $du = (${astToLatex(du)})\\,dx$.`,
              latex: `u = ${astToLatex(u)} \\implies du = \\left(${astToLatex(du)}\\right) dx`,
            },
            {
              title: 'In u integrieren & rücksubstituieren',
              latex: `\\int ${astToLatex(node)}\\,dx = ${astToLatex(res)}`,
            },
          ],
        };
      }
    }

    // Test 2: f(x) = c * g(u) * u'(x) for standard outer g
    const outerTests: Array<{
      g: ExprNode;
      G: ExprNode;
      label: string;
    }> = [
      { g: u, G: div(pow(u, num(2)), num(2)), label: 'u' },
      { g: pow(u, num(2)), G: div(pow(u, num(3)), num(3)), label: 'u^2' },
      { g: pow({ type: 'constant', name: 'e' }, u), G: pow({ type: 'constant', name: 'e' }, u), label: 'e^u' },
      { g: call('sin', u), G: neg(call('cos', u)), label: '\\sin(u)' },
      { g: call('cos', u), G: call('sin', u), label: '\\cos(u)' },
      { g: call('sqrt', u), G: mul(div(num(2), num(3)), pow(u, div(num(3), num(2)))), label: '\\sqrt{u}' },
    ];

    for (const test of outerTests) {
      const ratio = constantRatio1D(node, mul(test.g, du), 'x');
      if (ratio !== null && Math.abs(ratio) > 1e-8) {
        const cNode = numberToCleanNode(ratio);
        if (cNode) {
          const res = simplify(mul(cNode, test.G));
          return {
            expr: res,
            technique: 'u-Substitution',
            steps: [
              {
                title: 'u-Substitution ansetzen',
                explanation: 'Die innere Ableitung u′(x) taucht als Faktor im Integranden auf.',
                latex: `u = ${astToLatex(u)} \\implies du = \\left(${astToLatex(du)}\\right) dx`,
              },
              {
                title: 'Integral in u umschreiben & lösen',
                latex: `\\int ${astToLatex(node)}\\,dx = ${isOne(cNode) ? '' : `${astToLatex(cNode)} \\cdot `}\\int ${test.label}\\,du = ${astToLatex(res)}`,
              },
            ],
          };
        }
      }
    }
  }

  return null;
}

// ── Self-Verification Guard: Verify d/dx F(x) == f(x) numerically ───────
function verifyAntiderivative1D(f: ExprNode, F: ExprNode, a: number, b: number): boolean {
  if (dependsOn(f, 'y') || dependsOn(F, 'y')) return true;
  const fn = compileExpr1D(f);
  const Fn = compileExpr1D(F);
  const lo = Math.min(a, b);
  const hi = Math.max(a, b);
  const span = Math.max(1, hi - lo);
  const h = 1e-6;
  let checked = 0;

  for (let i = 1; i <= 5; i++) {
    const x = lo + (i / 6) * span;
    const fx = fn(x);
    const numDeriv = (Fn(x + h) - Fn(x - h)) / (2 * h);
    if (!Number.isFinite(fx) || !Number.isFinite(numDeriv)) continue;
    checked++;
    if (Math.abs(numDeriv - fx) > 1e-3 * Math.max(1, Math.abs(fx))) {
      return false;
    }
  }
  return checked > 0;
}

// ── Public API: 1D Step-by-Step Solver ──────────────────────────────────
export function solveIntegral1D(
  integrand: ExprNode,
  lowerAst: ExprNode,
  upperAst: ExprNode,
  aVal: number,
  bVal: number,
  numericValue: number | null,
  hasDiscontinuity: boolean
): SolveResult {
  if (hasDiscontinuity) {
    return {
      status: 'numeric-only',
      techniqueLabel: 'Uneigentliches Integral',
      steps: [
        {
          title: 'Definitionsbereich prüfen',
          explanation: 'Im Integrationsintervall liegt eine Polstelle oder Definitionslücke vor.',
          latex: `\\int_{${astToLatex(lowerAst)}}^{${astToLatex(upperAst)}} ${astToLatex(integrand)}\\,dx`,
        },
      ],
    };
  }

  // Check famous non-elementary integrands first
  const nonElem = detectNonElementary(integrand, 'x');
  if (nonElem) {
    const exactHint = numericValue !== null ? matchExactHint(numericValue) : null;
    return {
      status: 'non-elementary',
      techniqueLabel: 'Numerisch (Gauß–Legendre)',
      steps: [
        {
          title: 'Keine elementare Stammfunktion',
          explanation: nonElem,
          latex: `\\int_{${astToLatex(lowerAst)}}^{${astToLatex(upperAst)}} ${astToLatex(integrand)}\\,dx`,
        },
        {
          title: 'Numerische Approximation',
          explanation: 'Das bestimmte Integral wird mit adaptiver 8-Punkt-Gauß–Legendre-Quadratur berechnet.',
          latex:
            numericValue !== null
              ? `\\approx ${formatDecimalDE(numericValue, 5)}${exactHint ? ` \\;(\\approx ${exactHint})` : ''}`
              : '\\text{—}',
        },
      ],
    };
  }

  // Symmetry check for odd functions on [-a, a]
  if (Number.isFinite(aVal) && Number.isFinite(bVal) && Math.abs(aVal + bVal) < 1e-8 && Math.abs(aVal) > 1e-6) {
    const fn = compileExpr1D(integrand);
    let isOdd = true;
    for (let i = 1; i <= 5; i++) {
      const t = (i / 6) * Math.abs(bVal);
      const fp = fn(t);
      const fm = fn(-t);
      if (!Number.isFinite(fp) || !Number.isFinite(fm) || Math.abs(fp + fm) > 1e-5) {
        isOdd = false;
        break;
      }
    }
    if (isOdd) {
      return {
        status: 'symbolic',
        techniqueLabel: 'Symmetrie-Trick',
        steps: [
          {
            title: 'Symmetrisches Intervall erkennen',
            explanation: 'Die Grenzen sind symmetrisch um 0: [−a, a].',
            latex: `\\int_{${astToLatex(lowerAst)}}^{${astToLatex(upperAst)}} ${astToLatex(integrand)}\\,dx`,
          },
          {
            title: 'Punktsymmetrie (ungerade Funktion)',
            explanation: 'Für alle x gilt f(−x) = −f(x). Positive und negative Flächen heben sich exakt auf!',
            latex: `f(-x) = -f(x) \\implies \\int_{${astToLatex(lowerAst)}}^{${astToLatex(upperAst)}} ${astToLatex(integrand)}\\,dx = 0`,
          },
        ],
      };
    }
  }

  // Symbolic integration attempt + numerical self-verification
  const sym = integrateBasicOfVar(integrand, 'x', 0);
  if (sym && verifyAntiderivative1D(integrand, sym.expr, aVal, bVal)) {
    const F = sym.expr;
    const FLaTeX = astToLatex(F);
    const exactHint = numericValue !== null ? matchExactHint(numericValue) : null;

    const steps: SolutionStep[] = [
      ...sym.steps,
      {
        title: 'Hauptsatz der Differential- & Integralrechnung',
        explanation: 'Obere und untere Grenze in die Stammfunktion F(x) einsetzen: F(b) − F(a).',
        latex: `\\left[ ${FLaTeX} \\right]_{${astToLatex(lowerAst)}}^{${astToLatex(upperAst)}} = ${
          exactHint
            ? exactHint
            : numericValue !== null
            ? `\\approx ${formatDecimalDE(numericValue, 5)}`
            : '\\text{—}'
        }`,
      },
    ];

    return {
      status: 'symbolic',
      techniqueLabel: sym.technique,
      antiderivative: F,
      antiderivativeLatex: FLaTeX,
      steps,
    };
  }

  // Honest numerical fallback
  const exactHint = numericValue !== null ? matchExactHint(numericValue) : null;
  return {
    status: 'numeric-only',
    techniqueLabel: 'Numerisch (Gauß–Legendre)',
    steps: [
      {
        title: 'Numerische Integration',
        explanation: 'Dieser Ausdruck liegt außerhalb der eingebauten symbolischen Regeln und wird mit adaptiver Gauß–Legendre-Quadratur exakt angenähert.',
        latex: `\\int_{${astToLatex(lowerAst)}}^{${astToLatex(upperAst)}} ${astToLatex(integrand)}\\,dx \\approx ${
          numericValue !== null ? formatDecimalDE(numericValue, 5) : '\\text{—}'
        }${exactHint ? ` \\;(\\approx ${exactHint})` : ''}`,
      },
    ],
  };
}

// ── Public API: 3D Iterated Fubini Step-by-Step Solver ──────────────────
export function solveDoubleIntegral(
  integrand: ExprNode,
  xLoAst: ExprNode,
  xHiAst: ExprNode,
  yLoAst: ExprNode,
  yHiAst: ExprNode,
  xLoVal: number,
  xHiVal: number,
  numericVolume: number | null,
  hasDiscontinuity: boolean
): SolveResult {
  if (hasDiscontinuity) {
    return {
      status: 'numeric-only',
      techniqueLabel: 'Singularität',
      steps: [
        {
          title: 'Integrationsgebiet prüfen',
          explanation: 'Im Gebiet R liegt eine Polstelle oder Definitionslücke vor.',
          latex: `\\iint_R ${astToLatex(integrand)}\\,dy\\,dx`,
        },
      ],
    };
  }

  const nonElem = detectNonElementary(integrand, 'y') ?? detectNonElementary(integrand, 'x');
  if (nonElem) {
    return {
      status: 'non-elementary',
      techniqueLabel: 'Numerisch (2D-Gauß–Legendre)',
      steps: [
        {
          title: 'Keine elementare Stammfunktion',
          explanation: nonElem,
          latex: `\\int_{${astToLatex(xLoAst)}}^{${astToLatex(xHiAst)}} \\int_{${astToLatex(yLoAst)}}^{${astToLatex(yHiAst)}} ${astToLatex(integrand)}\\,dy\\,dx`,
        },
        {
          title: '2D-Gauß–Legendre-Quadratur',
          latex: numericVolume !== null ? `V \\approx ${formatDecimalDE(numericVolume, 5)}` : 'V = \\text{—}',
        },
      ],
    };
  }

  // Stage 1: Inner integral w.r.t. y (treating x as constant)
  const innerInt = integrateBasicOfVar(integrand, 'y', 0);
  if (innerInt) {
    const Fy = innerInt.expr;
    const Ax = simplify(
      sub(substituteVar(Fy, 'y', yHiAst), substituteVar(Fy, 'y', yLoAst))
    );

    // Stage 2: Outer integral of A(x) w.r.t. x
    const outerInt = integrateBasicOfVar(Ax, 'x', 0);
    if (outerInt && verifyAntiderivative1D(Ax, outerInt.expr, xLoVal, xHiVal)) {
      const exactHint = numericVolume !== null ? matchExactHint(numericVolume) : null;
      return {
        status: 'symbolic',
        techniqueLabel: 'Satz von Fubini',
        antiderivative: outerInt.expr,
        antiderivativeLatex: astToLatex(outerInt.expr),
        steps: [
          {
            title: 'Inneres Integral nach y (x festhalten)',
            explanation: 'Integriere $f(x, y)$ nach $y$ und behandle $x$ wie eine Konstante.',
            latex: `\\int_{${astToLatex(yLoAst)}}^{${astToLatex(yHiAst)}} \\left(${astToLatex(integrand)}\\right) dy = \\left[ ${astToLatex(Fy)} \\right]_{${astToLatex(yLoAst)}}^{${astToLatex(yHiAst)}}`,
          },
          {
            title: 'Schnittfläche A(x) bestimmen',
            explanation: 'Setze die $y$-Grenzen ein — das Ergebnis $A(x)$ ist genau der Fubini-Schnitt!',
            latex: `A(x) = ${astToLatex(Ax)}`,
          },
          {
            title: 'Äußeres Integral nach x lösen',
            explanation: 'Integriere alle Schnittflächen $A(x)$ von $a$ bis $b$ zum Gesamtvolumen.',
            latex: `V = \\int_{${astToLatex(xLoAst)}}^{${astToLatex(xHiAst)}} \\left(${astToLatex(Ax)}\\right) dx = \\left[ ${astToLatex(outerInt.expr)} \\right]_{${astToLatex(xLoAst)}}^{${astToLatex(xHiAst)}} = ${
              exactHint
                ? exactHint
                : numericVolume !== null
                ? `\\approx ${formatDecimalDE(numericVolume, 5)}`
                : '\\text{—}'
            }`,
          },
        ],
      };
    }
  }

  return {
    status: 'numeric-only',
    techniqueLabel: 'Numerisch (2D-Gauß–Legendre)',
    steps: [
      {
        title: 'Numerisches Doppelintegral',
        explanation: 'Berechnet per 2D-Gauß–Legendre-Tensorquadratur über das Gebiet R.',
        latex: `V \\approx ${numericVolume !== null ? formatDecimalDE(numericVolume, 5) : '\\text{—}'}`,
      },
    ],
  };
}
