import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function CategoryCard({ category }) {
  return (
    <Link
      to={category.to || `/category/${category.slug}`}
      className="group relative block rounded-[20px] sm:rounded-[22px] overflow-hidden aspect-[4/5] bg-[#F6DCC6] shadow-card hover:shadow-elevated transition-all duration-300"
    >
      <img
        src={category.image}
        alt={category.name}
        loading="lazy"
        className={`w-full h-full object-cover ${
          category.imagePosition || 'object-top'
        } group-hover:scale-105 transition-transform duration-500 ease-out`}
      />

      {/* Rich bottom gradient matching reference screenshot */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#2E1A0B]/90 via-[#2E1A0B]/20 to-transparent"
      />

      <div className="absolute inset-x-0 bottom-0 p-3.5 sm:p-4 lg:p-5 flex items-end justify-between gap-2">
        <div className="min-w-0">
          <h3 className="font-serif text-base sm:text-lg lg:text-xl font-medium text-white leading-tight">
            {category.name}
          </h3>
          <p className="text-[11px] sm:text-xs text-[#F6DCC6]/90 mt-0.5 line-clamp-1">
            {category.tagline}
          </p>
        </div>

        <span className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#D2622A] text-white group-hover:bg-white group-hover:text-[#D2622A] flex items-center justify-center shrink-0 shadow-sm transition-colors">
          <ArrowRight className="w-4 h-4" />
        </span>
      </div>
    </Link>
  );
}
