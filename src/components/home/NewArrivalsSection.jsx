import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import ProductCard from '../products/ProductCard';

export default function NewArrivalsSection({ products = [] }) {
  const featured = products.slice(0, 4);

  return (
    <section aria-label="New arrivals" className="py-10 sm:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Editorial Intro Column matching reference */}
          <div className="lg:col-span-3 lg:sticky lg:top-24 space-y-4">
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#7A4A22]/80 block">
              Our Collection
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#1C1C1C] leading-[1.12]">
              New
              <br className="hidden lg:block" /> Arrivals
            </h2>
            <p className="text-sm text-[#7A4A22]/85 leading-relaxed max-w-xs">
              Discover the latest styles designed for the modern woman — breathable fabrics,
              festive zari, and effortless elegance.
            </p>
            <div className="pt-2">
              <Link
                to="/products?filter=new"
                className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-[#1C1C1C] hover:bg-[#D2622A] text-white text-xs sm:text-sm font-medium transition-colors shadow-sm min-h-[44px]"
              >
                <span>Shop New Arrivals</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Right 4-Product Grid */}
          <div className="lg:col-span-9 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-5">
            {featured.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
