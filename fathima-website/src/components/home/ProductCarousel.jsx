import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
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
  if (!products.length) return null;

  return (
    <section className={`py-10 sm:py-14 ${bgClass}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-7">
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

          <Link
            to={viewAllTo}
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#1C1C1C] hover:text-[#D2622A] border-b border-[#1C1C1C]/30 hover:border-[#D2622A] pb-0.5 self-start sm:self-auto transition-colors"
          >
            <span>{viewAllLabel}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-5">
          {products.slice(0, 4).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
