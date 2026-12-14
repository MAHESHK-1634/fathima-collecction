import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { CATEGORIES } from '../../data/categories';
import CategoryCard from './CategoryCard';

export default function ShopByCategory() {
  return (
    <section aria-label="Shop by category" className="py-10 sm:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-7">
          <div>
            <span className="font-script text-xl sm:text-2xl text-[#D2622A] block leading-none mb-1">
              Shop by
            </span>
            <div className="flex items-center gap-4">
              <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#1C1C1C]">
                Category
              </h2>
              <span className="hidden sm:inline-block w-24 h-[1px] bg-[#7A4A22]/30" />
            </div>
          </div>

          <Link
            to="/products"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold tracking-wider uppercase text-[#1C1C1C] hover:text-[#D2622A] border-b border-[#1C1C1C]/40 hover:border-[#D2622A] pb-0.5 self-start sm:self-auto transition-colors"
          >
            <span>View All</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-5">
          {CATEGORIES.map((category) => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </div>
      </div>
    </section>
  );
}
