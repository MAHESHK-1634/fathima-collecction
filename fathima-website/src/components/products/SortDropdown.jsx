import { ArrowUpDown } from 'lucide-react';

export const SORT_OPTIONS = [
  { value: 'recommended', label: 'Recommended' },
  { value: 'latest', label: 'Latest Arrivals' },
  { value: 'popular', label: 'Popularity' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
];

export default function SortDropdown({ value, onChange }) {
  return (
    <div className="inline-flex items-center gap-2 bg-white border border-[#EFE2D5] rounded-full px-3.5 py-2 shadow-xs">
      <ArrowUpDown className="w-3.5 h-3.5 text-[#7A4A22] shrink-0" />
      <label htmlFor="sort-products" className="text-xs text-[#7A4A22] hidden sm:inline">
        Sort:
      </label>
      <select
        id="sort-products"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="bg-transparent text-xs sm:text-sm font-medium text-[#1C1C1C] focus:outline-none cursor-pointer pr-1"
      >
        {SORT_OPTIONS.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
}
