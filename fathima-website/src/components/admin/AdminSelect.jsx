import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Check } from 'lucide-react';

/**
 * Reusable custom-styled dropdown selector for the Admin Suite,
 * replacing unstyled OS `<select>` elements with a consistent rounded listbox.
 */
export default function AdminSelect({
  value,
  onChange,
  options = [],
  placeholder = 'Select option',
  disabled = false,
  icon: Icon = null,
  size = 'md',
  variant = 'neutral',
  align = 'left',
  openDirection = 'down',
  className = '',
  buttonClassName = '',
  ariaLabel,
}) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);

  const normalized = options.map((opt) =>
    typeof opt === 'string' || typeof opt === 'number'
      ? { value: String(opt), label: String(opt) }
      : { value: String(opt.value), label: opt.label }
  );

  const selected = normalized.find((opt) => opt.value === String(value ?? ''));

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

  const sizeClass =
    size === 'sm'
      ? 'h-9 px-3 text-xs rounded-xl'
      : size === 'lg'
      ? 'h-11 px-3.5 text-sm rounded-xl'
      : 'h-10 px-3.5 text-xs sm:text-sm rounded-xl';

  const bgClass =
    variant === 'white'
      ? 'bg-white border-[#EAEAEA]'
      : variant === 'warm'
      ? 'bg-white border-[#EFE2D5]'
      : 'bg-[#F7F7F7] border-[#EAEAEA]';

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      <button
        type="button"
        disabled={disabled}
        onClick={() => !disabled && setOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={ariaLabel || selected?.label || placeholder}
        className={`w-full flex items-center justify-between gap-2 border transition-all text-left ${sizeClass} ${bgClass} ${
          disabled
            ? 'opacity-70 cursor-not-allowed'
            : open
            ? 'bg-white border-[#D2622A] ring-2 ring-[#D2622A]/15'
            : 'hover:border-[#D2622A]/60 cursor-pointer'
        } ${buttonClassName}`}
      >
        <span className="flex items-center gap-2 min-w-0 flex-1">
          {Icon && <Icon className="w-4 h-4 text-[#D2622A] shrink-0" />}
          <span
            className={`truncate ${
              selected ? 'font-medium text-[#1C1C1C]' : 'text-[#7A4A22]/70'
            }`}
          >
            {selected ? selected.label : placeholder}
          </span>
        </span>
        <ChevronDown
          className={`w-4 h-4 shrink-0 transition-transform duration-200 ${
            open ? 'rotate-180 text-[#D2622A]' : 'text-[#7A4A22]'
          }`}
        />
      </button>

      {open && !disabled && (
        <ul
          role="listbox"
          aria-label={ariaLabel || 'Options'}
          className={`absolute ${
            align === 'right' ? 'right-0' : 'left-0'
          } ${
            openDirection === 'up' ? 'bottom-full mb-1.5' : 'mt-1.5'
          } min-w-full w-max max-w-[280px] sm:max-w-[320px] max-h-60 overflow-y-auto bg-white rounded-2xl border border-[#EFE2D5] shadow-elevated p-1.5 z-50 space-y-0.5`}
        >
          {normalized.length === 0 ? (
            <li className="px-3 py-2 text-xs text-[#7A4A22]">No options available</li>
          ) : (
            normalized.map((opt) => {
              const active = opt.value === String(value ?? '');
              return (
                <li key={opt.value} role="option" aria-selected={active}>
                  <button
                    type="button"
                    onClick={() => {
                      onChange(opt.value);
                      setOpen(false);
                    }}
                    className={`w-full flex items-center justify-between gap-3 px-3 py-2 rounded-xl text-xs sm:text-sm text-left transition-colors ${
                      active
                        ? 'bg-[#FDF3EA] text-[#D2622A] font-semibold'
                        : 'text-[#1C1C1C] hover:bg-[#FDF3EA]/70 hover:text-[#D2622A]'
                    }`}
                  >
                    <span className="truncate">{opt.label}</span>
                    {active && <Check className="w-3.5 h-3.5 text-[#D2622A] shrink-0" />}
                  </button>
                </li>
              );
            })
          )}
        </ul>
      )}
    </div>
  );
}
