import { Link, useNavigate } from 'react-router-dom';
import { Heart, Lock } from 'lucide-react';
import { PRODUCTS } from '../../data/products';
import { useAuth } from '../../context/AuthContext';
import { useWishlist } from '../../context/WishlistContext';
import Breadcrumbs from '../../components/common/Breadcrumbs';
import ProductCard from '../../components/products/ProductCard';
import EmptyState from '../../components/common/EmptyState';

export default function WishlistPage() {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const { wishlistIds } = useWishlist();

  if (!isAuthenticated) {
    return (
      <div className="py-3.5 sm:py-10">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 space-y-4 sm:space-y-6">
          <Breadcrumbs items={[{ label: 'Wishlist' }]} />
          <EmptyState
            icon={Lock}
            title="Sign In to View Your Wishlist"
            description="Please sign in to your customer account to save favourite styles and view your personal wishlist."
            actionLabel="Sign In to Continue"
            onAction={() => navigate('/login', { state: { from: '/wishlist' } })}
          />
        </div>
      </div>
    );
  }

  const savedProducts = wishlistIds
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter(Boolean);

  return (
    <div className="py-4 sm:py-10 pb-24 lg:pb-12">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 space-y-4 sm:space-y-6">
        <Breadcrumbs items={[{ label: 'Wishlist' }]} />

        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 sm:gap-3">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D2622A]">
              Saved Favourites
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl text-[#1C1C1C] mt-1">
              My Wishlist ({savedProducts.length})
            </h1>
          </div>
          {savedProducts.length > 0 && (
            <Link
              to="/products"
              className="text-xs sm:text-sm font-semibold text-[#7A4A22] hover:text-[#D2622A]"
            >
              Continue Shopping →
            </Link>
          )}
        </div>

        {savedProducts.length === 0 ? (
          <EmptyState
            icon={Heart}
            title="Your Wishlist is Empty"
            description="Tap the heart icon on any saree, dress, or co-ord set to save your festive favourites here."
            actionLabel="Explore Collections"
            actionTo="/products"
          />
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5 sm:gap-5 lg:gap-6">
            {savedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
