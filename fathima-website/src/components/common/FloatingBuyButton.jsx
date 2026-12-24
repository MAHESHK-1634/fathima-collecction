import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { ShoppingBag, ArrowRight } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { formatPrice } from '../../utils/formatPrice';

export default function FloatingBuyButton({ onOpenCart }) {
  const { itemCount, subtotal } = useCart();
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

  return (
    <div className="hidden sm:block fixed bottom-6 right-4 sm:right-6 z-40">
      <button
        type="button"
        onClick={onOpenCart}
        aria-label={`Quick Buy — ${itemCount} item(s) in bag`}
        className={`group flex items-center justify-center sm:justify-start gap-3.5 rounded-full sm:rounded-[24px] w-14 h-14 sm:w-auto sm:h-auto sm:min-h-[68px] sm:px-5 sm:py-3 shadow-elevated border transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#D2622A] ${
          pulse ? 'scale-105 ring-4 ring-[#E8A317]/40' : 'hover:-translate-y-0.5'
        } ${
          itemCount > 0
            ? 'bg-gradient-to-r from-[#D2622A] to-[#B64F1D] hover:from-[#B64F1D] hover:to-[#7A4A22] text-white border-white/25'
            : 'bg-[#FDF3EA] hover:bg-[#F6DCC6] text-[#1C1C1C] border-[#D2622A]/45'
        }`}
      >
        {/* Buy / Bag Icon (no product photo) */}
        <span
          className={`relative w-10 h-10 sm:w-12 sm:h-12 rounded-full sm:rounded-2xl flex items-center justify-center shrink-0 transition-colors ${
            itemCount > 0
              ? 'bg-white/15 sm:bg-white text-white sm:text-[#D2622A]'
              : 'bg-[#D2622A] text-white'
          }`}
        >
          <ShoppingBag className="w-5 h-5 sm:w-6 sm:h-6" />
          {itemCount > 0 && (
            <span className="absolute -top-1.5 -right-1.5 min-w-[22px] h-[22px] px-1 rounded-full bg-[#1C1C1C] text-white text-[11px] font-bold flex items-center justify-center border border-white/80">
              {itemCount}
            </span>
          )}
        </span>

        {/* Expanded Label & Total (tablet / desktop only) */}
        <div className="hidden sm:block text-left leading-tight pr-1">
          {itemCount > 0 ? (
            <>
              <span className="text-[11px] uppercase tracking-wider text-[#FDF3EA]/90 font-semibold block">
                Buy Now • {itemCount} {itemCount === 1 ? 'Item' : 'Items'}
              </span>
              <span className="text-xl font-bold tracking-tight block mt-0.5">
                {formatPrice(subtotal)}
              </span>
            </>
          ) : (
            <>
              <span className="text-[10.5px] uppercase tracking-wider text-[#D2622A] font-semibold block">
                Shopping Bag
              </span>
              <span className="text-sm font-semibold text-[#1C1C1C] block mt-0.5">
                0 Items
              </span>
            </>
          )}
        </div>

        {/* Arrow Badge (tablet / desktop only) */}
        <span
          className={`hidden sm:flex w-10 h-10 rounded-full items-center justify-center shrink-0 transition-transform group-hover:translate-x-0.5 ${
            itemCount > 0
              ? 'bg-white text-[#D2622A]'
              : 'bg-[#D2622A] text-white'
          }`}
        >
          <ArrowRight className="w-4 h-4" />
        </span>
      </button>
    </div>
  );
}
