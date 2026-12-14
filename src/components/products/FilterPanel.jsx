import { Star, RotateCcw } from 'lucide-react';
import { CATEGORIES } from '../../data/categories';
import { formatPrice } from '../../utils/formatPrice';

const ALL_SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'Free Size'];
const ALL_COLORS = [
  { name: 'Marigold Yellow', hex: '#E8A317' },
  { name: 'Terracotta', hex: '#D2622A' },
  { name: 'Royal Plum', hex: '#5D234A' },
  { name: 'Forest Olive', hex: '#4E5D33' },
  { name: 'Blush Peach', hex: '#F6DCC6' },
  { name: 'Ivory Cream', hex: '#F6EDE2' },
  { name: 'Blush Rose', hex: '#EAB8B8' },
];
const DISCOUNT_OPTIONS = [
  { label: '20% & above', value: 20 },
  { label: '25% & above', value: 25 },
  { label: '30% & above', value: 30 },
];

export default function FilterPanel({
  filters,
  onChange,
  onReset,
  availableSubcategories = [],
  hideCategoryFilter = false,
}) {
  const toggleArrayValue = (key, val) => {
    const current = filters[key] || [];
    const next = current.includes(val)
      ? current.filter((item) => item !== val)
      : [...current, val];
    onChange({ ...filters, [key]: next });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between pb-3 border-b border-[#EFE2D5]">
        <h3 className="font-serif text-lg text-[#1C1C1C]">Refine Styles</h3>
        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-1 text-xs font-medium text-[#D2622A] hover:underline"
        >
          <RotateCcw className="w-3 h-3" /> Reset
        </button>
      </div>

      {/* Category */}
      {!hideCategoryFilter && (
        <div className="space-y-2.5">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#7A4A22]">Category</p>
          <div className="space-y-1.5">
            {CATEGORIES.map((cat) => (
              <label key={cat.slug} className="flex items-center gap-2.5 cursor-pointer py-0.5">
                <input
                  type="checkbox"
                  checked={filters.categories.includes(cat.slug)}
                  onChange={() => toggleArrayValue('categories', cat.slug)}
                  className="w-4 h-4 rounded border-[#EFE2D5] text-[#D2622A] focus:ring-[#D2622A]"
                />
                <span className="text-sm text-[#1C1C1C]">{cat.name}</span>
              </label>
            ))}
          </div>
        </div>
      )}

      {/* Subcategory */}
      {availableSubcategories.length > 0 && (
        <div className="space-y-2.5">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#7A4A22]">
            Style / Subcategory
          </p>
          <div className="space-y-1.5">
            {availableSubcategories.map((sub) => (
              <label key={sub} className="flex items-center gap-2.5 cursor-pointer py-0.5">
                <input
                  type="checkbox"
                  checked={filters.subcategories.includes(sub)}
                  onChange={() => toggleArrayValue('subcategories', sub)}
                  className="w-4 h-4 rounded border-[#EFE2D5] text-[#D2622A] focus:ring-[#D2622A]"
                />
                <span className="text-sm text-[#1C1C1C]">{sub}</span>
              </label>
            ))}
          </div>
        </div>
      )}

      {/* Size */}
      <div className="space-y-2.5">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#7A4A22]">Size</p>
        <div className="flex flex-wrap gap-2">
          {ALL_SIZES.map((size) => {
            const active = filters.sizes.includes(size);
            return (
              <button
                key={size}
                type="button"
                onClick={() => toggleArrayValue('sizes', size)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors min-h-[34px] ${
                  active
                    ? 'bg-[#1C1C1C] text-white border-[#1C1C1C]'
                    : 'bg-white text-[#1C1C1C] border-[#EFE2D5] hover:border-[#D2622A]'
                }`}
              >
                {size}
              </button>
            );
          })}
        </div>
      </div>

      {/* Colour */}
      <div className="space-y-2.5">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#7A4A22]">Colour</p>
        <div className="flex flex-wrap gap-2.5">
          {ALL_COLORS.map((color) => {
            const active = filters.colors.includes(color.name);
            return (
              <button
                key={color.name}
                type="button"
                onClick={() => toggleArrayValue('colors', color.name)}
                title={color.name}
                aria-label={color.name}
                aria-pressed={active}
                className={`w-7 h-7 rounded-full border transition-transform ${
                  active
                    ? 'ring-2 ring-offset-2 ring-[#D2622A] scale-110'
                    : 'border-[#EFE2D5] hover:scale-105'
                }`}
                style={{ backgroundColor: color.hex }}
              />
            );
          })}
        </div>
      </div>

      {/* Price Range */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#7A4A22]">Max Price</p>
          <span className="text-xs font-semibold text-[#D2622A]">
            Up to {formatPrice(filters.maxPrice)}
          </span>
        </div>
        <input
          type="range"
          min={1500}
          max={9000}
          step={500}
          value={filters.maxPrice}
          onChange={(e) => onChange({ ...filters, maxPrice: Number(e.target.value) })}
          aria-label="Maximum price"
          className="w-full accent-[#D2622A] cursor-pointer"
        />
        <div className="flex justify-between text-[11px] text-[#7A4A22]/75">
          <span>₹1,500</span>
          <span>₹9,000</span>
        </div>
      </div>

      {/* Discount */}
      <div className="space-y-2.5">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#7A4A22]">Discount</p>
        <div className="space-y-1.5">
          {DISCOUNT_OPTIONS.map((opt) => (
            <label key={opt.value} className="flex items-center gap-2.5 cursor-pointer py-0.5">
              <input
                type="radio"
                name="discount-filter"
                checked={filters.minDiscount === opt.value}
                onChange={() =>
                  onChange({
                    ...filters,
                    minDiscount: filters.minDiscount === opt.value ? 0 : opt.value,
                  })
                }
                className="w-4 h-4 text-[#D2622A] focus:ring-[#D2622A]"
              />
              <span className="text-sm text-[#1C1C1C]">{opt.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Rating */}
      <div className="space-y-2.5">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#7A4A22]">
          Customer Rating
        </p>
        <div className="flex flex-wrap gap-2">
          {[4.5, 4.8].map((rating) => {
            const active = filters.minRating === rating;
            return (
              <button
                key={rating}
                type="button"
                onClick={() =>
                  onChange({ ...filters, minRating: active ? 0 : rating })
                }
                className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                  active
                    ? 'bg-[#D2622A] text-white border-[#D2622A]'
                    : 'bg-white text-[#1C1C1C] border-[#EFE2D5]'
                }`}
              >
                <Star className="w-3 h-3 fill-[#E8A317] text-[#E8A317]" />
                {rating}+ Stars
              </button>
            );
          })}
        </div>
      </div>

      {/* Availability */}
      <label className="flex items-center gap-2.5 cursor-pointer pt-1">
        <input
          type="checkbox"
          checked={filters.inStockOnly}
          onChange={(e) => onChange({ ...filters, inStockOnly: e.target.checked })}
          className="w-4 h-4 rounded border-[#EFE2D5] text-[#D2622A] focus:ring-[#D2622A]"
        />
        <span className="text-sm font-medium text-[#1C1C1C]">In Stock Only</span>
      </label>
    </div>
  );
}
