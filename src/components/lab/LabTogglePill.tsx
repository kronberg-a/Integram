import { LAB_COLORS, type LabColorRole } from './labTheme';

interface LabTogglePillProps {
  label: string;
  active: boolean;
  onClick: () => void;
  role: LabColorRole;
}

/**
 * Calm Braun-style toggle pill: monochrome white/porcelain pill with a 6px semantic color dot
 * coupled 1:1 to the corresponding curve/element on the canvas.
 */
export function LabTogglePill({ label, active, onClick, role }: LabTogglePillProps) {
  const dotColor = LAB_COLORS[role];
  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold transition active:scale-95 ${
        active
          ? 'bg-white text-[#18191C] shadow-2xs ring-1 ring-slate-200/90'
          : 'bg-[#F5F6F8] text-slate-500 hover:text-slate-700'
      }`}
    >
      <span
        className="h-1.5 w-1.5 rounded-full transition-opacity"
        style={{
          backgroundColor: active ? dotColor : '#94A3B8',
          opacity: active ? 1 : 0.65,
        }}
      />
      <span>{label}</span>
    </button>
  );
}
