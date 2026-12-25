import type { ReactNode } from 'react';
import { LAB_COLORS, type LabColorRole } from './labTheme';

interface LabSliderProps {
  label: ReactNode;
  valueLabel: string;
  min: number;
  max: number;
  step: number;
  value: number;
  onChange: (next: number) => void;
  role?: LabColorRole;
  className?: string;
}

export function LabSlider({
  label,
  valueLabel,
  min,
  max,
  step,
  value,
  onChange,
  role = 'ink',
  className = '',
}: LabSliderProps) {
  const color = LAB_COLORS[role];

  return (
    <label className={`block space-y-1 text-xs ${className}`}>
      <div className="flex items-center justify-between gap-2">
        <span className="font-semibold text-slate-600">{label}</span>
        <span
          className="font-mono-tech rounded-md bg-[#F5F6F8] px-1.5 py-0.5 text-[11px] font-bold"
          style={{ color }}
        >
          {valueLabel}
        </span>
      </div>
      <div className="braun-slider-wrap">
        <div className="braun-slider-ticks" />
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className="braun-slider"
        />
      </div>
    </label>
  );
}
