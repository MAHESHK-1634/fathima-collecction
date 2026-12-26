import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const SPECIAL_OFFERS = [
  {
    id: 'offer-under-799',
    eyebrow: 'Everyday Essentials',
    title: 'Under ₹799',
    subtitle: 'Airy chikankari kurtis & daily cottons',
    badge: 'Value Edit',
    image: '/images/offer-under-799.jpg',
    to: '/products?maxPrice=799',
  },
  {
    id: 'offer-under-999',
    eyebrow: 'Festive & Casual Edit',
    title: 'Under ₹999',
    subtitle: 'Embroidered kurtis & fusion dresses',
    badge: 'Best Deals',
    image: '/images/offer-under-999.jpg',
    to: '/products?maxPrice=999',
  },
];

export default function SpecialOfferSection() {
  return (
    <section aria-label="Special Offers" className="py-4 sm:py-7">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 sm:gap-3 mb-3.5 sm:mb-4">
          <div>
            <span className="font-script text-xl sm:text-2xl text-[#D2622A] block leading-none mb-1">
              Curated Picks
            </span>
            <div className="flex items-center gap-4">
              <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#1C1C1C]">
                Special Offers
              </h2>
              <span className="hidden sm:inline-block w-24 h-[1px] bg-[#7A4A22]/30" />
            </div>
          </div>

          <Link
            to="/products?maxPrice=999"
            className="hidden sm:inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold tracking-wider uppercase text-[#1C1C1C] hover:text-[#D2622A] border-b border-[#1C1C1C]/40 hover:border-[#D2622A] pb-0.5 self-start sm:self-auto transition-colors"
          >
            <span>Explore Deals</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Strictly 2 full-width reduced-height offer cards */}
        <div className="grid grid-cols-2 gap-3.5 sm:gap-6">
          {SPECIAL_OFFERS.map((offer) => (
            <Link
              key={offer.id}
              to={offer.to}
              className="group relative block h-[175px] sm:h-[225px] lg:h-[245px] w-full rounded-2xl overflow-hidden bg-[#EFE2D5] shadow-sm hover:shadow-xl transition-all duration-500"
            >
              <img
                src={offer.image}
                alt={`${offer.title} - ${offer.subtitle}`}
                loading="lazy"
                className="w-full h-full object-cover object-top sm:object-[50%_15%] transition-transform duration-700 group-hover:scale-105"
              />

              {/* Warm editorial scrim for crisp text legibility */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#1C1C1C]/90 via-[#1C1C1C]/20 to-transparent" />

              {/* Top pill badge */}
              <span className="absolute top-2.5 left-2.5 sm:top-4 sm:left-4 inline-flex items-center px-2.5 py-0.5 sm:py-1 rounded-full bg-[#FDF3EA]/95 backdrop-blur-sm text-[#7A4A22] text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider shadow-sm">
                {offer.badge}
              </span>

              {/* Bottom offer content & CTA */}
              <div className="absolute inset-x-0 bottom-0 p-3 sm:p-5 flex items-end justify-between gap-2 sm:gap-3">
                <div className="min-w-0">
                  <p className="text-[9.5px] sm:text-[11px] font-semibold uppercase tracking-[0.16em] text-[#FDF3EA]/80 mb-0.5 truncate">
                    {offer.eyebrow}
                  </p>
                  <h3 className="font-serif text-lg sm:text-3xl font-normal text-white leading-tight">
                    {offer.title}
                  </h3>
                  <p className="hidden sm:block text-xs sm:text-[13px] text-[#FDF3EA]/85 mt-1 line-clamp-1">
                    {offer.subtitle}
                  </p>
                </div>

                <span className="shrink-0 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-[#D2622A] group-hover:bg-white text-white group-hover:text-[#D2622A] flex items-center justify-center shadow-md transition-colors duration-300">
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
