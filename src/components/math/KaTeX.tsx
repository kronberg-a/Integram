import { useMemo } from 'react';
import katex from 'katex';

interface KaTeXProps {
  latex: string;
  displayMode?: boolean;
  className?: string;
}

export function KaTeX({ latex, displayMode = false, className = '' }: KaTeXProps) {
  const html = useMemo(() => {
    try {
      return katex.renderToString(latex, {
        displayMode,
        throwOnError: false,
        strict: false,
        trust: true,
      });
    } catch {
      return latex;
    }
  }, [latex, displayMode]);

  return (
    <span
      className={className}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
