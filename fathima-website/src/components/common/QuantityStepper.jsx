import { Minus, Plus } from 'lucide-react';

export default function QuantityStepper({ value, onChange, min = 1, max = 10, compact = false }) {
  const heightCls = compact ? 'h-9' : 'h-11';
  const btnCls = compact ? 'w-8' : 'w-10';

  return (
    <div
      className={`inline-flex items-center rounded-full border border-[#EFE2D5] bg-white overflow-hidden ${heightCls}`}
    >
      <button
        type="button"
        onClick={() => onChange(Math.max(min, value - 1))}
        disabled={value <= min}
        aria-label="Decrease quantity"
        className={`${btnCls} h-full flex items-center justify-center text-[#7A4A22] hover:bg-[#FDF3EA] disabled:opacity-40 disabled:cursor-not-allowed transition-colors`}
      >
        <Minus className="w-3.5 h-3.5" />
      </button>
      <span className="px-3 text-sm font-semibold text-[#1C1C1C] min-w-[2rem] text-center">
        {value}
      </span>
      <button
        type="button"
        onClick={() => onChange(Math.min(max, value + 1))}
        disabled={value >= max}
        aria-label="Increase quantity"
        className={`${btnCls} h-full flex items-center justify-center text-[#7A4A22] hover:bg-[#FDF3EA] disabled:opacity-40 disabled:cursor-not-allowed transition-colors`}
      >
        <Plus className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}
