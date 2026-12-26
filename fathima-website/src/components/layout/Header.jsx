import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, Search, User, Heart, ShoppingBag } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import AnnouncementBar from '../navigation/AnnouncementBar';
import NavigationMenu from '../navigation/NavigationMenu';
import MobileDrawer from '../navigation/MobileDrawer';
import BrandLogo from '../common/BrandLogo';

export default function Header({ onOpenSearch }) {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const { itemCount } = useCart();
  const { wishlistCount } = useWishlist();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <AnnouncementBar />

      <header
        className={`sticky top-0 z-40 transition-all duration-300 bg-gradient-to-r from-[#4B2C14]/95 via-[#683E1D]/95 to-[#7A4A22]/95 backdrop-blur-md border-b border-white/10 ${
          scrolled
            ? 'shadow-[0_6px_26px_-4px_rgba(43,23,10,0.35)]'
            : 'shadow-[0_2px_12px_-2px_rgba(43,23,10,0.18)]'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-4">
          {/* Mobile Menu + Brand Wordmark */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
              className="lg:hidden w-10 h-10 -ml-2 rounded-full flex items-center justify-center text-[#FDF3EA] hover:bg-white/10 transition-colors"
            >
              <Menu className="w-5 h-5" />
            </button>

            <Link
              to="/"
              className="group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F4C762] rounded-lg py-0.5"
            >
              <BrandLogo variant="lockup" theme="hero" subtitle="Collections" />
            </Link>
          </div>

          {/* Center Desktop Navigation */}
          <NavigationMenu isOverHero={true} />

          {/* Right Action Icons */}
          <div className="flex items-center gap-1 sm:gap-2">
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="Search products"
              className="w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center text-[#FDF3EA] hover:bg-white/10 transition-colors"
            >
              <Search className="w-[19px] h-[19px]" />
            </button>

            <Link
              to="/account"
              aria-label="My Account"
              className="hidden sm:flex w-10 h-10 sm:w-11 sm:h-11 rounded-full items-center justify-center text-[#FDF3EA] hover:bg-white/10 transition-colors"
            >
              <User className="w-[19px] h-[19px]" />
            </Link>

            <Link
              to="/wishlist"
              aria-label={`Wishlist (${wishlistCount} items)`}
              className="hidden sm:flex relative w-10 h-10 sm:w-11 sm:h-11 rounded-full items-center justify-center text-[#FDF3EA] hover:bg-white/10 transition-colors"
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
              className="relative w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center text-[#FDF3EA] hover:bg-white/10 transition-colors"
            >
              <ShoppingBag className="w-[19px] h-[19px]" />
              <span
                className={`absolute top-1.5 right-1.5 min-w-[17px] h-[17px] px-1 rounded-full text-[10px] font-semibold flex items-center justify-center ${
                  itemCount > 0 ? 'bg-[#D2622A] text-white' : 'bg-[#FDF3EA]/90 text-[#1C1C1C]'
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
