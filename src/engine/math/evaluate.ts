import type { ExprNode } from './ast';

export interface EvalVars {
  x?: number;
  y?: number;
}

export function evaluateExpr(node: ExprNode, vars: EvalVars = {}): number {
  switch (node.type) {
    case 'number':
      return node.value;
    case 'constant':
      return node.name === 'pi' ? Math.PI : node.name === 'e' ? Math.E : Infinity;
    case 'variable':
      return node.name === 'x' ? (vars.x ?? 0) : (vars.y ?? 0);
    case 'unary': {
      const val = evaluateExpr(node.operand, vars);
      return node.op === '-' ? -val : val;
    }
    case 'deg':
      return (evaluateExpr(node.operand, vars) * Math.PI) / 180;
    case 'binary': {
      const l = evaluateExpr(node.left, vars);
      const r = evaluateExpr(node.right, vars);
      switch (node.op) {
        case '+':
          return l + r;
        case '-':
          return l - r;
        case '*':
          return l * r;
        case '/':
          return l / r;
        case '^':
          return Math.pow(l, r);
      }
      return NaN;
    }
    case 'call': {
      const a = evaluateExpr(node.arg, vars);
      switch (node.fn) {
        case 'sin':
          return Math.sin(a);
        case 'cos':
          return Math.cos(a);
        case 'tan':
          return Math.tan(a);
        case 'asin':
          return Math.asin(a);
        case 'acos':
          return Math.acos(a);
        case 'atan':
          return Math.atan(a);
        case 'sinh':
          return Math.sinh(a);
        case 'cosh':
          return Math.cosh(a);
        case 'tanh':
          return Math.tanh(a);
        case 'ln':
          return Math.log(a);
        case 'log':
          return Math.log10(a);
        case 'exp':
          return Math.exp(a);
        case 'sqrt':
          return Math.sqrt(a);
        case 'abs':
          return Math.abs(a);
      }
      return NaN;
    }
  }
}

export type CompiledFn1D = (x: number) => number;
export type CompiledFn2D = (x: number, y: number) => number;

export function compileExpr2D(node: ExprNode): CompiledFn2D {
  switch (node.type) {
    case 'number': {
      const v = node.value;
      return () => v;
    }
    case 'constant': {
      const v = node.name === 'pi' ? Math.PI : node.name === 'e' ? Math.E : Infinity;
      return () => v;
    }
    case 'variable':
      return node.name === 'x' ? (x) => x : (_x, y) => y;
    case 'unary': {
      const op = compileExpr2D(node.operand);
      return node.op === '-' ? (x, y) => -op(x, y) : op;
    }
    case 'deg': {
      const op = compileExpr2D(node.operand);
      return (x, y) => (op(x, y) * Math.PI) / 180;
    }
    case 'binary': {
      const l = compileExpr2D(node.left);
      const r = compileExpr2D(node.right);
      switch (node.op) {
        case '+':
          return (x, y) => l(x, y) + r(x, y);
        case '-':
          return (x, y) => l(x, y) - r(x, y);
        case '*':
          return (x, y) => l(x, y) * r(x, y);
        case '/':
          return (x, y) => l(x, y) / r(x, y);
        case '^':
          return (x, y) => Math.pow(l(x, y), r(x, y));
      }
      return () => NaN;
    }
    case 'call': {
      const a = compileExpr2D(node.arg);
      switch (node.fn) {
        case 'sin':
          return (x, y) => Math.sin(a(x, y));
        case 'cos':
          return (x, y) => Math.cos(a(x, y));
        case 'tan':
          return (x, y) => Math.tan(a(x, y));
        case 'asin':
          return (x, y) => Math.asin(a(x, y));
        case 'acos':
          return (x, y) => Math.acos(a(x, y));
        case 'atan':
          return (x, y) => Math.atan(a(x, y));
        case 'sinh':
          return (x, y) => Math.sinh(a(x, y));
        case 'cosh':
          return (x, y) => Math.cosh(a(x, y));
        case 'tanh':
          return (x, y) => Math.tanh(a(x, y));
        case 'ln':
          return (x, y) => Math.log(a(x, y));
        case 'log':
          return (x, y) => Math.log10(a(x, y));
        case 'exp':
          return (x, y) => Math.exp(a(x, y));
        case 'sqrt':
          return (x, y) => Math.sqrt(a(x, y));
        case 'abs':
          return (x, y) => Math.abs(a(x, y));
      }
      return () => NaN;
    }
  }
}

