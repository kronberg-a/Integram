import { isMathFunction, type ExprNode, type ParseResult } from './ast';

type TokenType =
  | 'number'
  | 'ident'
  | 'op'
  | 'deg'
  | 'lparen'
  | 'rparen'
  | 'bar'
  | 'eof';

interface Token {
  type: TokenType;
  value: string;
  pos: number;
}

function normalizeInput(raw: string): string {
  return raw
    .replace(/,/g, '.')
    .replace(/π/g, ' pi ')
    .replace(/∞/g, ' inf ')
    .replace(/√/g, ' sqrt ')
    .replace(/[·×]/g, '*')
    .replace(/[−–—]/g, '-')
    .replace(/÷/g, '/')
    .replace(/²/g, '^2')
    .replace(/³/g, '^3')
    .trim();
}

function tokenize(input: string): { ok: true; tokens: Token[] } | { ok: false; error: string; pos: number } {
  const tokens: Token[] = [];
  let i = 0;
  const n = input.length;

  while (i < n) {
    const ch = input[i];

    if (/\s/.test(ch)) {
      i++;
      continue;
    }

    if (/[0-9.]/.test(ch)) {
      const start = i;
      let dotCount = 0;
      while (i < n && /[0-9.]/.test(input[i])) {
        if (input[i] === '.') dotCount++;
        i++;
      }
      const raw = input.slice(start, i);
      if (dotCount > 1 || raw === '.') {
        return { ok: false, error: `Ungültige Zahl „${raw}“`, pos: start };
      }
      tokens.push({ type: 'number', value: raw, pos: start });
      continue;
    }

    if (/[a-zA-Z]/.test(ch)) {
      const start = i;
      while (i < n && /[a-zA-Z]/.test(input[i])) {
        i++;
      }
      const word = input.slice(start, i).toLowerCase();

      // Allow compact products like "2x", "xsin(x)" or "pix" -> split known tokens if needed
      if (word === 'inf' || word === 'infinity') {
        tokens.push({ type: 'ident', value: 'inf', pos: start });
      } else if (isMathFunction(word) || word === 'pi' || word === 'e' || word === 'x' || word === 'y') {
        tokens.push({ type: 'ident', value: word, pos: start });
      } else {
        // Attempt greedy split for implicit products like "xsin", "pix", "ex", "xy"
        let cursor = 0;
        const splitTokens: Token[] = [];
        const knownSorted = [
          'asin', 'acos', 'atan', 'sinh', 'cosh', 'tanh', 'sqrt',
          'sin', 'cos', 'tan', 'log', 'exp', 'abs',
          'ln', 'pi', 'x', 'y', 'e',
        ];
        while (cursor < word.length) {
          const rest = word.slice(cursor);
          const match = knownSorted.find((k) => rest.startsWith(k));
          if (!match) {
            return { ok: false, error: `Unbekanntes Symbol „${word}“`, pos: start };
          }
          splitTokens.push({ type: 'ident', value: match, pos: start + cursor });
          cursor += match.length;
        }
        tokens.push(...splitTokens);
      }
      continue;
    }

    if ('+-*/^'.includes(ch)) {
      tokens.push({ type: 'op', value: ch, pos: i });
      i++;
      continue;
    }

    if (ch === '(') {
      tokens.push({ type: 'lparen', value: '(', pos: i });
      i++;
      continue;
    }

    if (ch === ')') {
      tokens.push({ type: 'rparen', value: ')', pos: i });
      i++;
      continue;
    }

    if (ch === '|') {
      tokens.push({ type: 'bar', value: '|', pos: i });
      i++;
      continue;
    }

    if (ch === '°') {
      tokens.push({ type: 'deg', value: '°', pos: i });
      i++;
      continue;
    }

    return { ok: false, error: `Unerwartetes Zeichen „${ch}“`, pos: i };
  }

  tokens.push({ type: 'eof', value: '', pos: n });
  return { ok: true, tokens };
}

class Parser {
  private tokens: Token[];
  private idx = 0;
  private absDepth = 0;

  constructor(tokens: Token[]) {
    this.tokens = tokens;
  }

  private peek(offset = 0): Token {
    return this.tokens[Math.min(this.idx + offset, this.tokens.length - 1)];
  }

  private consume(): Token {
    const tok = this.peek();
    if (this.idx < this.tokens.length - 1) this.idx++;
    return tok;
  }

  public parse(): ExprNode {
    const expr = this.parseAddSub();
    if (this.peek().type !== 'eof') {
      throw new Error(`Unerwartetes Token „${this.peek().value}“`);
    }
    return expr;
  }

