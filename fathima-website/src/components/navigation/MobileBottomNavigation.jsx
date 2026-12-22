import { Link, useLocation } from 'react-router-dom';
import { Home, LayoutGrid, Search, Heart, User } from 'lucide-react';
import { useWishlist } from '../../context/WishlistContext';

export default function MobileBottomNavigation({ onOpenSearch }) {
  const location = useLocation();
  const { wishlistCount } = useWishlist();

  const isActive = (path) =>
    path === '/' ? location.pathname === '/' : location.pathname.startsWith(path);

  return (
    <nav
      aria-label="Mobile bottom navigation"
      className="fixed bottom-0 inset-x-0 z-40 lg:hidden bg-white/95 backdrop-blur-md border-t border-[#EFE2D5] shadow-[0_-4px_20px_rgba(28,28,28,0.06)] px-2 py-1"
    >
      <div className="grid grid-cols-5 items-center max-w-md mx-auto">
        <Link
          to="/"
          className={`flex flex-col items-center justify-center py-1.5 min-h-[48px] text-[11px] font-medium transition-colors ${
            isActive('/') ? 'text-[#D2622A]' : 'text-[#7A4A22]'
          }`}
        >
          <Home className="w-5 h-5 mb-0.5" />
          <span>Home</span>
        </Link>

        <Link
          to="/products"
          className={`flex flex-col items-center justify-center py-1.5 min-h-[48px] text-[11px] font-medium transition-colors ${
            isActive('/products') || isActive('/category') ? 'text-[#D2622A]' : 'text-[#7A4A22]'
          }`}
        >
          <LayoutGrid className="w-5 h-5 mb-0.5" />
          <span>Categories</span>
        </Link>

        <button
          type="button"
          onClick={onOpenSearch}
          className="flex flex-col items-center justify-center py-1.5 min-h-[48px] text-[11px] font-medium text-[#7A4A22] hover:text-[#D2622A] transition-colors"
        >
          <Search className="w-5 h-5 mb-0.5" />
          <span>Search</span>
        </button>

        <Link
          to="/wishlist"
          className={`relative flex flex-col items-center justify-center py-1.5 min-h-[48px] text-[11px] font-medium transition-colors ${
            isActive('/wishlist') ? 'text-[#D2622A]' : 'text-[#7A4A22]'
          }`}
        >
          <span className="relative">
            <Heart className="w-5 h-5 mb-0.5" />
            {wishlistCount > 0 && (
              <span className="absolute -top-1.5 -right-2 min-w-[16px] h-4 px-1 rounded-full bg-[#D2622A] text-white text-[10px] font-semibold flex items-center justify-center">
                {wishlistCount}
              </span>
            )}
          </span>
          <span>Wishlist</span>
        </Link>

        <Link
          to="/account"
          className={`flex flex-col items-center justify-center py-1.5 min-h-[48px] text-[11px] font-medium transition-colors ${
            isActive('/account') || isActive('/login') ? 'text-[#D2622A]' : 'text-[#7A4A22]'
          }`}
        >
          <User className="w-5 h-5 mb-0.5" />
          <span>Account</span>
        </Link>
      </div>
    </nav>
  );
}
