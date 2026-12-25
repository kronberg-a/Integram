import { useEffect, useRef, useState } from 'react';
import { Check, ChevronLeft, ChevronRight, Delete, Trash2 } from 'lucide-react';

export type ActiveSlot =
  | 'integrand'
  | 'secondFn'
  | 'lower'
  | 'upper'
  | 'integrand3d'
  | 'xLower'
  | 'xUpper'
  | 'yLower'
  | 'yUpper';

interface MathKeypadProps {
  activeSlot: ActiveSlot;
  dimension?: '2d' | '3d';
  hasSecondFn?: boolean;
  value: string;
  onChange: (next: string) => void;
  onSelectSlot: (slot: ActiveSlot) => void;
  onDone: () => void;
}

const SLOTS_2D: Array<{ id: ActiveSlot; label: string }> = [
  { id: 'integrand', label: 'f(x)' },
  { id: 'lower', label: 'a' },
  { id: 'upper', label: 'b' },
];

const SLOTS_2D_WITH_G: Array<{ id: ActiveSlot; label: string }> = [
  { id: 'integrand', label: 'f(x)' },
  { id: 'secondFn', label: 'g(x)' },
  { id: 'lower', label: 'a' },
  { id: 'upper', label: 'b' },
];

const SLOTS_3D: Array<{ id: ActiveSlot; label: string }> = [
  { id: 'integrand3d', label: 'f(x,y)' },
  { id: 'xLower', label: 'x₁' },
  { id: 'xUpper', label: 'x₂' },
  { id: 'yLower', label: 'y₁' },
  { id: 'yUpper', label: 'y₂' },
];

const FN_KEYS: Array<{ label: string; insert: string }> = [
  { label: 'sin', insert: 'sin(' },
  { label: 'cos', insert: 'cos(' },
  { label: 'tan', insert: 'tan(' },
  { label: 'ln', insert: 'ln(' },
  { label: 'eˣ', insert: 'e^(' },
  { label: '√', insert: 'sqrt(' },
];

const SYM_KEYS_2D: Array<{ label: string; insert: string }> = [
  { label: 'x', insert: 'x' },
  { label: 'π', insert: 'pi' },
  { label: '∞', insert: 'inf' },
  { label: '°', insert: '°' },
  { label: '^', insert: '^' },
  { label: '(', insert: '(' },
  { label: ')', insert: ')' },
  { label: '|·|', insert: 'abs(' },
];

const SYM_KEYS_3D: Array<{ label: string; insert: string }> = [
  { label: 'x', insert: 'x' },
  { label: 'y', insert: 'y' },
  { label: 'π', insert: 'pi' },
  { label: '°', insert: '°' },
  { label: '^', insert: '^' },
  { label: '(', insert: '(' },
  { label: ')', insert: ')' },
  { label: '|·|', insert: 'abs(' },
];

