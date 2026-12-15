import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { ShoppingBag, ArrowUpRight } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { formatPrice } from '../../utils/formatPrice';

export default function FloatingBuyButton({ onOpenCart }) {
  const { items, itemCount, subtotal } = useCart();
  const { pathname } = useLocation();
  const [pulse, setPulse] = useState(false);
  const prevCountRef = useRef(itemCount);

  useEffect(() => {
    if (itemCount > prevCountRef.current) {
      setPulse(true);
      const t = setTimeout(() => setPulse(false), 650);
      prevCountRef.current = itemCount;
      return () => clearTimeout(t);
    }
    prevCountRef.current = itemCount;
    return undefined;
  }, [itemCount]);

  // Hide on Cart and Checkout pages where checkout controls are already prominent
  if (pathname === '/cart' || pathname === '/checkout') return null;

  const isProductPage = pathname.startsWith('/product/');
  const mobileBottomCls = isProductPage ? 'bottom-36' : 'bottom-20';
  const latestItem = items[items.length - 1];

  return (
    <div className={`fixed ${mobileBottomCls} lg:bottom-6 left-4 sm:left-6 z-40`}>
      <button
        type="button"
        onClick={onOpenCart}
        aria-label={`Quick Buy — ${itemCount} item(s) in bag`}
        className={`group flex items-center gap-2.5 rounded-full shadow-elevated border transition-all duration-300 min-h-[46px] focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#D2622A] ${
          pulse ? 'scale-105 ring-4 ring-[#E8A317]/40' : 'hover:-translate-y-0.5'
        } ${
          itemCount > 0
            ? 'bg-[#1C1C1C] hover:bg-[#D2622A] text-white border-white/15 pl-2 pr-4 py-1.5'
            : 'bg-white hover:bg-[#FDF3EA] text-[#1C1C1C] border-[#EFE2D5] px-4 py-2.5'
        }`}
      >
        {itemCount > 0 && latestItem?.image ? (
          <span className="relative shrink-0">
            <img
              src={latestItem.image}
              alt={latestItem.name}
              className="w-8 h-8 rounded-full object-cover object-top border border-white/30"
            />
            <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-[#D2622A] group-hover:bg-[#1C1C1C] text-white text-[10px] font-bold flex items-center justify-center">
              {itemCount}
            </span>
          </span>
        ) : (
          <span className="relative w-7 h-7 rounded-full bg-[#FDF3EA] text-[#D2622A] flex items-center justify-center shrink-0">
            <ShoppingBag className="w-4 h-4" />
          </span>
        )}

        <div className="text-left leading-tight">
          {itemCount > 0 ? (
            <>
              <span className="text-[10px] uppercase tracking-wider text-[#F4C762] group-hover:text-white/90 font-semibold block">
                Buy Now • {itemCount} {itemCount === 1 ? 'Item' : 'Items'}
              </span>
              <span className="text-xs sm:text-sm font-semibold block">
                {formatPrice(subtotal)}
              </span>
            </>
          ) : (
            <span className="text-xs font-semibold flex items-center gap-1">
              <span>Quick Bag</span>
              <span className="text-[#7A4A22]/70">(0)</span>
            </span>
          )}
        </div>

        {itemCount > 0 && (
          <ArrowUpRight className="w-4 h-4 text-[#F4C762] group-hover:text-white shrink-0 hidden sm:inline" />
        )}
      </button>
    </div>
  );
}