  private parseAddSub(): ExprNode {
    let left = this.parseMulDiv();
    while (this.peek().type === 'op' && (this.peek().value === '+' || this.peek().value === '-')) {
      const op = this.consume().value as '+' | '-';
      const right = this.parseMulDiv();
      left = { type: 'binary', op, left, right };
    }
    return left;
  }

  private canStartImplicitMul(tok: Token): boolean {
    if (tok.type === 'number' || tok.type === 'ident' || tok.type === 'lparen') {
      return true;
    }
    if (tok.type === 'bar' && this.absDepth === 0) {
      return true;
    }
    return false;
  }

  private parseMulDiv(): ExprNode {
    let left = this.parseUnary();
    while (true) {
      const tok = this.peek();
      if (tok.type === 'op' && (tok.value === '*' || tok.value === '/')) {
        const op = this.consume().value as '*' | '/';
        const right = this.parseUnary();
        left = { type: 'binary', op, left, right };
      } else if (this.canStartImplicitMul(tok)) {
        const right = this.parsePower();
        left = { type: 'binary', op: '*', left, right };
      } else {
        break;
      }
    }
    return left;
  }

  private parseUnary(): ExprNode {
    const tok = this.peek();
    if (tok.type === 'op' && (tok.value === '+' || tok.value === '-')) {
      const op = this.consume().value as '+' | '-';
      const operand = this.parseUnary();
      if (op === '+') return operand;
      return { type: 'unary', op: '-', operand };
    }
    return this.parsePower();
  }

  private parsePower(): ExprNode {
    const base = this.parsePrimary();
    if (this.peek().type === 'op' && this.peek().value === '^') {
      this.consume();
      // Right-associative & allows unary minus in exponent: e^-x^2
      const exponent = this.parseUnary();
      return { type: 'binary', op: '^', left: base, right: exponent };
    }
    return base;
  }

  private parsePrimary(): ExprNode {
    let node = this.parseAtom();
    while (this.peek().type === 'deg') {
      this.consume();
      node = { type: 'deg', operand: node };
    }
    return node;
  }

  private parseAtom(): ExprNode {
    const tok = this.peek();

    if (tok.type === 'number') {
      this.consume();
      const val = Number(tok.value);
      if (!Number.isFinite(val)) {
        throw new Error(`Ungültige Zahl „${tok.value}“`);
      }
      return { type: 'number', value: val };
    }

    if (tok.type === 'ident') {
      this.consume();
      const name = tok.value;

      if (name === 'pi' || name === 'e' || name === 'inf') {
        return { type: 'constant', name };
      }
      if (name === 'x' || name === 'y') {
        return { type: 'variable', name };
      }
      if (isMathFunction(name)) {
        // Support both sin(x) and shorthand sin x or sin^2(x)
        if (this.peek().type === 'op' && this.peek().value === '^') {
          this.consume();
          const power = this.parseUnary();
          const arg = this.parseFunctionArg();
          return {
            type: 'binary',
            op: '^',
            left: { type: 'call', fn: name, arg },
            right: power,
          };
        }
        const arg = this.parseFunctionArg();
        return { type: 'call', fn: name, arg };
      }

      throw new Error(`Unbekannter Bezeichner „${name}“`);
    }

    if (tok.type === 'lparen') {
      this.consume();
      const inner = this.parseAddSub();
      if (this.peek().type !== 'rparen') {
        throw new Error('Schließende Klammer „)“ fehlt');
      }
      this.consume();
      return inner;
    }

    if (tok.type === 'bar') {
      this.consume();
      this.absDepth++;
      const inner = this.parseAddSub();
      this.absDepth--;
      if (this.peek().type !== 'bar') {
        throw new Error('Schließender Betragsstrich „|“ fehlt');
      }
      this.consume();
      return { type: 'call', fn: 'abs', arg: inner };
    }

    throw new Error(
      tok.type === 'eof'
        ? 'Ausdruck unvollständig'
        : `Unerwartetes Zeichen „${tok.value}“`
    );
  }

  private parseFunctionArg(): ExprNode {
    if (this.peek().type === 'lparen') {
      this.consume();
      const arg = this.parseAddSub();
      if (this.peek().type !== 'rparen') {
        throw new Error('Schließende Klammer „)“ fehlt');
      }
      this.consume();
      return arg;
    }
    // Allow shorthand like "sin x" or "sqrt x"
    return this.parsePower();
  }
}

export function parseExpression(raw: string): ParseResult {
  const normalized = normalizeInput(raw);
  if (!normalized) {
    return { ok: false, error: 'Bitte Ausdruck eingeben' };
  }

  const lexed = tokenize(normalized);
  if (!lexed.ok) {
    return { ok: false, error: lexed.error, position: lexed.pos };
  }

  try {
    const parser = new Parser(lexed.tokens);
    const ast = parser.parse();
    return { ok: true, ast };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : 'Syntaxfehler',
    };
  }
}