export function MathKeypad({
  activeSlot,
  dimension = '2d',
  hasSecondFn = false,
  value,
  onChange,
  onSelectSlot,
  onDone,
}: MathKeypadProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [cursor, setCursor] = useState(value.length);

  // Reset cursor to end when switching slots
  useEffect(() => {
    setCursor(value.length);
  }, [activeSlot]);

  // Keep cursor clamped if value shrinks externally
  useEffect(() => {
    if (cursor > value.length) {
      setCursor(value.length);
    }
  }, [value, cursor]);

  const syncSelection = (pos: number) => {
    const clamped = Math.max(0, Math.min(value.length, pos));
    setCursor(clamped);
    requestAnimationFrame(() => {
      const el = inputRef.current;
      if (el) {
        el.focus();
        el.setSelectionRange(clamped, clamped);
      }
    });
  };

  const insertAtCursor = (token: string) => {
    const pos = Math.max(0, Math.min(value.length, cursor));
    const next = value.slice(0, pos) + token + value.slice(pos);
    onChange(next);
    const nextPos = pos + token.length;
    setCursor(nextPos);
    requestAnimationFrame(() => {
      const el = inputRef.current;
      if (el) {
        el.focus();
        el.setSelectionRange(nextPos, nextPos);
      }
    });
  };

  const backspaceAtCursor = () => {
    const pos = Math.max(0, Math.min(value.length, cursor));
    if (pos === 0) return;
    const before = value.slice(0, pos);
    const after = value.slice(pos);

    const smartSuffixes = ['sqrt(', 'sin(', 'cos(', 'tan(', 'abs(', 'ln(', 'e^(', 'inf', 'pi'];
    for (const suf of smartSuffixes) {
      if (before.endsWith(suf)) {
        const nextPos = pos - suf.length;
        onChange(before.slice(0, -suf.length) + after);
        setCursor(nextPos);
        requestAnimationFrame(() => {
          const el = inputRef.current;
          if (el) {
            el.focus();
            el.setSelectionRange(nextPos, nextPos);
          }
        });
        return;
      }
    }

    const nextPos = pos - 1;
    onChange(before.slice(0, -1) + after);
    setCursor(nextPos);
    requestAnimationFrame(() => {
      const el = inputRef.current;
      if (el) {
        el.focus();
        el.setSelectionRange(nextPos, nextPos);
      }
    });
  };

  const slotTabs =
    dimension === '3d' ? SLOTS_3D : hasSecondFn ? SLOTS_2D_WITH_G : SLOTS_2D;
  const symKeys = dimension === '3d' ? SYM_KEYS_3D : SYM_KEYS_2D;

  return (
    <div className="animate-step-in rounded-t-[24px] border-t border-slate-200/80 bg-[#F5F6F8] px-3 pt-2.5 pb-4 shadow-[0_-10px_30px_rgba(15,23,42,0.10)]">
      {/* Top Bar: Direct Slot Switcher + Fertig */}
      <div className="mb-2 flex items-center justify-between gap-2">
        <div className="inline-flex rounded-full bg-[#E8EAEE] p-0.5 text-[11px] font-semibold">
          {slotTabs.map((tab) => {
            const active = tab.id === activeSlot;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onSelectSlot(tab.id)}
                className={`rounded-full px-2.5 py-1 transition-all ${
                  active
                    ? 'bg-white text-[#18191C] shadow-2xs'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={onDone}
          className="ceramic-btn-primary flex h-8 shrink-0 items-center gap-1 px-3.5 text-xs font-semibold"
        >
          <Check className="h-3.5 w-3.5" />
          Fertig
        </button>
      </div>

      {/* Input Row with Cursor Arrows + Clear */}
      <div className="mb-2 flex items-center gap-1.5">
        <input
          ref={inputRef}
          type="text"
          value={value}
          onChange={(e) => {
            onChange(e.target.value);
            setCursor(e.target.selectionStart ?? e.target.value.length);
          }}
          onClick={(e) => setCursor(e.currentTarget.selectionStart ?? value.length)}
          onKeyUp={(e) => setCursor(e.currentTarget.selectionStart ?? value.length)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') onDone();
          }}
          placeholder={
            activeSlot === 'integrand'
              ? 'z. B. x*sin(x)'
              : activeSlot === 'secondFn'
              ? 'z. B. x oder 0.5*x^2'
              : activeSlot === 'integrand3d'
              ? 'z. B. 4 - x^2 - y^2'
              : 'z. B. 0, x oder pi'
          }
          className="font-mono-tech min-w-0 flex-1 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-sm font-medium text-[#18191C] outline-none focus:border-[#F97316]"
        />
        <button
          type="button"
          onClick={() => syncSelection(cursor - 1)}
          aria-label="Cursor links"
          className="flex h-9 w-8 shrink-0 items-center justify-center rounded-xl bg-white text-slate-600 shadow-xs ring-1 ring-slate-200/80 transition active:scale-95"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => syncSelection(cursor + 1)}
          aria-label="Cursor rechts"
          className="flex h-9 w-8 shrink-0 items-center justify-center rounded-xl bg-white text-slate-600 shadow-xs ring-1 ring-slate-200/80 transition active:scale-95"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => {
            onChange('');
            setCursor(0);
          }}
          aria-label="Feld leeren"
          className="flex h-9 w-8 shrink-0 items-center justify-center rounded-xl bg-white text-slate-500 shadow-xs ring-1 ring-slate-200/80 transition active:scale-95"
        >
          <Trash2 className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* Row 1: Functions */}
      <div className="mb-1.5 grid grid-cols-6 gap-1.5">
        {FN_KEYS.map((k) => (
          <button
            key={k.label}
            type="button"
            onClick={() => insertAtCursor(k.insert)}
            className="flex h-9 items-center justify-center rounded-xl bg-white text-xs font-semibold text-[#4338CA] shadow-xs ring-1 ring-slate-200/70 transition active:scale-95 active:bg-indigo-50"
          >
            {k.label}
          </button>
        ))}
      </div>

      {/* Row 2: Variables & Symbols */}
      <div className="mb-1.5 grid grid-cols-8 gap-1.5">
        {symKeys.map((k) => (
          <button
            key={k.label}
            type="button"
            onClick={() => insertAtCursor(k.insert)}
            className={`flex h-9 items-center justify-center rounded-xl bg-white text-sm font-semibold shadow-xs ring-1 ring-slate-200/70 transition active:scale-95 active:bg-slate-100 ${
              k.label === 'y' ? 'text-[#0D9488]' : 'text-[#18191C]'
            }`}
          >
            {k.label}
          </button>
        ))}
      </div>

      {/* Rows 3-6: Numpad + Operators */}
      <div className="grid grid-cols-4 gap-1.5">
        {[
          { label: '7', insert: '7' },
          { label: '8', insert: '8' },
          { label: '9', insert: '9' },
          { label: '÷', insert: '/', op: true },
          { label: '4', insert: '4' },
          { label: '5', insert: '5' },
          { label: '6', insert: '6' },
          { label: '×', insert: '*', op: true },
          { label: '1', insert: '1' },
          { label: '2', insert: '2' },
          { label: '3', insert: '3' },
          { label: '−', insert: '-', op: true },
          { label: '0', insert: '0' },
          { label: ',', insert: '.' },
          { label: '⌫', action: 'backspace' as const },
          { label: '+', insert: '+', op: true },
        ].map((k) => (
          <button
            key={k.label}
            type="button"
            onClick={() => (k.action === 'backspace' ? backspaceAtCursor() : insertAtCursor(k.insert))}
            className={`flex h-10 items-center justify-center rounded-xl text-sm font-semibold shadow-xs ring-1 transition active:scale-95 ${
              k.action === 'backspace'
                ? 'bg-rose-50 text-[#E11D48] ring-rose-200/70 active:bg-rose-100'
                : k.op
                ? 'bg-orange-50/80 text-[#F97316] ring-orange-200/70 active:bg-orange-100'
                : 'bg-white text-[#18191C] ring-slate-200/70 active:bg-slate-100'
            }`}
          >
            {k.action === 'backspace' ? <Delete className="h-4 w-4" /> : k.label}
          </button>
        ))}
      </div>
    </div>
  );
}
