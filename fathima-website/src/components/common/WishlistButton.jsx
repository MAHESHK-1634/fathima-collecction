import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Heart } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useWishlist } from '../../context/WishlistContext';
import { useToast } from '../../context/ToastContext';

export default function WishlistButton({ productId, productName, className = '' }) {
  const navigate = useNavigate();
  const location = useLocation();
  const { isAuthenticated } = useAuth();
  const { isWishlisted, toggleWishlist, requestWishlistAuth } = useWishlist();
  const { showToast } = useToast();
  const [popping, setPopping] = useState(false);

  const active = isWishlisted(productId);

  const handleClick = (e) => {
    e.preventDefault();
    e.stopPropagation();

    if (!isAuthenticated) {
      requestWishlistAuth(productId, productName);
      showToast('Please sign in to save favourites to your Wishlist.', 'info');
      navigate('/login', {
        state: { from: `${location.pathname}${location.search}` },
      });
      return;
    }

    setPopping(true);
    setTimeout(() => setPopping(false), 350);
    const added = toggleWishlist(productId);
    showToast(
      added
        ? `Saved ${productName || 'item'} to your Wishlist`
        : `Removed ${productName || 'item'} from Wishlist`,
      added ? 'success' : 'info'
    );
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={active ? `Remove ${productName} from wishlist` : `Add ${productName} to wishlist`}
      aria-pressed={active}
      className={`w-9 h-9 min-w-[36px] min-h-[36px] rounded-full bg-white/95 backdrop-blur-sm border border-[#EFE2D5] shadow-sm flex items-center justify-center transition-all duration-200 hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D2622A] ${
        popping ? 'animate-heart-pop' : ''
      } ${className}`}
    >
      <Heart
        className={`w-4 h-4 transition-colors ${
          active ? 'fill-[#D2622A] text-[#D2622A]' : 'text-[#7A4A22]'
        }`}
      />
    </button>
  );
}
