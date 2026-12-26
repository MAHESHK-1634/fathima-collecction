import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, X, Clock, TrendingUp, ArrowRight, Trash2 } from 'lucide-react';
import { PRODUCTS } from '../../data/products';
import { formatPrice } from '../../utils/formatPrice';

const SEARCH_HISTORY_KEY = 'flc_search_history_v1';
const POPULAR_SEARCHES = [
  'Banarasi Saree',
  'Festive Set',
  'Anarkali',
  'Co-ord Set',
  'Chanderi Kurta',
  'Organza Saree',
];

export default function SearchOverlay({ isOpen, onClose }) {
  const [query, setQuery] = useState('');
  const [history, setHistory] = useState(() => {
    try {
      const raw = localStorage.getItem(SEARCH_HISTORY_KEY);
      return raw ? JSON.parse(raw) : ['Banarasi Saree', 'Festive Set'];
    } catch {
      return [];
    }
  });
  const inputRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 60);
    }
  }, [isOpen]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  const suggestions = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.fabric.toLowerCase().includes(q)
    ).slice(0, 6);
  }, [query]);

  const saveSearchTerm = (term) => {
    const clean = term.trim();
    if (!clean) return;
    const next = [clean, ...history.filter((h) => h.toLowerCase() !== clean.toLowerCase())].slice(
      0,
      6
    );
    setHistory(next);
    localStorage.setItem(SEARCH_HISTORY_KEY, JSON.stringify(next));
  };

  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem(SEARCH_HISTORY_KEY);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!query.trim()) return;
    saveSearchTerm(query);
    onClose();
    navigate(`/search?q=${encodeURIComponent(query.trim())}`);
  };

  const handleQuickTerm = (term) => {
    setQuery(term);
    saveSearchTerm(term);
    onClose();
    navigate(`/search?q=${encodeURIComponent(term)}`);
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#1C1C1C]/60 backdrop-blur-sm flex items-start justify-center pt-4 sm:pt-12 px-4"
      role="dialog"
      aria-modal="true"
      aria-label="Search Fathima Ladis Collection"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl bg-[#FDF3EA] rounded-[24px] border border-[#EFE2D5] shadow-elevated overflow-hidden animate-fade-slide-up"
        onClick={(e) => e.stopPropagation()}
      >
        <form
          onSubmit={handleSubmit}
          className="flex items-center gap-3 px-5 py-4 bg-white border-b border-[#EFE2D5]"
        >
          <Search className="w-5 h-5 text-[#7A4A22] shrink-0" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search sarees, festive dresses, co-ords, anarkalis..."
            aria-label="Search products"
            className="flex-1 bg-transparent text-sm sm:text-base text-[#1C1C1C] placeholder:text-[#7A4A22]/55 focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="text-xs text-[#7A4A22] hover:text-[#D2622A] px-2 py-1"
            >
              Clear
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="w-9 h-9 rounded-full bg-[#FDF3EA] hover:bg-[#F6DCC6] flex items-center justify-center text-[#1C1C1C] transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </form>

        <div className="p-5 sm:p-6 max-h-[70vh] overflow-y-auto">
          {query.trim() ? (
            suggestions.length > 0 ? (
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#7A4A22]">
                    Matching Styles ({suggestions.length})
                  </span>
                  <button
                    type="button"
                    onClick={handleSubmit}
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#D2622A] hover:underline"
                  >
                    View all results <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {suggestions.map((product) => (
                    <Link
                      key={product.id}
                      to={`/product/${product.slug}`}
                      onClick={() => {
                        saveSearchTerm(query);
                        onClose();
                      }}
                      className="flex items-center gap-3.5 p-2.5 rounded-2xl bg-white border border-[#EFE2D5] hover:border-[#D2622A] transition-all group"
                    >
                      <img
                        src={product.images[0]}
                        alt={product.name}
                        className="w-14 h-[72px] object-cover rounded-xl bg-[#F6DCC6] shrink-0"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="text-xs uppercase tracking-wider text-[#7A4A22]/80">
                          {product.category}
                        </p>
                        <p className="text-base font-medium text-[#1C1C1C] truncate group-hover:text-[#D2622A]">
                          {product.name}
                        </p>
                        <div className="flex items-center gap-2 mt-0.5">
                          <span className="text-[15px] font-semibold text-[#1C1C1C]">
                            {formatPrice(product.price)}
                          </span>
                          <span className="text-[13px] text-[#7A4A22]/60 line-through">
                            {formatPrice(product.mrp)}
                          </span>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <div className="text-center py-8">
                <p className="font-serif text-xl text-[#1C1C1C] mb-1">
                  No styles found for "{query}"
                </p>
                <p className="text-sm text-[#7A4A22]">
                  Try searching for "Saree", "Anarkali", "Co-ord", or "Festive".
                </p>
              </div>
            )
          ) : (
            <div className="space-y-6">
              {history.length > 0 && (
                <div>
                  <div className="flex items-center justify-between mb-2.5">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#7A4A22]">
                      <Clock className="w-3.5 h-3.5" /> Recent Searches
                    </span>
                    <button
                      type="button"
                      onClick={clearHistory}
                      className="inline-flex items-center gap-1 text-xs text-[#7A4A22]/80 hover:text-[#D64545]"
                    >
                      <Trash2 className="w-3 h-3" /> Clear history
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {history.map((item) => (
                      <button
                        key={item}
                        type="button"
                        onClick={() => handleQuickTerm(item)}
                        className="px-3.5 py-1.5 rounded-full bg-white border border-[#EFE2D5] text-xs font-medium text-[#1C1C1C] hover:border-[#D2622A] hover:text-[#D2622A] transition-colors"
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#7A4A22] mb-2.5">
                  <TrendingUp className="w-3.5 h-3.5 text-[#D2622A]" /> Popular Searches
                </span>
                <div className="flex flex-wrap gap-2">
                  {POPULAR_SEARCHES.map((term) => (
                    <button
                      key={term}
                      type="button"
                      onClick={() => handleQuickTerm(term)}
                      className="px-3.5 py-1.5 rounded-full bg-[#F6DCC6]/65 hover:bg-[#D2622A] hover:text-white text-xs font-medium text-[#7A4A22] transition-colors"
                    >
                      {term}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
