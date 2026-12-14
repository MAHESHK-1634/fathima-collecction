import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Trash2 } from 'lucide-react';
import { PRODUCTS } from '../../data/products';
import { useWishlist } from '../../context/WishlistContext';
import { useCart } from '../../context/CartContext';
import { useToast } from '../../context/ToastContext';
import { formatPrice } from '../../utils/formatPrice';
import Breadcrumbs from '../../components/common/Breadcrumbs';
import EmptyState from '../../components/common/EmptyState';

export default function WishlistPage() {
  const { wishlistIds, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();
  const { showToast } = useToast();

  const savedProducts = wishlistIds
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter(Boolean);

  const handleMoveToCart = (product) => {
    if (!product.inStock) {
      showToast('This style is currently out of stock.', 'error');
      return;
    }
    addToCart(product, {
      size: product.sizes?.[0] || 'M',
      color: product.colors?.[0]?.name || 'Default',
      quantity: 1,
    });
    removeFromWishlist(product.id);
    showToast(`Moved ${product.name} to Shopping Bag`, 'success');
  };

  return (
    <div className="py-6 sm:py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <Breadcrumbs items={[{ label: 'Wishlist' }]} />

        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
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
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
            {savedProducts.map((product) => (
              <article
                key={product.id}
                className="bg-white rounded-[20px] border border-[#EFE2D5] shadow-card overflow-hidden flex flex-col"
              >
                <Link
                  to={`/product/${product.slug}`}
                  className="relative aspect-[3/4] bg-[#F6DCC6] overflow-hidden block"
                >
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className={`w-full h-full object-cover ${
                      product.imagePosition || 'object-top'
                    }`}
                  />
                  <button
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      removeFromWishlist(product.id);
                      showToast(`Removed ${product.name} from Wishlist`, 'info');
                    }}
                    aria-label={`Remove ${product.name} from wishlist`}
                    className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/95 border border-[#EFE2D5] flex items-center justify-center text-[#D64545] hover:bg-[#D64545] hover:text-white transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </Link>

                <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                  <div>
                    <p
                      className={`text-[11px] font-semibold uppercase tracking-wider mb-1 ${
                        product.inStock ? 'text-[#2E9E5B]' : 'text-[#D64545]'
                      }`}
                    >
                      {product.inStock ? 'In Stock' : 'Out of Stock'}
                    </p>
                    <Link
                      to={`/product/${product.slug}`}
                      className="text-sm font-medium text-[#1C1C1C] hover:text-[#D2622A] line-clamp-1 block"
                    >
                      {product.name}
                    </Link>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-sm font-semibold text-[#1C1C1C]">
                        {formatPrice(product.price)}
                      </span>
                      {product.mrp > product.price && (
                        <span className="text-xs text-[#7A4A22]/60 line-through">
                          {formatPrice(product.mrp)}
                        </span>
                      )}
                      {product.discountPercentage > 0 && (
                        <span className="px-2 py-0.5 rounded-full bg-[#F6DCC6] text-[#7A4A22] text-[10px] font-semibold">
                          {product.discountPercentage}% OFF
                        </span>
                      )}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleMoveToCart(product)}
                    disabled={!product.inStock}
                    className="w-full py-2.5 px-3 rounded-full bg-[#1C1C1C] hover:bg-[#D2622A] disabled:bg-[#1C1C1C]/40 text-white text-xs font-medium flex items-center justify-center gap-1.5 transition-colors min-h-[40px]"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    <span>{product.inStock ? 'Move to Cart' : 'Unavailable'}</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
