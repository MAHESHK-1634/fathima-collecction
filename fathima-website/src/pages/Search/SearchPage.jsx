import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, Trash2, Clock, TrendingUp } from 'lucide-react';
import { PRODUCTS } from '../../data/products';
import Breadcrumbs from '../../components/common/Breadcrumbs';
import ProductGrid from '../../components/products/ProductGrid';
import SortDropdown from '../../components/products/SortDropdown';
import EmptyState from '../../components/common/EmptyState';

const SEARCH_HISTORY_KEY = 'flc_search_history_v1';
const POPULAR_TERMS = ['Banarasi Saree', 'Festive Set', 'Anarkali', 'Co-ord', 'Organza', 'Kurta'];

export default function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  const [query, setQuery] = useState(initialQuery);
  const [sortBy, setSortBy] = useState('recommended');
  const [history, setHistory] = useState(() => {
    try {
      const raw = localStorage.getItem(SEARCH_HISTORY_KEY);
      return raw ? JSON.parse(raw) : ['Banarasi Saree', 'Festive Set'];
    } catch {
      return [];
    }
  });

  const activeTerm = searchParams.get('q') || '';

  const results = useMemo(() => {
    const q = activeTerm.trim().toLowerCase();
    const matched = !q
      ? PRODUCTS
      : PRODUCTS.filter(
          (p) =>
            p.name.toLowerCase().includes(q) ||
            p.category.toLowerCase().includes(q) ||
            p.subcategory.toLowerCase().includes(q) ||
            p.fabric.toLowerCase().includes(q) ||
            p.description.toLowerCase().includes(q)
        );

    const list = [...matched];
    if (sortBy === 'price-asc') list.sort((a, b) => a.price - b.price);
    else if (sortBy === 'price-desc') list.sort((a, b) => b.price - a.price);
    else if (sortBy === 'popular') list.sort((a, b) => b.reviewCount - a.reviewCount);
    else if (sortBy === 'latest') list.sort((a, b) => Number(b.isNew) - Number(a.isNew));
    return list;
  }, [activeTerm, sortBy]);

  const triggerSearch = (term) => {
    const clean = term.trim();
    setQuery(clean);
    if (clean) {
      setSearchParams({ q: clean });
      const next = [clean, ...history.filter((h) => h.toLowerCase() !== clean.toLowerCase())].slice(
        0,
        6
      );
      setHistory(next);
      localStorage.setItem(SEARCH_HISTORY_KEY, JSON.stringify(next));
    } else {
      setSearchParams({});
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    triggerSearch(query);
  };

  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem(SEARCH_HISTORY_KEY);
  };

  return (
    <div className="py-3.5 sm:py-10">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 space-y-4 sm:space-y-6">
        <Breadcrumbs items={[{ label: 'Search' }]} />

        {/* Search Input Header */}
        <div className="bg-white rounded-2xl sm:rounded-[24px] border border-[#EFE2D5] p-4 sm:p-8 shadow-soft space-y-4 sm:space-y-5">
          <div className="max-w-2xl">
            <h1 className="font-serif text-3xl sm:text-4xl text-[#1C1C1C]">
              Search Fathima Collections
            </h1>
            <p className="text-xs sm:text-sm text-[#7A4A22] mt-1">
              Explore sarees, festive lehengas, Anarkali dresses, co-ords, and handloom kurta sets.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-2xl">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-[#7A4A22] absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by dress, saree, fabric, or occasion..."
                aria-label="Search collections"
                className="w-full h-12 pl-11 pr-4 rounded-full bg-[#FDF3EA] border border-[#EFE2D5] text-sm text-[#1C1C1C] focus:outline-none focus:border-[#D2622A]"
              />
            </div>
            <button
              type="submit"
              className="px-7 h-12 rounded-full bg-[#D2622A] hover:bg-[#B64F1D] text-white text-sm font-medium transition-colors"
            >
              Search
            </button>
          </form>

          {/* Recent & Popular Pills */}
          <div className="flex flex-wrap items-center gap-4 pt-1">
            {history.length > 0 && (
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#7A4A22]">
                  <Clock className="w-3.5 h-3.5" /> Recent:
                </span>
                {history.map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => triggerSearch(term)}
                    className="px-3 py-1 rounded-full bg-[#FDF3EA] border border-[#EFE2D5] text-xs font-medium text-[#1C1C1C] hover:border-[#D2622A]"
                  >
                    {term}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={clearHistory}
                  className="inline-flex items-center gap-1 text-xs text-[#D64545] hover:underline"
                >
                  <Trash2 className="w-3 h-3" /> Clear
                </button>
              </div>
            )}

            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#7A4A22]">
                <TrendingUp className="w-3.5 h-3.5 text-[#D2622A]" /> Popular:
              </span>
              {POPULAR_TERMS.map((term) => (
                <button
                  key={term}
                  type="button"
                  onClick={() => triggerSearch(term)}
                  className="px-3 py-1 rounded-full bg-[#F6DCC6]/65 hover:bg-[#D2622A] hover:text-white text-xs font-medium text-[#7A4A22] transition-colors"
                >
                  {term}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Result Count + Sort */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-[#7A4A22]">
            {activeTerm ? (
              <>
                Found <strong className="text-[#1C1C1C]">{results.length}</strong> results for{' '}
                <strong className="text-[#1C1C1C]">“{activeTerm}”</strong>
              </>
            ) : (
              <>
                Showing all <strong className="text-[#1C1C1C]">{results.length}</strong> curated
                styles
              </>
            )}
          </p>
          <SortDropdown value={sortBy} onChange={setSortBy} />
        </div>

        {results.length > 0 ? (
          <ProductGrid products={results} />
        ) : (
          <EmptyState
            icon={Search}
            title={`No styles matched “${activeTerm}”`}
            description="Try searching for Saree, Anarkali, Festive, Organza, or Co-ord, or browse all collections."
            actionLabel="Browse All Styles"
            onAction={() => triggerSearch('')}
          />
        )}
      </div>
    </div>
  );
}
