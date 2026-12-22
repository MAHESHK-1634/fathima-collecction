import { Link } from 'react-router-dom';
import { ShoppingBag, Star } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useToast } from '../../context/ToastContext';
import { calculateDiscountPercent, formatPrice } from '../../utils/formatPrice';
import WishlistButton from '../common/WishlistButton';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const { showToast } = useToast();

  const discount = calculateDiscountPercent(product.mrp, product.price);
  const secondaryImage = product.images?.[1];

  const handleQuickAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!product.inStock) {
      showToast('This style is currently out of stock.', 'error');
      return;
    }
    addToCart(product, {
      size: product.sizes?.[0] || 'M',
      color: product.colors?.[0]?.name || 'Default',
      quantity: 1,
    });
    showToast(`Added ${product.name} to Bag`, 'success');
  };

  return (
    <article className="group bg-white rounded-[20px] border border-[#EFE2D5] shadow-card hover:shadow-elevated transition-all duration-300 overflow-hidden flex flex-col">
      <Link
        to={`/product/${product.slug}`}
        className="relative block aspect-[3/4] bg-[#F6DCC6]/55 overflow-hidden"
      >
        <img
          src={product.images?.[0]}
          alt={product.name}
          loading="lazy"
          className={`w-full h-full object-cover ${
            product.imagePosition || 'object-top'
          } transition-all duration-500 ease-out ${
            secondaryImage ? 'group-hover:opacity-0' : 'group-hover:scale-105'
          }`}
        />

        {secondaryImage && (
          <img
            src={secondaryImage}
            alt={`${product.name} alternate view`}
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover object-top opacity-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500 ease-out"
          />
        )}

        {/* Top Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
          {!product.inStock ? (
            <span className="px-2.5 py-1 rounded-full bg-[#1C1C1C]/85 text-white text-[10px] font-medium tracking-wider uppercase">
              Sold Out
            </span>
          ) : product.isNew ? (
            <span className="px-2.5 py-1 rounded-full bg-[#1C1C1C]/80 backdrop-blur-xs text-[#FDF3EA] text-[10px] font-medium tracking-wider uppercase">
              New
            </span>
          ) : product.isBestSeller ? (
            <span className="px-2.5 py-1 rounded-full bg-[#E8A317] text-[#1C1C1C] text-[10px] font-semibold tracking-wider uppercase">
              Best Seller
            </span>
          ) : null}
        </div>

        {/* Wishlist Heart */}
        <div className="absolute top-3 right-3 z-10">
          <WishlistButton productId={product.id} productName={product.name} />
        </div>

        {/* Quick Add Overlay Button */}
        <div className="absolute inset-x-3 bottom-3 z-10 lg:opacity-0 lg:translate-y-2 lg:group-hover:opacity-100 lg:group-hover:translate-y-0 transition-all duration-300">
          <button
            type="button"
            onClick={handleQuickAdd}
            disabled={!product.inStock}
            className="w-full py-2.5 px-3 rounded-full bg-[#1C1C1C]/90 hover:bg-[#D2622A] disabled:bg-[#1C1C1C]/45 disabled:cursor-not-allowed backdrop-blur-sm text-white text-xs font-medium flex items-center justify-center gap-1.5 shadow-md transition-colors min-h-[38px] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D2622A]"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>{product.inStock ? 'Quick Add' : 'Out of Stock'}</span>
          </button>
        </div>
      </Link>

      <div className="p-3.5 sm:p-4 flex-1 flex flex-col justify-between gap-2">
        <div>
          <div className="flex items-center justify-between gap-2 mb-1">
            <span className="text-[10.5px] uppercase tracking-wider text-[#7A4A22]/75 font-medium truncate">
              {product.category}
            </span>
            <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#7A4A22]">
              <Star className="w-3 h-3 fill-[#E8A317] text-[#E8A317]" />
              {product.rating?.toFixed(1)}
            </span>
          </div>

          <Link to={`/product/${product.slug}`} className="block">
            <h3 className="text-sm sm:text-[15px] font-medium text-[#1C1C1C] leading-snug line-clamp-1 group-hover:text-[#D2622A] transition-colors">
              {product.name}
            </h3>
          </Link>

          {/* Colour indicators */}
          {product.colors?.length > 0 && (
            <div className="flex items-center gap-1.5 mt-1.5" aria-label="Available colours">
              {product.colors.map((c) => (
                <span
                  key={c.name}
                  title={c.name}
                  className="w-3 h-3 rounded-full border border-[#EFE2D5] ring-1 ring-black/5"
                  style={{ backgroundColor: c.hex }}
                />
              ))}
              <span className="text-[10.5px] text-[#7A4A22]/70 ml-0.5 truncate">
                {product.colors[0].name}
              </span>
            </div>
          )}
        </div>

        <div className="flex items-center flex-wrap gap-2 pt-0.5">
          <span className="text-sm sm:text-base font-semibold text-[#1C1C1C]">
            {formatPrice(product.price)}
          </span>
          {product.mrp > product.price && (
            <span className="text-xs text-[#7A4A22]/60 line-through">
              {formatPrice(product.mrp)}
            </span>
          )}
          {discount > 0 && (
            <span className="ml-auto px-2 py-0.5 rounded-full bg-[#F6DCC6] text-[#7A4A22] text-[10.5px] font-semibold tracking-wide">
              {discount}% OFF
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
