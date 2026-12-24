import { ArrowDown, ArrowUp, ArrowUpDown } from 'lucide-react';

/**
 * Clickable table header cell displaying a 3-state sort indicator
 * (High-Low -> Low-High -> Original order).
 */
export default function SortableTh({
  label,
  sortKey,
  sortConfig,
  onSort,
  align = 'left',
  className = '',
}) {
  const active = sortConfig?.key === sortKey;
  const dir = active ? sortConfig.direction : null;

  const ariaSort =
    dir === 'asc' ? 'ascending' : dir === 'desc' ? 'descending' : 'none';

  const tooltip =
    dir === 'desc'
      ? `Sorted ${label}: High to Low (click for Low to High)`
      : dir === 'asc'
      ? `Sorted ${label}: Low to High (click for original order)`
      : `Sort by ${label} (High to Low)`;

  return (
    <th aria-sort={ariaSort} className={`py-3 px-3 ${className}`}>
      <button
        type="button"
        onClick={() => onSort(sortKey)}
        title={tooltip}
        className={`group inline-flex items-center gap-1.5 font-semibold uppercase tracking-wider text-[11px] transition-colors cursor-pointer select-none ${
          align === 'right' ? 'justify-end w-full' : ''
        } ${
          active ? 'text-[#D2622A]' : 'text-[#7A4A22] hover:text-[#1C1C1C]'
        }`}
      >
        <span>{label}</span>
        {dir === 'desc' ? (
          <ArrowDown className="w-3.5 h-3.5 text-[#D2622A] shrink-0" />
        ) : dir === 'asc' ? (
          <ArrowUp className="w-3.5 h-3.5 text-[#D2622A] shrink-0" />
        ) : (
          <ArrowUpDown className="w-3 h-3 opacity-45 group-hover:opacity-100 shrink-0 transition-opacity" />
        )}
      </button>
    </th>
  );
}
