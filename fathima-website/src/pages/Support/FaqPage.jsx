import { useMemo, useState } from 'react';
import { Search, ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../../data/support';
import Breadcrumbs from '../../components/common/Breadcrumbs';
import EmptyState from '../../components/common/EmptyState';

const FAQ_CATEGORIES = [
  'All',
  'Orders',
  'Payments',
  'Cash on Delivery',
  'Shipping',
  'Returns',
  'Exchanges',
  'Products',
  'Account',
];

export default function FaqPage() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [openId, setOpenId] = useState(FAQ_ITEMS[0].id);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FAQ_ITEMS.filter((item) => {
      if (category !== 'All' && item.category !== category) return false;
      if (
        q &&
        !item.question.toLowerCase().includes(q) &&
        !item.answer.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [query, category]);

  return (
    <div className="py-3.5 sm:py-10">
      <div className="max-w-4xl mx-auto px-3 sm:px-6 lg:px-8 space-y-4 sm:space-y-6">
        <Breadcrumbs items={[{ label: 'FAQ' }]} />

        <div className="bg-white rounded-[22px] sm:rounded-[24px] border border-[#EFE2D5] p-4 sm:p-8 shadow-soft space-y-5">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D2622A]">
              Help Center (Editable Sample FAQ)
            </span>
            <h1 className="font-serif text-2xl sm:text-4xl text-[#1C1C1C] mt-1">
              Frequently Asked Questions
            </h1>
          </div>

          <div className="relative">
            <Search className="w-4 h-4 text-[#7A4A22] absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search questions about orders, COD, returns, sarees..."
              aria-label="Search FAQ"
              className="w-full h-11 pl-11 pr-4 rounded-full bg-[#FDF3EA] border border-[#EFE2D5] text-sm focus:outline-none focus:border-[#D2622A]"
            />
          </div>

          <div className="flex sm:flex-wrap gap-2 overflow-x-auto no-scrollbar pb-1 -mx-1 px-1">
            {FAQ_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`shrink-0 px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors min-h-[38px] ${
                  category === cat
                    ? 'bg-[#1C1C1C] text-white border-[#1C1C1C]'
                    : 'bg-[#FDF3EA] text-[#7A4A22] border-[#EFE2D5] hover:border-[#D2622A]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {filtered.length === 0 ? (
          <EmptyState
            icon={Search}
            title="No Matching FAQ Found"
            description="Try a different keyword or select All categories."
            actionLabel="Show All FAQs"
            onAction={() => {
              setQuery('');
              setCategory('All');
            }}
          />
        ) : (
          <div className="space-y-3">
            {filtered.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div
                  key={item.id}
                  className="bg-white rounded-[20px] border border-[#EFE2D5] overflow-hidden shadow-xs"
                >
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? '' : item.id)}
                    aria-expanded={isOpen}
                    className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left"
                  >
                    <div>
                      <span className="text-[10px] font-semibold uppercase tracking-wider text-[#D2622A] block">
                        {item.category}
                      </span>
                      <span className="font-serif text-base sm:text-lg text-[#1C1C1C]">
                        {item.question}
                      </span>
                    </div>
                    <ChevronDown
                      className={`w-5 h-5 text-[#7A4A22] shrink-0 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 text-xs sm:text-sm text-[#7A4A22] leading-relaxed border-t border-[#EFE2D5]/60 pt-3">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
