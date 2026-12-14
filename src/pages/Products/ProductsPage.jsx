import { useEffect, useMemo, useState } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { SlidersHorizontal, X, ShoppingBag } from 'lucide-react';
import { PRODUCTS } from '../../data/products';
import { CATEGORIES } from '../../data/categories';
import Breadcrumbs from '../../components/common/Breadcrumbs';
import FilterPanel from '../../components/products/FilterPanel';
import FilterDrawer from '../../components/products/FilterDrawer';
import SortDropdown from '../../components/products/SortDropdown';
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
      if (slug && p.categorySlug !== slug) return false;
      if (filterParam === 'new' && !p.isNew) return false;
      if (filterParam === 'trending' && !p.isTrending) return false;
      if (filterParam === 'sale' && p.discountPercentage < 25) return false;
      return true;
    });
  }, [slug, filterParam]);

  const availableSubcategories = useMemo(() => {
    const subs = new Set(baseProducts.map((p) => p.subcategory).filter(Boolean));
    return Array.from(subs);
  }, [baseProducts]);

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
    : 'All Collections';

  const pageDescription = activeCategory
    ? activeCategory.description
    : 'Curated sarees, festive dresses, co-ord sets, and artisanal Indian ethnic wear crafted for effortless grace.';

  const visibleProducts = filteredProducts.slice(0, visibleCount);

  return (
    <div className="py-6 sm:py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <Breadcrumbs
          items={[
            { label: 'Collections', to: '/products' },
            ...(activeCategory ? [{ label: activeCategory.name }] : [{ label: pageTitle }]),
          ]}
        />

        {/* Header Banner */}
        <div className="bg-white rounded-[24px] border border-[#EFE2D5] p-6 sm:p-8 flex flex-col md:flex-row md:items-end justify-between gap-4 shadow-soft">
          <div className="space-y-1.5">
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D2622A]">
              Fathima Ladis Collection
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl text-[#1C1C1C]">{pageTitle}</h1>
            <p className="text-xs sm:text-sm text-[#7A4A22]/85 max-w-2xl">{pageDescription}</p>
          </div>
          <div className="text-xs sm:text-sm font-medium text-[#7A4A22] shrink-0">
            Showing <span className="font-semibold text-[#1C1C1C]">{filteredProducts.length}</span>{' '}
            {filteredProducts.length === 1 ? 'style' : 'styles'}
          </div>
        </div>

        {/* Mobile Filter + Sort Controls */}
        <div className="flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setMobileFilterOpen(true)}
            className="lg:hidden inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white border border-[#EFE2D5] text-xs sm:text-sm font-medium text-[#1C1C1C] shadow-xs min-h-[42px]"
          >
            <SlidersHorizontal className="w-4 h-4 text-[#D2622A]" />
            <span>Filters</span>
            {activeChips.length > 0 && (
              <span className="px-1.5 py-0.5 rounded-full bg-[#D2622A] text-white text-[10px] font-semibold">
                {activeChips.length}
              </span>
            )}
          </button>

          <div className="hidden lg:block text-xs text-[#7A4A22]">
            {activeChips.length > 0
              ? `${activeChips.length} active filter${activeChips.length > 1 ? 's' : ''}`
              : 'All available styles displayed'}
          </div>

          <SortDropdown value={sortBy} onChange={setSortBy} />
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

        {/* Main Grid + Desktop Filter Sidebar */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          <aside className="hidden lg:block lg:col-span-3 bg-white rounded-[24px] border border-[#EFE2D5] p-5 sticky top-24 shadow-card">
            <FilterPanel
              filters={filters}
              onChange={setFilters}
              onReset={resetFilters}
              availableSubcategories={availableSubcategories}
              hideCategoryFilter={Boolean(slug)}
            />
          </aside>

          <div className="lg:col-span-9 space-y-8">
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
      </div>

      <FilterDrawer
        isOpen={mobileFilterOpen}
        onClose={() => setMobileFilterOpen(false)}
        filters={filters}
        onChange={setFilters}
        onReset={resetFilters}
        availableSubcategories={availableSubcategories}
        hideCategoryFilter={Boolean(slug)}
        resultCount={filteredProducts.length}
      />
    </div>
  );
}
