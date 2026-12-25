import type { ExprNode } from './ast';

function precedence(node: ExprNode): number {
  switch (node.type) {
    case 'number':
    case 'constant':
    case 'variable':
    case 'call':
    case 'deg':
      return 5;
    case 'binary':
      if (node.op === '^') return 4;
      if (node.op === '/') return 3;
      if (node.op === '*') return 2;
      return 1; // + or -
    case 'unary':
      return 3;
  }
}

function wrap(latex: string): string {
  return `\\left(${latex}\\right)`;
}

function formatNumber(n: number): string {
  if (Number.isInteger(n)) return String(n);
  return String(n).replace('.', '{,}');
}

function needsMulDot(left: ExprNode, right: ExprNode): boolean {
  if (right.type === 'number') return true;
  if (left.type === 'number' && right.type === 'binary' && right.op === '^' && right.left.type === 'number') {
    return true;
  }
  return false;
}

export function astToLatex(node: ExprNode): string {
  switch (node.type) {
    case 'number':
      return formatNumber(node.value);
    case 'constant':
      return node.name === 'pi' ? '\\pi' : node.name === 'e' ? 'e' : '\\infty';
    case 'variable':
      return node.name;
    case 'unary': {
      const inner = astToLatex(node.operand);
      const needsParens =
        node.operand.type === 'binary' &&
        (node.operand.op === '+' || node.operand.op === '-');
      return `${node.op}${needsParens ? wrap(inner) : inner}`;
    }
    case 'deg': {
      const inner = astToLatex(node.operand);
      const needsParens =
        node.operand.type === 'binary' &&
        (node.operand.op === '+' || node.operand.op === '-');
      return `${needsParens ? wrap(inner) : inner}^{\\circ}`;
    }
    case 'binary': {
      const { op, left, right } = node;
      if (op === '/') {
        return `\\dfrac{${astToLatex(left)}}{${astToLatex(right)}}`;
      }
      if (op === '^') {
        const leftLatex = astToLatex(left);
        const needBaseParens =
          left.type === 'binary' ||
          left.type === 'unary' ||
          (left.type === 'number' && left.value < 0);
        const base = needBaseParens ? wrap(leftLatex) : leftLatex;
        return `${base}^{${astToLatex(right)}}`;
      }
      if (op === '*') {
        const lp = precedence(left);
        const rp = precedence(right);
        const lStr = lp < 2 ? wrap(astToLatex(left)) : astToLatex(left);
        const rStr =
          rp < 2 || (right.type === 'unary' && right.op === '-')
            ? wrap(astToLatex(right))
            : astToLatex(right);
        return needsMulDot(left, right) ? `${lStr} \\cdot ${rStr}` : `${lStr} \\cdot ${rStr}`;
      }
      // + or -
      const lStr = astToLatex(left);
      const rNeedsParens =
        op === '-' &&
        right.type === 'binary' &&
        (right.op === '+' || right.op === '-');
      const rStr = rNeedsParens ? wrap(astToLatex(right)) : astToLatex(right);
      return `${lStr} ${op} ${rStr}`;
    }
    case 'call': {
      const argLatex = astToLatex(node.arg);
      switch (node.fn) {
        case 'sqrt':
          return `\\sqrt{${argLatex}}`;
        case 'abs':
          return `\\left|${argLatex}\\right|`;
        case 'exp':
          return `e^{${argLatex}}`;
        case 'asin':
          return `\\arcsin\\left(${argLatex}\\right)`;
        case 'acos':
          return `\\arccos\\left(${argLatex}\\right)`;
        case 'atan':
          return `\\arctan\\left(${argLatex}\\right)`;
        case 'ln':
        case 'log':
        case 'sin':
        case 'cos':
        case 'tan':
        case 'sinh':
        case 'cosh':
        case 'tanh':
          return `\\${node.fn}\\left(${argLatex}\\right)`;
      }
    }
  }
}
