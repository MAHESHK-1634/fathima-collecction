import { useEffect, useMemo, useState } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { SlidersHorizontal, X, ShoppingBag, ArrowUpDown, Check } from 'lucide-react';
import { PRODUCTS } from '../../data/products';
import { CATEGORIES } from '../../data/categories';
import Breadcrumbs from '../../components/common/Breadcrumbs';
import FilterDrawer from '../../components/products/FilterDrawer';
import SortDropdown, { SORT_OPTIONS } from '../../components/products/SortDropdown';
import ProductGrid from '../../components/products/ProductGrid';
import { ProductGridSkeleton } from '../../components/common/SkeletonLoader';
import EmptyState from '../../components/common/EmptyState';

const INITIAL_FILTERS = {
  categories: [],
  subcategories: [],
  sizes: [],
  colors: [],
  maxPrice: 9000,
  minDiscount: 0,
  minRating: 0,
  inStockOnly: false,
};

export default function ProductsPage() {
  const { slug } = useParams();
  const [searchParams] = useSearchParams();
  const filterParam = searchParams.get('filter');
  const sortParam = searchParams.get('sort');
  const maxPriceParam = searchParams.get('maxPrice');

  const [filters, setFilters] = useState(INITIAL_FILTERS);
  const [sortBy, setSortBy] = useState(sortParam || 'recommended');
  const [visibleCount, setVisibleCount] = useState(8);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [mobileSortOpen, setMobileSortOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const activeCategory = useMemo(
    () => (slug ? CATEGORIES.find((c) => c.slug === slug) : null),
    [slug]
  );

  useEffect(() => {
    setIsLoading(true);
    setVisibleCount(8);
    setFilters({
      ...INITIAL_FILTERS,
      categories: slug ? [slug] : [],
      maxPrice: maxPriceParam ? Number(maxPriceParam) : 9000,
    });
    if (sortParam) setSortBy(sortParam);
    else if (filterParam === 'new') setSortBy('latest');
    else if (filterParam === 'trending') setSortBy('popular');
    else setSortBy('recommended');

    const t = setTimeout(() => setIsLoading(false), 180);
    return () => clearTimeout(t);
  }, [slug, filterParam, sortParam, maxPriceParam]);

  const baseProducts = useMemo(() => {
    return PRODUCTS.filter((p) => {
      if (filterParam === 'new' && !p.isNew) return false;
      if (filterParam === 'trending' && !p.isTrending) return false;
      if (filterParam === 'sale' && p.discountPercentage < 25) return false;
      return true;
    });
  }, [filterParam]);

  const availableSubcategories = useMemo(() => {
    const scope =
      filters.categories.length > 0
        ? baseProducts.filter((p) => filters.categories.includes(p.categorySlug))
        : baseProducts;
    const subs = new Set(scope.map((p) => p.subcategory).filter(Boolean));
    return Array.from(subs);
  }, [baseProducts, filters.categories]);

  const filteredProducts = useMemo(() => {
    const list = baseProducts.filter((p) => {
      if (filters.categories.length > 0 && !filters.categories.includes(p.categorySlug)) {
        return false;
      }
      if (
        filters.subcategories.length > 0 &&
        !filters.subcategories.includes(p.subcategory)
      ) {
        return false;
      }
      if (filters.sizes.length > 0 && !p.sizes.some((s) => filters.sizes.includes(s))) {
        return false;
      }
      if (
        filters.colors.length > 0 &&
        !p.colors.some((c) => filters.colors.includes(c.name))
      ) {
        return false;
      }
      if (p.price > filters.maxPrice) return false;
      if (p.discountPercentage < filters.minDiscount) return false;
      if (p.rating < filters.minRating) return false;
      if (filters.inStockOnly && !p.inStock) return false;
      return true;
    });

    const sorted = [...list];
    if (sortBy === 'latest') {
      sorted.sort((a, b) => Number(b.isNew) - Number(a.isNew));
    } else if (sortBy === 'popular') {
      sorted.sort((a, b) => b.reviewCount - a.reviewCount);
    } else if (sortBy === 'price-asc') {
      sorted.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      sorted.sort((a, b) => b.price - a.price);
    } else {
      sorted.sort((a, b) => Number(b.isRecommended) - Number(a.isRecommended));
    }
    return sorted;
  }, [baseProducts, filters, sortBy]);

  const activeChips = useMemo(() => {
    const chips = [];
    filters.categories.forEach((c) => {
      const cat = CATEGORIES.find((item) => item.slug === c);
      chips.push({ key: 'categories', value: c, label: cat?.name || c });
    });
    filters.subcategories.forEach((s) =>
      chips.push({ key: 'subcategories', value: s, label: s })
    );
    filters.sizes.forEach((s) => chips.push({ key: 'sizes', value: s, label: `Size: ${s}` }));
    filters.colors.forEach((c) => chips.push({ key: 'colors', value: c, label: c }));
    if (filters.maxPrice < 9000) {
      chips.push({ key: 'maxPrice', value: 9000, label: `Under ₹${filters.maxPrice}` });
    }
    if (filters.minDiscount > 0) {
      chips.push({ key: 'minDiscount', value: 0, label: `${filters.minDiscount}%+ Off` });
    }
    if (filters.minRating > 0) {
      chips.push({ key: 'minRating', value: 0, label: `${filters.minRating}+ Stars` });
    }
    if (filters.inStockOnly) {
      chips.push({ key: 'inStockOnly', value: false, label: 'In Stock Only' });
    }
    return chips;
  }, [filters]);

  const removeChip = (chip) => {
    if (Array.isArray(filters[chip.key])) {
      setFilters((prev) => ({
        ...prev,
        [chip.key]: prev[chip.key].filter((v) => v !== chip.value),
      }));
    } else {
      setFilters((prev) => ({ ...prev, [chip.key]: chip.value }));
    }
  };

  const resetFilters = () => setFilters(INITIAL_FILTERS);

  const pageTitle = activeCategory
    ? activeCategory.name
    : filterParam === 'new'
    ? 'New Arrivals'
    : filterParam === 'trending'
    ? 'Trending Styles'
    : filterParam === 'sale'
    ? 'Festive & Seasonal Sale'
    : filters.maxPrice < 9000
    ? `Under ₹${filters.maxPrice}`
    : 'All Collections';

  const visibleProducts = filteredProducts.slice(0, visibleCount);

  return (
    <div className="pt-3 pb-20 sm:py-10">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 space-y-3.5 sm:space-y-5">
        <div className="hidden sm:block">
          <Breadcrumbs
            items={[
              { label: 'Collections', to: '/products' },
              ...(activeCategory ? [{ label: activeCategory.name }] : [{ label: pageTitle }]),
            ]}
          />
        </div>

        {/* Compact Mobile Header + Full Desktop Header */}
        <div className="flex items-baseline justify-between gap-2 pb-2 sm:pb-4 border-b border-[#EFE2D5]">
          <h1 className="font-serif text-xl sm:text-4xl text-[#1C1C1C]">{pageTitle}</h1>
          <div className="text-xs sm:text-sm font-medium text-[#7A4A22] shrink-0">
            <span className="hidden sm:inline">Showing </span>
            <span className="font-semibold text-[#1C1C1C]">{filteredProducts.length}</span>{' '}
            {filteredProducts.length === 1 ? 'style' : 'styles'}
          </div>
        </div>

        {/* Desktop Status Label Left + Sort & Prominent Filter Button Right */}
        <div className="hidden sm:flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs text-[#7A4A22]">
            {activeChips.length > 0
              ? `${activeChips.length} active filter${activeChips.length > 1 ? 's' : ''}`
              : 'All available styles displayed'}
          </span>

          <div className="flex items-center gap-2.5 ml-auto">
            <SortDropdown value={sortBy} onChange={setSortBy} />

            <button
              type="button"
              onClick={() => setMobileFilterOpen(true)}
              className="inline-flex items-center justify-center gap-2.5 px-7 sm:px-8 py-2.5 rounded-full bg-[#D2622A] hover:bg-[#B64F1D] text-white text-xs sm:text-sm font-semibold shadow-sm transition-colors min-h-[44px] min-w-[128px] shrink-0"
            >
              <SlidersHorizontal className="w-4 h-4" />
              <span>Filters</span>
              {activeChips.length > 0 && (
                <span className="px-2 py-0.5 rounded-full bg-white text-[#D2622A] text-[10px] font-bold">
                  {activeChips.length}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Active Filter Chips */}
        {activeChips.length > 0 && (
          <div className="flex flex-wrap items-center gap-2">
            {activeChips.map((chip) => (
              <button
                key={`${chip.key}-${chip.value}`}
                type="button"
                onClick={() => removeChip(chip)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#F6DCC6] text-[#7A4A22] text-xs font-medium hover:bg-[#D2622A] hover:text-white transition-colors"
              >
                <span>{chip.label}</span>
                <X className="w-3.5 h-3.5" />
              </button>
            ))}
            <button
              type="button"
              onClick={resetFilters}
              className="text-xs font-semibold text-[#D2622A] hover:underline ml-1"
            >
              Clear All
            </button>
          </div>
        )}

        {/* Full-Width Product Grid */}
        <div className="space-y-8">
          {isLoading ? (
            <ProductGridSkeleton count={8} />
          ) : visibleProducts.length > 0 ? (
            <>
              <ProductGrid products={visibleProducts} />

              {visibleCount < filteredProducts.length && (
                <div className="text-center pt-2">
                  <button
                    type="button"
                    onClick={() => setVisibleCount((prev) => prev + 8)}
                    className="inline-flex items-center justify-center px-8 py-3 rounded-full bg-[#1C1C1C] hover:bg-[#D2622A] text-white text-sm font-medium transition-colors min-h-[46px]"
                  >
                    Load More Styles ({filteredProducts.length - visibleCount} remaining)
                  </button>
                </div>
              )}
            </>
          ) : (
            <EmptyState
              icon={ShoppingBag}
              title="No Matching Styles Found"
              description="Try clearing a few filters or exploring another price or size range."
              actionLabel="Clear All Filters"
              onAction={resetFilters}
            />
          )}
        </div>
      </div>

      <FilterDrawer
        isOpen={mobileFilterOpen}
        onClose={() => setMobileFilterOpen(false)}
        filters={filters}
        onChange={setFilters}
        onReset={resetFilters}
        availableSubcategories={availableSubcategories}
        hideCategoryFilter={false}
        resultCount={filteredProducts.length}
      />

      {/* Mobile Sticky Bottom 50/50 Filter | Sort Bar */}
      <div className="fixed bottom-0 inset-x-0 z-40 sm:hidden bg-white border-t border-[#EFE2D5] shadow-[0_-4px_20px_rgba(28,28,28,0.08)] grid grid-cols-2 divide-x divide-[#EFE2D5]">
        <button
          type="button"
          onClick={() => setMobileFilterOpen(true)}
          className="h-14 flex items-center justify-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#1C1C1C] active:bg-[#FDF3EA]"
        >
          <SlidersHorizontal className="w-4 h-4 text-[#D2622A]" />
          <span>Filter</span>
          {activeChips.length > 0 && (
            <span className="min-w-[18px] h-[18px] px-1 rounded-full bg-[#D2622A] text-white text-[10px] font-bold flex items-center justify-center">
              {activeChips.length}
            </span>
          )}
        </button>

        <button
          type="button"
          onClick={() => setMobileSortOpen(true)}
          className="h-14 flex items-center justify-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#1C1C1C] active:bg-[#FDF3EA]"
        >
          <ArrowUpDown className="w-4 h-4 text-[#7A4A22]" />
          <span>Sort</span>
        </button>
      </div>

      {/* Mobile Sort Bottom Sheet */}
      {mobileSortOpen && (
        <div
          className="fixed inset-0 z-50 sm:hidden flex flex-col justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Sort products"
        >
          <div
            className="fixed inset-0 bg-[#1C1C1C]/55 backdrop-blur-xs"
            onClick={() => setMobileSortOpen(false)}
            aria-hidden="true"
          />
          <div className="relative z-10 bg-white rounded-t-[26px] border-t border-[#EFE2D5] p-5 space-y-2 shadow-elevated animate-fade-slide-up">
            <div className="flex items-center justify-between pb-3 border-b border-[#EFE2D5]">
              <h2 className="font-serif text-xl text-[#1C1C1C]">Sort By</h2>
              <button
                type="button"
                onClick={() => setMobileSortOpen(false)}
                aria-label="Close sort options"
                className="w-9 h-9 rounded-full bg-[#FDF3EA] flex items-center justify-center text-[#1C1C1C]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-1 pt-1">
              {SORT_OPTIONS.map((opt) => {
                const active = sortBy === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => {
                      setSortBy(opt.value);
                      setMobileSortOpen(false);
                    }}
                    className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm transition-colors ${
                      active
                        ? 'bg-[#FDF3EA] text-[#D2622A] font-semibold'
                        : 'text-[#1C1C1C] hover:bg-[#FDF3EA]/60'
                    }`}
                  >
                    <span>{opt.label}</span>
                    {active && <Check className="w-4 h-4 text-[#D2622A]" />}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
