import { useEffect, useRef, useState } from 'react';
import { ArrowUpDown, ChevronDown, Check } from 'lucide-react';

export const SORT_OPTIONS = [
  { value: 'recommended', label: 'Recommended' },
  { value: 'latest', label: 'Latest Arrivals' },
  { value: 'popular', label: 'Popularity' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
];

export default function SortDropdown({ value, onChange }) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);

  const selectedOption =
    SORT_OPTIONS.find((opt) => opt.value === value) || SORT_OPTIONS[0];

  useEffect(() => {
    if (!open) return undefined;
    const handleOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    const handleEscape = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [open]);

  return (
    <div ref={containerRef} className="relative inline-block">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`Sort products: ${selectedOption.label}`}
        className={`inline-flex items-center gap-2 bg-white border rounded-full px-4 py-2 min-h-[44px] shadow-xs transition-colors ${
          open
            ? 'border-[#D2622A] ring-2 ring-[#D2622A]/15'
            : 'border-[#EFE2D5] hover:border-[#D2622A]'
        }`}
      >
        <ArrowUpDown className="w-3.5 h-3.5 text-[#D2622A] shrink-0" />
        <span className="text-xs text-[#7A4A22] hidden sm:inline">Sort:</span>
        <span className="text-xs sm:text-sm font-medium text-[#1C1C1C] whitespace-nowrap">
          {selectedOption.label}
        </span>
        <ChevronDown
          className={`w-4 h-4 text-[#7A4A22] transition-transform duration-200 ${
            open ? 'rotate-180 text-[#D2622A]' : ''
          }`}
        />
      </button>

      {open && (
        <ul
          role="listbox"
          aria-label="Sort options"
          className="absolute right-0 mt-2 w-56 bg-white rounded-[20px] border border-[#EFE2D5] shadow-elevated p-1.5 z-40 animate-fade-slide-up space-y-0.5"
        >
          {SORT_OPTIONS.map((opt) => {
            const active = opt.value === selectedOption.value;
            return (
              <li key={opt.value} role="option" aria-selected={active}>
                <button
                  type="button"
                  onClick={() => {
                    onChange(opt.value);
                    setOpen(false);
                  }}
                  className={`w-full flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm transition-colors text-left ${
                    active
                      ? 'bg-[#FDF3EA] text-[#D2622A] font-semibold'
                      : 'text-[#1C1C1C] hover:bg-[#FDF3EA]/70 hover:text-[#D2622A]'
                  }`}
                >
                  <span>{opt.label}</span>
                  {active && <Check className="w-4 h-4 text-[#D2622A] shrink-0" />}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