export function compileExpr1D(node: ExprNode): CompiledFn1D {
  switch (node.type) {
    case 'number': {
      const v = node.value;
      return () => v;
    }
    case 'constant': {
      const v = node.name === 'pi' ? Math.PI : node.name === 'e' ? Math.E : Infinity;
      return () => v;
    }
    case 'variable':
      return node.name === 'x' ? (x) => x : () => 0;
    case 'unary': {
      const op = compileExpr1D(node.operand);
      return node.op === '-' ? (x) => -op(x) : op;
    }
    case 'deg': {
      const op = compileExpr1D(node.operand);
      return (x) => (op(x) * Math.PI) / 180;
    }
    case 'binary': {
      const l = compileExpr1D(node.left);
      const r = compileExpr1D(node.right);
      switch (node.op) {
        case '+':
          return (x) => l(x) + r(x);
        case '-':
          return (x) => l(x) - r(x);
        case '*':
          return (x) => l(x) * r(x);
        case '/':
          return (x) => l(x) / r(x);
        case '^':
          return (x) => Math.pow(l(x), r(x));
      }
      return () => NaN;
    }
    case 'call': {
      const a = compileExpr1D(node.arg);
      switch (node.fn) {
        case 'sin':
          return (x) => Math.sin(a(x));
        case 'cos':
          return (x) => Math.cos(a(x));
        case 'tan':
          return (x) => Math.tan(a(x));
        case 'asin':
          return (x) => Math.asin(a(x));
        case 'acos':
          return (x) => Math.acos(a(x));
        case 'atan':
          return (x) => Math.atan(a(x));
        case 'sinh':
          return (x) => Math.sinh(a(x));
        case 'cosh':
          return (x) => Math.cosh(a(x));
        case 'tanh':
          return (x) => Math.tanh(a(x));
        case 'ln':
          return (x) => Math.log(a(x));
        case 'log':
          return (x) => Math.log10(a(x));
        case 'exp':
          return (x) => Math.exp(a(x));
        case 'sqrt':
          return (x) => Math.sqrt(a(x));
        case 'abs':
          return (x) => Math.abs(a(x));
      }
      return () => NaN;
    }
  }
}

export function usesTrigOrPi(node: ExprNode): boolean {
  switch (node.type) {
    case 'number':
    case 'variable':
      return false;
    case 'constant':
      return node.name === 'pi';
    case 'unary':
    case 'deg':
      return usesTrigOrPi(node.operand);
    case 'binary':
      return usesTrigOrPi(node.left) || usesTrigOrPi(node.right);
    case 'call':
      if (node.fn === 'sin' || node.fn === 'cos' || node.fn === 'tan') return true;
      return usesTrigOrPi(node.arg);
  }
}

/**
 * Detects a bare numeric degree-like argument (e.g. cos(120), sin(45)) inside sin/cos/tan
 * without ° or pi, so the UI can offer a 1-tap RAD -> degree hint.
 */
export function findLikelyDegreeAngle(node: ExprNode): number | null {
  switch (node.type) {
    case 'number':
    case 'constant':
    case 'variable':
      return null;
    case 'unary':
    case 'deg':
      return findLikelyDegreeAngle(node.operand);
    case 'binary':
      return findLikelyDegreeAngle(node.left) ?? findLikelyDegreeAngle(node.right);
    case 'call': {
      if (node.fn === 'sin' || node.fn === 'cos' || node.fn === 'tan') {
        const arg = node.arg;
        if (arg.type === 'number' && Math.abs(arg.value) >= 15 && Number.isInteger(arg.value)) {
          return arg.value;
        }
        if (
          arg.type === 'unary' &&
          arg.op === '-' &&
          arg.operand.type === 'number' &&
          Math.abs(arg.operand.value) >= 15 &&
          Number.isInteger(arg.operand.value)
        ) {
          return -arg.operand.value;
        }
      }
      return findLikelyDegreeAngle(node.arg);
    }
  }
}
