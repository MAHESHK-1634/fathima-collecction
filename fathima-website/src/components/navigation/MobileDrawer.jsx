import { Link } from 'react-router-dom';
import { X, ChevronRight, Heart, User, MessageCircle, Sparkles } from 'lucide-react';
import { BRAND_CONFIG } from '../../styles/designTokens';
import { useWishlist } from '../../context/WishlistContext';

const MOBILE_LINKS = [
  { label: 'Home', to: '/', hideArrow: true },
  { label: 'New Arrivals', to: '/products?filter=new', badge: 'NEW' },
  { label: 'Sarees', to: '/category/sarees' },
  { label: 'Festive Wear', to: '/category/festive-wear' },
  { label: 'Dresses & Anarkalis', to: '/category/dresses' },
  { label: 'Co-ord Sets', to: '/category/co-ords' },
  { label: 'Tops & Kurtis', to: '/category/tops' },
  { label: 'Ethnic Wear', to: '/category/ethnic-wear' },
  { label: 'Festive Sale', to: '/products?filter=sale', accent: true },
  { label: 'About Us', to: '/about', hideArrow: true },
  { label: 'Contact Us', to: '/contact', hideArrow: true },
];

export default function MobileDrawer({ isOpen, onClose }) {
  const { wishlistCount } = useWishlist();

  if (!isOpen) return null;

  const whatsappUrl = `https://wa.me/${BRAND_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    'Hello Fathima Ladis Collection, I need help choosing an outfit.'
  )}`;

  return (
    <div
      className="fixed inset-0 z-50 lg:hidden flex"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation menu"
    >
      <div
        className="fixed inset-0 bg-[#1C1C1C]/50 backdrop-blur-xs"
        onClick={onClose}
        aria-hidden="true"
      />

      <aside className="relative w-[84%] max-w-xs bg-[#FDF3EA] h-full shadow-elevated flex flex-col justify-between overflow-y-auto z-10">
        <div>
          <div className="flex items-center justify-between px-5 py-4 border-b border-[#EFE2D5] bg-white">
            <div>
              <p className="font-serif text-lg font-semibold tracking-wide text-[#1C1C1C]">
                FATHIMA
              </p>
              <p className="text-[10px] tracking-[0.22em] uppercase text-[#7A4A22]">
                Ladis Collection
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close navigation menu"
              className="w-11 h-11 rounded-full bg-[#FDF3EA] flex items-center justify-center text-[#1C1C1C] hover:bg-[#F6DCC6]"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="px-4 py-3 bg-[#F6DCC6]/55 border-b border-[#EFE2D5] flex items-center gap-2 text-xs text-[#7A4A22]">
            <Sparkles className="w-4 h-4 text-[#D2622A] shrink-0" />
            <span>Free Express Shipping above ₹999</span>
          </div>

          <nav className="p-4 space-y-1">
            {MOBILE_LINKS.map((item) => (
              <Link
                key={item.label}
                to={item.to}
                onClick={onClose}
                className={`flex items-center justify-between px-3.5 py-3 rounded-2xl text-sm font-medium min-h-[44px] transition-colors ${
                  item.accent
                    ? 'bg-[#D2622A]/10 text-[#D2622A]'
                    : 'text-[#1C1C1C] hover:bg-white'
                }`}
              >
                <span className="flex items-center gap-2">
                  {item.label}
                  {item.badge && (
                    <span className="px-2 py-0.5 text-[10px] font-semibold rounded-full bg-[#E8A317]/20 text-[#7A4A22]">
                      {item.badge}
                    </span>
                  )}
                </span>
                {!item.hideArrow && (
                  <ChevronRight className="w-4 h-4 text-[#7A4A22]/60" />
                )}
              </Link>
            ))}
          </nav>
        </div>

        <div className="px-6 py-3.5 border-t border-[#EFE2D5] bg-white flex items-center justify-around">
          <Link
            to="/account"
            onClick={onClose}
            aria-label="Account"
            title="Account"
            className="w-11 h-11 rounded-full bg-[#FDF3EA] border border-[#EFE2D5] flex items-center justify-center text-[#7A4A22] hover:text-[#D2622A] hover:border-[#D2622A] transition-colors"
          >
            <User className="w-5 h-5" />
          </Link>

          <Link
            to="/wishlist"
            onClick={onClose}
            aria-label="Wishlist"
            title="Wishlist"
            className="relative w-11 h-11 rounded-full bg-[#FDF3EA] border border-[#EFE2D5] flex items-center justify-center text-[#D2622A] hover:border-[#D2622A] transition-colors"
          >
            <Heart className="w-5 h-5" />
            {wishlistCount > 0 && (
              <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-[#D2622A] text-white text-[10px] font-semibold flex items-center justify-center">
                {wishlistCount}
              </span>
            )}
          </Link>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp Stylist Support"
            title="WhatsApp Stylist Support"
            className="w-11 h-11 rounded-full bg-[#25D366]/12 border border-[#25D366]/30 flex items-center justify-center text-[#25D366] hover:bg-[#25D366] hover:text-white transition-colors"
          >
            <MessageCircle className="w-5 h-5" />
          </a>
        </div>
      </aside>
    </div>
  );
}
