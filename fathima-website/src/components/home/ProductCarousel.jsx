import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import ProductCard from '../products/ProductCard';

export default function ProductCarousel({
  eyebrow,
  title,
  subtitle,
  viewAllTo = '/products',
  viewAllLabel = 'View All',
  products = [],
  bgClass = '',
}) {
  const trackRef = useRef(null);

  if (!products.length) return null;

  const visibleList = products.slice(0, 8);

  const handleScroll = (direction) => {
    if (!trackRef.current) return;
    const distance = Math.max(240, trackRef.current.clientWidth * 0.72);
    trackRef.current.scrollBy({ left: direction * distance, behavior: 'smooth' });
  };

  return (
    <section className={`py-6 sm:py-14 ${bgClass}`}>
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 sm:gap-3 mb-4 sm:mb-7">
          <div>
            {eyebrow && (
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D2622A] block mb-1.5">
                {eyebrow}
              </span>
            )}
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-normal text-[#1C1C1C]">
              {title}
            </h2>
            {subtitle && (
              <p className="text-xs sm:text-sm text-[#7A4A22]/80 mt-1 max-w-lg">{subtitle}</p>
            )}
          </div>

          <div className="hidden sm:flex items-center gap-3 self-start sm:self-auto">
            {visibleList.length > 2 && (
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => handleScroll(-1)}
                  aria-label={`Scroll ${title} left`}
                  className="w-9 h-9 rounded-full bg-white border border-[#EFE2D5] hover:border-[#D2622A] text-[#1C1C1C] hover:text-[#D2622A] flex items-center justify-center transition-colors shadow-xs"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => handleScroll(1)}
                  aria-label={`Scroll ${title} right`}
                  className="w-9 h-9 rounded-full bg-white border border-[#EFE2D5] hover:border-[#D2622A] text-[#1C1C1C] hover:text-[#D2622A] flex items-center justify-center transition-colors shadow-xs"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}

            <Link
              to={viewAllTo}
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#1C1C1C] hover:text-[#D2622A] border-b border-[#1C1C1C]/30 hover:border-[#D2622A] pb-0.5 transition-colors"
            >
              <span>{viewAllLabel}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Manual horizontal right-to-left swipeable carousel (never auto-slides) */}
        <div
          ref={trackRef}
          className="flex items-stretch gap-3 sm:gap-5 overflow-x-auto snap-x snap-mandatory scroll-smooth no-scrollbar pb-1 -mx-3 px-3 sm:mx-0 sm:px-0"
        >
          {visibleList.map((product) => (
            <div
              key={product.id}
              className="w-[46.5%] min-w-[162px] sm:w-[46%] md:w-[calc(25%-15px)] shrink-0 snap-start flex [&>*]:w-full"
            >
              <ProductCard product={product} />
            </div>
          ))}
        </div>

        {/* Mobile CTA placed after product list */}
        <div className="sm:hidden mt-5 flex justify-center">
          <Link
            to={viewAllTo}
            className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-full bg-[#1C1C1C] hover:bg-[#D2622A] text-white text-xs font-medium transition-colors shadow-sm min-h-[44px]"
          >
            <span>{viewAllLabel}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
