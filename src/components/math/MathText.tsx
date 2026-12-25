import { Fragment } from 'react';
import { KaTeX } from './KaTeX';

interface MathTextProps {
  text: string;
  className?: string;
}

function renderItalicOnly(segment: string, keyPrefix: string) {
  // Match *italic* without touching single standalone asterisks like "Mathe*"
  const parts = segment.split(/(\*[^\s*\n][^*\n]*[^\s*\n]\*|\*[^\s*\n]\*)/g);
  return parts.map((part, i) => {
    if (!part) return null;
    if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
      return (
        <em key={`${keyPrefix}-i-${i}`} className="italic">
          {part.slice(1, -1)}
        </em>
      );
    }
    return <Fragment key={`${keyPrefix}-t-${i}`}>{part}</Fragment>;
  });
}

function renderMathSegments(segment: string, keyPrefix: string) {
  // Attach trailing punctuation (.,!?:;) to inline math so it never wraps alone onto a new line
  const parts = segment.split(/(\$\$[\s\S]+?\$\$|\$[^$\n]+?\$[.,!?:;]?)/g);
  return parts.map((part, idx) => {
    if (!part) return null;
    if (part.startsWith('$$') && part.endsWith('$$') && part.length > 4) {
      return (
        <KaTeX
          key={`${keyPrefix}-dm-${idx}`}
          latex={part.slice(2, -2).trim()}
          displayMode
        />
      );
    }
    if (part.startsWith('$') && part.length > 2) {
      const lastDollar = part.lastIndexOf('$');
      if (lastDollar > 0) {
        const latex = part.slice(1, lastDollar).trim();
        const trailing = part.slice(lastDollar + 1);
        return (
          <span key={`${keyPrefix}-im-${idx}`} className="whitespace-nowrap">
            <KaTeX latex={latex} className="inline-block align-baseline" />
            {trailing}
          </span>
        );
      }
    }
    return <Fragment key={`${keyPrefix}-md-${idx}`}>{renderItalicOnly(part, `${keyPrefix}-${idx}`)}</Fragment>;
  });
}

/**
 * Rendert normalen Fließtext mit eingebettetem Schul-LaTeX ($...$ inline und $$...$$ display)
 * sowie leichtem Markdown (**fett**, auch rund um $LaTeX$, und *kursiv*).
 */
export function MathText({ text, className = '' }: MathTextProps) {
  // Parse **bold** FIRST so **Text mit $x$** renders cleanly without raw asterisks
  const boldParts = text.split(/(\*\*[^*\n]+?\*\*)/g);

  return (
    <span className={className}>
      {boldParts.map((part, idx) => {
        if (!part) return null;
        if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
          return (
            <strong key={`b-${idx}`} className="font-semibold text-[#18191C]">
              {renderMathSegments(part.slice(2, -2), `b-${idx}`)}
            </strong>
          );
        }
        return <Fragment key={`p-${idx}`}>{renderMathSegments(part, `p-${idx}`)}</Fragment>;
      })}
    </span>
  );
}
