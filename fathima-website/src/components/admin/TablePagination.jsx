import { ChevronLeft, ChevronRight } from 'lucide-react';
import AdminSelect from './AdminSelect';

function buildPageNumbers(current, total) {
  if (total <= 5) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }
  const pages = [1];
  const left = Math.max(2, current - 1);
  const right = Math.min(total - 1, current + 1);

  if (left > 2) pages.push('ellipsis-left');
  for (let i = left; i <= right; i += 1) {
    pages.push(i);
  }
  if (right < total - 1) pages.push('ellipsis-right');
  pages.push(total);
  return pages;
}

/**
 * Unified pagination footer bar with rows-per-page selector, entry range readout,
 * and Previous / numbered / Next page controls.
 */
export default function TablePagination({
  currentPage,
  totalPages,
  pageSize,
  totalItems,
  startItem,
  endItem,
  onPageChange,
  onPageSizeChange,
  pageSizeOptions = [10, 20, 50, 100],
  className = '',
}) {
  if (totalItems === 0) return null;

  const pageNumbers = buildPageNumbers(currentPage, totalPages);

  return (
    <div
      className={`flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-4 py-3 bg-[#F7F7F7]/80 border-t border-[#EAEAEA] text-xs ${className}`}
    >
      <div className="flex flex-wrap items-center gap-3">
        <span className="text-[#7A4A22]">
          Showing <strong className="text-[#1C1C1C]">{startItem}–{endItem}</strong> of{' '}
          <strong className="text-[#1C1C1C]">{totalItems}</strong> rows
        </span>

        <div className="inline-flex items-center gap-2">
          <span className="text-[#7A4A22]">Per page:</span>
          <AdminSelect
            size="sm"
            variant="white"
            openDirection="up"
            value={String(pageSize)}
            onChange={(val) => onPageSizeChange(Number(val))}
            options={pageSizeOptions.map((n) => ({ value: String(n), label: `${n} rows` }))}
            className="min-w-[96px]"
            ariaLabel="Rows per page"
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-1 self-end sm:self-auto">
        <button
          type="button"
          disabled={currentPage <= 1}
          onClick={() => onPageChange(currentPage - 1)}
          aria-label="Previous page"
          className="inline-flex items-center gap-1 px-2.5 h-8 rounded-lg bg-white border border-[#EAEAEA] text-[#1C1C1C] font-medium hover:border-[#D2622A] hover:text-[#D2622A] disabled:opacity-40 disabled:pointer-events-none transition-colors"
        >
          <ChevronLeft className="w-3.5 h-3.5" />
          <span className="hidden xs:inline">Prev</span>
        </button>

        {pageNumbers.map((item) =>
          typeof item === 'string' ? (
            <span key={item} className="px-1.5 text-[#7A4A22] select-none">
              …
            </span>
          ) : (
            <button
              key={item}
              type="button"
              onClick={() => onPageChange(item)}
              aria-current={item === currentPage ? 'page' : undefined}
              className={`min-w-[32px] h-8 px-2 rounded-lg text-xs font-semibold border transition-colors ${
                item === currentPage
                  ? 'bg-[#D2622A] text-white border-[#D2622A]'
                  : 'bg-white text-[#7A4A22] border-[#EAEAEA] hover:border-[#D2622A] hover:text-[#D2622A]'
              }`}
            >
              {item}
            </button>
          )
        )}

        <button
          type="button"
          disabled={currentPage >= totalPages}
          onClick={() => onPageChange(currentPage + 1)}
          aria-label="Next page"
          className="inline-flex items-center gap-1 px-2.5 h-8 rounded-lg bg-white border border-[#EAEAEA] text-[#1C1C1C] font-medium hover:border-[#D2622A] hover:text-[#D2622A] disabled:opacity-40 disabled:pointer-events-none transition-colors"
        >
          <span className="hidden xs:inline">Next</span>
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
