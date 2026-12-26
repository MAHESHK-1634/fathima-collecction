import { Link } from 'react-router-dom';
import { Star } from 'lucide-react';
import { calculateDiscountPercent, formatPrice } from '../../utils/formatPrice';
import WishlistButton from '../common/WishlistButton';

export default function ProductCard({ product }) {
  const discount = calculateDiscountPercent(product.mrp, product.price);
  const secondaryImage = product.images?.[1];
  const secondaryPos = secondaryImage?.includes('hero-')
    ? 'object-[74%_top]'
    : product.imagePosition || 'object-top';

  return (
    <article className="group bg-white rounded-none sm:rounded-[20px] border-0 sm:border sm:border-[#EFE2D5] sm:shadow-card hover:shadow-elevated transition-all duration-300 overflow-hidden flex flex-col">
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
            className={`absolute inset-0 w-full h-full object-cover ${secondaryPos} opacity-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500 ease-out`}
          />
        )}

        {/* Top Badges */}
        <div className="absolute top-2 left-2 sm:top-3 sm:left-3 flex flex-col gap-1 z-10">
          {!product.inStock ? (
            <span className="px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-sm sm:rounded-full bg-[#1C1C1C]/85 text-white text-[9.5px] sm:text-[10px] font-medium tracking-wider uppercase">
              Sold Out
            </span>
          ) : product.isNew ? (
            <span className="px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-sm sm:rounded-full bg-[#F6DCC6]/95 sm:bg-[#1C1C1C]/80 backdrop-blur-xs text-[#7A4A22] sm:text-[#FDF3EA] text-[9.5px] sm:text-[10px] font-semibold sm:font-medium tracking-wider uppercase">
              New
            </span>
          ) : product.isBestSeller ? (
            <span className="px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-sm sm:rounded-full bg-[#E8A317] text-[#1C1C1C] text-[9.5px] sm:text-[10px] font-semibold tracking-wider uppercase">
              Best Seller
            </span>
          ) : null}
        </div>

        {/* Wishlist Heart (bottom-right on mobile like catalog grid, top-right on desktop) */}
        <div className="absolute bottom-2 right-2 sm:bottom-auto sm:top-3 sm:right-3 z-10">
          <WishlistButton
            productId={product.id}
            productName={product.name}
            className="w-8 h-8 min-w-[32px] min-h-[32px] sm:w-9 sm:h-9 sm:min-w-[36px] sm:min-h-[36px] !bg-black/25 aria-[pressed=true]:!bg-white/95 sm:!bg-white/95 !border-white/30 aria-[pressed=true]:!border-[#EFE2D5] sm:!border-[#EFE2D5] [&:not([aria-pressed=true])_svg]:text-white sm:[&:not([aria-pressed=true])_svg]:text-[#7A4A22]"
          />
        </div>
      </Link>

      <div className="p-3 sm:p-4.5 flex-1 flex flex-col justify-between gap-2 sm:gap-2.5">
        <div>
          <div className="flex items-center justify-between gap-2 mb-1">
            <span className="text-[11.5px] sm:text-xs uppercase tracking-wider text-[#7A4A22]/80 font-medium truncate">
              {product.category}
            </span>
            <span className="inline-flex items-center gap-1 text-xs sm:text-[13px] font-medium text-[#7A4A22]">
              <Star className="w-3.5 h-3.5 fill-[#E8A317] text-[#E8A317]" />
              {product.rating?.toFixed(1)}
            </span>
          </div>

          <Link to={`/product/${product.slug}`} className="block">
            <h3 className="text-base sm:text-[17px] lg:text-[19px] font-medium text-[#1C1C1C] leading-snug group-hover:text-[#D2622A] transition-colors">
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
            </div>
          )}
        </div>

        <div className="flex items-center flex-wrap gap-1.5 sm:gap-2 pt-1">
          <span className="text-base sm:text-xl font-semibold text-[#1C1C1C]">
            {formatPrice(product.price)}
          </span>
          {product.mrp > product.price && (
            <span className="text-[13px] sm:text-[15px] text-[#7A4A22]/60 line-through">
              {formatPrice(product.mrp)}
            </span>
          )}
          {discount > 0 && (
            <span className="ml-auto px-2.5 py-0.5 rounded-full bg-[#F6DCC6] text-[#7A4A22] text-[11px] sm:text-xs font-semibold tracking-wide">
              {discount}% OFF
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
