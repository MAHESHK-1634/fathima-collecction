import { useEffect } from 'react';
import { X, RotateCcw } from 'lucide-react';
import FilterPanel from './FilterPanel';

export default function FilterDrawer({
  isOpen,
  onClose,
  filters,
  onChange,
  onReset,
  availableSubcategories,
  hideCategoryFilter,
  resultCount,
}) {
  useEffect(() => {
    if (!isOpen) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col justify-end md:items-center md:justify-center md:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="Filter products"
    >
      <div
        className="fixed inset-0 bg-[#1C1C1C]/55 backdrop-blur-xs"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="relative z-10 w-full md:max-w-4xl lg:max-w-5xl bg-[#FDF3EA] rounded-t-[28px] md:rounded-[28px] border border-[#EFE2D5] max-h-[86vh] md:max-h-[84vh] flex flex-col shadow-elevated animate-fade-slide-up overflow-hidden">
        {/* Dialog Header */}
        <div className="flex items-center justify-between px-5 sm:px-7 py-4 bg-white border-b border-[#EFE2D5]">
          <div>
            <h2 className="font-serif text-xl sm:text-2xl text-[#1C1C1C]">Refine Styles</h2>
            <p className="text-xs text-[#7A4A22]">{resultCount} matching styles</p>
          </div>
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#FDF3EA] border border-[#EFE2D5] hover:border-[#D2622A] text-xs font-semibold text-[#D2622A] transition-colors min-h-[38px]"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset All</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close filters"
              className="w-10 h-10 rounded-full bg-[#FDF3EA] hover:bg-[#F6DCC6] flex items-center justify-center text-[#1C1C1C] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Multi-Column Filter Grid */}
        <div className="p-4 sm:p-6 overflow-y-auto flex-1">
          <FilterPanel
            filters={filters}
            onChange={onChange}
            onReset={onReset}
            availableSubcategories={availableSubcategories}
            hideCategoryFilter={hideCategoryFilter}
            hideHeader
            gridLayout
          />
        </div>

        {/* Dialog Footer */}
        <div className="px-5 sm:px-7 py-4 bg-white border-t border-[#EFE2D5] flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onReset}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded-full border border-[#EFE2D5] text-xs sm:text-sm font-medium text-[#7A4A22] hover:border-[#D2622A] min-h-[44px]"
          >
            Clear All
          </button>
          <button
            type="button"
            onClick={onClose}
            className="w-full sm:w-auto px-8 py-3 rounded-full bg-[#D2622A] hover:bg-[#B64F1D] text-white text-sm font-medium min-h-[46px] transition-colors"
          >
            Show {resultCount} Styles
          </button>
        </div>
      </div>
    </div>
  );
}
