import { useState, type ReactNode } from 'react';
import { ChevronDown } from 'lucide-react';

interface LabAccordionCardProps {
  title: string;
  badge?: string;
  defaultOpen?: boolean;
  children: ReactNode;
}

/**
 * Compact collapsible ceramic detail card (matching SolutionStepsCard aesthetic)
 * to keep mobile Lab views focused on the live stage + primary controls.
 */
export function LabAccordionCard({
  title,
  badge,
  defaultOpen = false,
  children,
}: LabAccordionCardProps) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="ceramic-card overflow-hidden">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between gap-2 px-4 py-3 text-left transition hover:bg-slate-50/70"
      >
        <div className="flex min-w-0 items-center gap-2">
          <span className="truncate text-xs font-bold text-[#18191C]">{title}</span>
          {badge && (
            <span className="shrink-0 rounded-full bg-[#F5F6F8] px-2 py-0.5 text-[10px] font-semibold text-slate-500">
              {badge}
            </span>
          )}
        </div>
        <ChevronDown
          className={`h-4 w-4 shrink-0 text-slate-400 transition-transform ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>
      {open && <div className="border-t border-slate-100 px-4 py-3">{children}</div>}
    </div>
  );
}
