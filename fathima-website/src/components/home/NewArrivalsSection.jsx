import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import ProductCard from '../products/ProductCard';

export default function NewArrivalsSection({ products = [] }) {
  const featured = products.slice(0, 4);

  return (
    <section aria-label="New arrivals" className="py-6 sm:py-14">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 space-y-4 sm:space-y-7">
        {/* Top Editorial Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D2622A] block">
              Our Collection
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#1C1C1C] leading-[1.12]">
              New Arrivals
            </h2>
            <p className="text-xs sm:text-sm text-[#7A4A22]/85 leading-relaxed max-w-xl">
              Discover the latest styles designed for the modern woman — breathable fabrics,
              festive zari, and effortless elegance.
            </p>
          </div>

          <Link
            to="/products?filter=new"
            className="hidden md:inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-[#1C1C1C] hover:bg-[#D2622A] text-white text-xs sm:text-sm font-medium transition-colors shadow-sm min-h-[44px] self-start md:self-auto shrink-0"
          >
            <span>Shop New Arrivals</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Full-Width 4-Product Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5 sm:gap-5 lg:gap-6">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* Mobile CTA placed after product list */}
        <div className="md:hidden pt-1 flex justify-center">
          <Link
            to="/products?filter=new"
            className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-full bg-[#1C1C1C] hover:bg-[#D2622A] text-white text-xs font-medium transition-colors shadow-sm min-h-[44px]"
          >
            <span>Shop New Arrivals</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
