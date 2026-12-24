import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { CATEGORIES } from '../../data/categories';
import CategoryCard from './CategoryCard';

const CATEGORY_TILES = [
  ...CATEGORIES,
  {
    id: 'anarkali-gowns',
    name: 'Anarkali Gowns',
    slug: 'dresses',
    to: '/category/dresses',
    tagline: 'Flared Festive Charm',
    image: '/images/prod-terracotta-anarkali.jpg',
  },
  {
    id: 'organza-sarees',
    name: 'Organza Sarees',
    slug: 'sarees',
    to: '/category/sarees',
    tagline: 'Featherlight Drapes',
    image: '/images/prod-rose-organza-saree.jpg',
  },
];

export default function ShopByCategory() {
  return (
    <section aria-label="Shop by category" className="py-6 sm:py-14">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 sm:gap-3 mb-4 sm:mb-7">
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
            className="hidden sm:inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold tracking-wider uppercase text-[#1C1C1C] hover:text-[#D2622A] border-b border-[#1C1C1C]/40 hover:border-[#D2622A] pb-0.5 self-start sm:self-auto transition-colors"
          >
            <span>View All</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5 sm:gap-5">
          {CATEGORY_TILES.map((category) => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </div>

        {/* Mobile CTA placed after category list */}
        <div className="sm:hidden mt-6 flex justify-center">
          <Link
            to="/products"
            className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-full bg-[#1C1C1C] hover:bg-[#D2622A] text-white text-xs font-medium transition-colors shadow-sm min-h-[44px]"
          >
            <span>View All Categories</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
