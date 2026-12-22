import { Link } from 'react-router-dom';
import { Copy, Sparkles, ArrowRight } from 'lucide-react';
import { FLASH_OFFERS } from '../../data/banners';
import { useToast } from '../../context/ToastContext';

export default function FlashOffers() {
  const { showToast } = useToast();

  const handleCopy = (code) => {
    navigator.clipboard?.writeText(code);
    showToast(`Offer code ${code} copied to clipboard`, 'success');
  };

  return (
    <section aria-label="Flash offers" className="py-8 sm:py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
          <div>
            <span className="font-script text-xl sm:text-2xl text-[#D2622A] block leading-none mb-1">
              Exclusive Privileges
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-normal text-[#1C1C1C]">
              Flash Offers & Festive Codes
            </h2>
          </div>
          <Link
            to="/products?filter=sale"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#7A4A22] hover:text-[#D2622A] transition-colors"
          >
            View All Deals <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
          {FLASH_OFFERS.map((offer) => (
            <div
              key={offer.id}
              className={`${offer.bg} rounded-[22px] border border-[#EFE2D5] p-5 sm:p-6 flex flex-col justify-between gap-4 shadow-soft`}
            >
              <div>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/80 text-[#D2622A] text-[10px] font-semibold tracking-wider uppercase mb-3">
                  <Sparkles className="w-3 h-3 text-[#E8A317]" />
                  {offer.badge}
                </span>
                <h3 className="font-serif text-xl sm:text-2xl text-[#1C1C1C] leading-snug">
                  {offer.discount}
                </h3>
                <p className="text-sm font-medium text-[#7A4A22] mt-1">{offer.title}</p>
                <p className="text-xs text-[#7A4A22]/75 mt-0.5">{offer.subtitle}</p>
              </div>

              <div className="flex items-center justify-between gap-3 pt-2 border-t border-[#7A4A22]/15">
                <button
                  type="button"
                  onClick={() => handleCopy(offer.code)}
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-white border border-dashed border-[#D2622A]/60 text-xs font-semibold text-[#1C1C1C] hover:border-[#D2622A] transition-colors min-h-[38px]"
                >
                  <span>Code: {offer.code}</span>
                  <Copy className="w-3.5 h-3.5 text-[#D2622A]" />
                </button>

                <Link
                  to={offer.to}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#7A4A22] hover:text-[#D2622A]"
                >
                  Shop <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
