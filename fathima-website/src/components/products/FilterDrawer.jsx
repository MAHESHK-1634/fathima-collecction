import { X } from 'lucide-react';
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
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 lg:hidden flex flex-col justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Filter products"
    >
      <div
        className="fixed inset-0 bg-[#1C1C1C]/55 backdrop-blur-xs"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="relative z-10 bg-[#FDF3EA] rounded-t-[28px] border-t border-[#EFE2D5] max-h-[85vh] flex flex-col shadow-elevated animate-fade-slide-up">
        <div className="flex items-center justify-between px-5 py-4 bg-white rounded-t-[28px] border-b border-[#EFE2D5]">
          <div>
            <h2 className="font-serif text-xl text-[#1C1C1C]">Filters</h2>
            <p className="text-xs text-[#7A4A22]">{resultCount} matching styles</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close filters"
            className="w-10 h-10 rounded-full bg-[#FDF3EA] flex items-center justify-center text-[#1C1C1C]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 overflow-y-auto flex-1">
          <FilterPanel
            filters={filters}
            onChange={onChange}
            onReset={onReset}
            availableSubcategories={availableSubcategories}
            hideCategoryFilter={hideCategoryFilter}
          />
        </div>

        <div className="p-4 bg-white border-t border-[#EFE2D5]">
          <button
            type="button"
            onClick={onClose}
            className="w-full py-3 rounded-full bg-[#D2622A] hover:bg-[#B64F1D] text-white text-sm font-medium min-h-[46px]"
          >
            Show {resultCount} Styles
          </button>
        </div>
      </div>
    </div>
  );
}
