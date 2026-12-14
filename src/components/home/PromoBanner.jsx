import { Link } from 'react-router-dom';
import { ArrowRight, Heart } from 'lucide-react';
import { PROMO_BANNER } from '../../data/banners';

const CUSTOMER_AVATARS = [
  '/images/prod-yellow-festive.jpg',
  '/images/prod-purple-saree.jpg',
  '/images/prod-floral-coord.jpg',
  '/images/prod-olive-anarkali.jpg',
];

export default function PromoBanner() {
  return (
    <section aria-label="Seasonal sale promotion" className="py-8 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-[24px] sm:rounded-[28px] overflow-hidden bg-gradient-to-r from-[#F6DCC6] via-[#F9E6D6] to-[#FDF3EA] border border-[#EFE2D5] shadow-soft">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
            {/* Left Sale Copy */}
            <div className="lg:col-span-5 p-6 sm:p-10 space-y-4">
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D2622A] block">
                {PROMO_BANNER.eyebrow}
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-[#1C1C1C] leading-tight">
                {PROMO_BANNER.title}
              </h2>
              <p className="text-sm text-[#7A4A22] leading-relaxed max-w-sm">
                {PROMO_BANNER.subtitle}
              </p>
              <div className="pt-1">
                <Link
                  to={PROMO_BANNER.ctaTo}
                  className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-[#D2622A] hover:bg-[#B64F1D] text-white text-xs sm:text-sm font-medium shadow-sm transition-colors min-h-[44px]"
                >
                  <span>{PROMO_BANNER.ctaLabel}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Center Social Proof */}
            <div className="lg:col-span-4 px-6 pb-6 lg:py-8 flex flex-col items-start lg:items-center text-left lg:text-center space-y-3">
              <span className="font-script text-2xl text-[#7A4A22]">
                {PROMO_BANNER.scriptLabel}
              </span>

              <div className="flex items-center -space-x-3">
                {CUSTOMER_AVATARS.map((src, idx) => (
                  <img
                    key={src}
                    src={src}
                    alt={`Happy customer ${idx + 1}`}
                    loading="lazy"
                    className="w-12 h-12 rounded-full object-cover object-top border-2 border-[#FDF3EA] shadow-sm"
                  />
                ))}
                <span className="w-12 h-12 rounded-full bg-[#D2622A] text-white text-xs font-semibold flex items-center justify-center border-2 border-[#FDF3EA] shadow-sm">
                  {PROMO_BANNER.extraCount}
                </span>
              </div>

              <p className="text-xs sm:text-sm text-[#1C1C1C]/85 max-w-[230px] leading-snug">
                {PROMO_BANNER.socialProofText}{' '}
                <Heart className="inline w-3.5 h-3.5 fill-[#D2622A] text-[#D2622A]" />
              </p>
            </div>

            {/* Right Editorial Decor Still Life */}
            <div className="lg:col-span-3 h-52 sm:h-64 lg:h-full min-h-[240px]">
              <img
                src={PROMO_BANNER.image}
                alt="Warm pampas grass and draped cream silk decor"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
