import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, Search, User, Heart, ShoppingBag } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import AnnouncementBar from '../navigation/AnnouncementBar';
import NavigationMenu from '../navigation/NavigationMenu';
import MobileDrawer from '../navigation/MobileDrawer';

export default function Header({ onOpenSearch }) {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const { itemCount } = useCart();
  const { wishlistCount } = useWishlist();
  const location = useLocation();

  const isHome = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Over the dark bronze-gold hero on homepage before scroll, header renders with ivory text
  const isOverHero = isHome && !scrolled;

  return (
    <>
      <AnnouncementBar />

      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          isOverHero
            ? 'bg-gradient-to-r from-[#4B2C14]/95 via-[#683E1D]/92 to-[#7A4A22]/90 backdrop-blur-md border-b border-white/10'
            : 'bg-[#FDF3EA]/95 backdrop-blur-md border-b border-[#EFE2D5] shadow-soft'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-4">
          {/* Mobile Menu + Brand Wordmark */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
              className={`lg:hidden w-11 h-11 -ml-2 rounded-full flex items-center justify-center transition-colors ${
                isOverHero
                  ? 'text-white hover:bg-white/10'
                  : 'text-[#1C1C1C] hover:bg-[#F6DCC6]/60'
              }`}
            >
              <Menu className="w-5 h-5" />
            </button>

            <Link
              to="/"
              className="flex flex-col leading-none group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D2622A] rounded-lg px-1 py-0.5"
            >
              <span
                className={`font-serif text-xl sm:text-2xl font-semibold tracking-[0.06em] transition-colors ${
                  isOverHero ? 'text-[#FDF3EA]' : 'text-[#1C1C1C]'
                }`}
              >
                FATHIMA
              </span>
              <span
                className={`text-[9px] sm:text-[10px] tracking-[0.26em] uppercase font-medium mt-0.5 transition-colors ${
                  isOverHero ? 'text-[#F6DCC6]/90' : 'text-[#7A4A22]'
                }`}
              >
                Ladis Collection
              </span>
            </Link>
          </div>

          {/* Center Desktop Navigation */}
          <NavigationMenu isOverHero={isOverHero} />

          {/* Right Action Icons */}
          <div className="flex items-center gap-1 sm:gap-2">
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="Search products"
              className={`w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center transition-colors ${
                isOverHero
                  ? 'text-[#FDF3EA] hover:bg-white/10'
                  : 'text-[#1C1C1C] hover:bg-[#F6DCC6]/60 hover:text-[#D2622A]'
              }`}
            >
              <Search className="w-[19px] h-[19px]" />
            </button>

            <Link
              to="/account"
              aria-label="My Account"
              className={`hidden sm:flex w-10 h-10 sm:w-11 sm:h-11 rounded-full items-center justify-center transition-colors ${
                isOverHero
                  ? 'text-[#FDF3EA] hover:bg-white/10'
                  : 'text-[#1C1C1C] hover:bg-[#F6DCC6]/60 hover:text-[#D2622A]'
              }`}
            >
              <User className="w-[19px] h-[19px]" />
            </Link>

            <Link
              to="/wishlist"
              aria-label={`Wishlist (${wishlistCount} items)`}
              className={`hidden sm:flex relative w-10 h-10 sm:w-11 sm:h-11 rounded-full items-center justify-center transition-colors ${
                isOverHero
                  ? 'text-[#FDF3EA] hover:bg-white/10'
                  : 'text-[#1C1C1C] hover:bg-[#F6DCC6]/60 hover:text-[#D2622A]'
              }`}
            >
              <Heart className="w-[19px] h-[19px]" />
              {wishlistCount > 0 && (
                <span className="absolute top-1.5 right-1.5 min-w-[17px] h-[17px] px-1 rounded-full bg-[#D2622A] text-white text-[10px] font-semibold flex items-center justify-center">
                  {wishlistCount}
                </span>
              )}
            </Link>

            <Link
              to="/cart"
              aria-label={`Shopping Cart (${itemCount} items)`}
              className={`relative w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center transition-colors ${
                isOverHero
                  ? 'text-[#FDF3EA] hover:bg-white/10'
                  : 'text-[#1C1C1C] hover:bg-[#F6DCC6]/60 hover:text-[#D2622A]'
              }`}
            >
              <ShoppingBag className="w-[19px] h-[19px]" />
              <span
                className={`absolute top-1.5 right-1.5 min-w-[17px] h-[17px] px-1 rounded-full text-[10px] font-semibold flex items-center justify-center ${
                  itemCount > 0
                    ? 'bg-[#D2622A] text-white'
                    : isOverHero
                    ? 'bg-[#FDF3EA]/90 text-[#1C1C1C]'
                    : 'bg-[#1C1C1C] text-white'
                }`}
              >
                {itemCount}
              </span>
            </Link>
          </div>
        </div>
      </header>

      <MobileDrawer isOpen={drawerOpen} onClose={() => setDrawerOpen(false)} />
    </>
  );
}
