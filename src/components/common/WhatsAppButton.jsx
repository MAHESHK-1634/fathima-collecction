import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowUp, Mail, MessageCircle } from 'lucide-react';
import { BRAND_CONFIG } from '../../styles/designTokens';

export default function FloatingActions() {
  const [showTop, setShowTop] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 360);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const whatsappUrl = `https://wa.me/${BRAND_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    'Hello Fathima Ladis Collection, I would like assistance with your fashion collection.'
  )}`;

  // Lift floating buttons above sticky mobile action bar on cart/product pages
  const hasMobileStickyBar = pathname === '/cart' || pathname.startsWith('/product/');
  const mobileBottomCls = hasMobileStickyBar ? 'bottom-36' : 'bottom-20';

  return (
    <div
      className={`fixed ${mobileBottomCls} lg:bottom-6 right-4 sm:right-6 z-40 flex flex-col items-end gap-2.5`}
    >
      {showTop && (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Scroll to top"
          title="Back to top"
          className="w-11 h-11 rounded-full bg-white text-[#1C1C1C] border border-[#EFE2D5] shadow-elevated flex items-center justify-center hover:bg-[#FDF3EA] hover:border-[#D2622A] transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D2622A]"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      )}

      <Link
        to="/contact"
        aria-label="Contact Us"
        title="Contact customer support"
        className="group flex items-center gap-2 rounded-full bg-[#D2622A] hover:bg-[#B64F1D] text-white p-3 sm:px-4 sm:py-2.5 shadow-elevated text-xs font-medium tracking-wide transition-all min-w-[44px] min-h-[44px] justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#D2622A]"
      >
        <Mail className="w-4 h-4 shrink-0" />
        <span className="hidden sm:inline">Contact Us</span>
      </Link>

      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        title="Order or enquire on WhatsApp"
        className="group flex items-center gap-2 rounded-full bg-[#25D366] hover:bg-[#1FB858] text-white p-3 sm:px-4 sm:py-2.5 shadow-elevated text-xs font-medium transition-all min-w-[44px] min-h-[44px] justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#25D366]"
      >
        <MessageCircle className="w-5 h-5 shrink-0 fill-white/15" />
        <span className="hidden sm:inline">WhatsApp</span>
      </a>
    </div>
  );
}
