export type MathConstantName = 'pi' | 'e' | 'inf';

export type MathFunctionName =
  | 'sin'
  | 'cos'
  | 'tan'
  | 'asin'
  | 'acos'
  | 'atan'
  | 'sinh'
  | 'cosh'
  | 'tanh'
  | 'ln'
  | 'log'
  | 'exp'
  | 'sqrt'
  | 'abs';

export type BinaryOperator = '+' | '-' | '*' | '/' | '^';

export type ExprNode =
  | { type: 'number'; value: number }
  | { type: 'constant'; name: MathConstantName }
  | { type: 'variable'; name: 'x' | 'y' }
  | { type: 'unary'; op: '+' | '-'; operand: ExprNode }
  | { type: 'deg'; operand: ExprNode }
  | { type: 'binary'; op: BinaryOperator; left: ExprNode; right: ExprNode }
  | { type: 'call'; fn: MathFunctionName; arg: ExprNode };

export interface ParseSuccess {
  ok: true;
  ast: ExprNode;
}

export interface ParseFailure {
  ok: false;
  error: string;
  position?: number;
}

export type ParseResult = ParseSuccess | ParseFailure;

export const MATH_FUNCTIONS = new Set<MathFunctionName>([
  'sin',
  'cos',
  'tan',
  'asin',
  'acos',
  'atan',
  'sinh',
  'cosh',
  'tanh',
  'ln',
  'log',
  'exp',
  'sqrt',
  'abs',
]);

export function isMathFunction(name: string): name is MathFunctionName {
  return MATH_FUNCTIONS.has(name as MathFunctionName);
}
