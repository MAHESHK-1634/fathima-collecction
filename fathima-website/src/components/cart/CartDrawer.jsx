import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { X, ShoppingBag, Trash2, ArrowRight, Truck } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useToast } from '../../context/ToastContext';
import { formatPrice } from '../../utils/formatPrice';
import { BRAND_CONFIG } from '../../styles/designTokens';
import QuantityStepper from '../common/QuantityStepper';

export default function CartDrawer({ isOpen, onClose }) {
  const navigate = useNavigate();
  const {
    items,
    itemCount,
    subtotal,
    freeShippingRemaining,
    updateQuantity,
    removeFromCart,
  } = useCart();
  const { showToast } = useToast();

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const progressPct = Math.min(
    100,
    Math.round((subtotal / BRAND_CONFIG.freeShippingThreshold) * 100)
  );

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Quick Shopping Bag"
    >
      <div
        className="fixed inset-0 bg-[#1C1C1C]/55 backdrop-blur-xs"
        onClick={onClose}
        aria-hidden="true"
      />

      <aside className="relative z-10 w-full max-w-md bg-[#FDF3EA] h-full shadow-elevated flex flex-col animate-fade-slide-up">
        {/* Drawer Header */}
        <div className="flex items-center justify-between px-5 py-4 bg-white border-b border-[#EFE2D5]">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-full bg-[#F6DCC6] flex items-center justify-center text-[#D2622A]">
              <ShoppingBag className="w-4 h-4" />
            </div>
            <div>
              <h2 className="font-serif text-xl text-[#1C1C1C] leading-none">
                Your Bag ({itemCount})
              </h2>
              <p className="text-[11px] text-[#7A4A22] mt-1">
                Ready for quick checkout
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close shopping bag"
            className="w-10 h-10 rounded-full bg-[#FDF3EA] hover:bg-[#F6DCC6] flex items-center justify-center text-[#1C1C1C] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Free Shipping Bar */}
        {items.length > 0 && (
          <div className="px-5 py-3 bg-white/80 border-b border-[#EFE2D5] space-y-1.5">
            <div className="flex items-center gap-2 text-xs text-[#7A4A22]">
              <Truck className="w-4 h-4 text-[#D2622A] shrink-0" />
              {freeShippingRemaining === 0 ? (
                <span className="font-semibold text-[#2E9E5B]">
                  Complimentary Pan-India Shipping unlocked!
                </span>
              ) : (
                <span>
                  Add <strong className="text-[#1C1C1C]">{formatPrice(freeShippingRemaining)}</strong>{' '}
                  more for Free Shipping
                </span>
              )}
            </div>
            <div className="h-1.5 rounded-full bg-[#EFE2D5] overflow-hidden">
              <div
                className="h-full bg-[#D2622A] rounded-full transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>
        )}

        {/* Drawer Items */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-3">
          {items.length === 0 ? (
            <div className="bg-white rounded-[22px] border border-[#EFE2D5] p-8 text-center space-y-4 mt-8">
              <div className="w-14 h-14 rounded-full bg-[#FDF3EA] flex items-center justify-center mx-auto text-[#D2622A]">
                <ShoppingBag className="w-6 h-6" />
              </div>
              <h3 className="font-serif text-2xl text-[#1C1C1C]">Your Bag is Empty</h3>
              <p className="text-xs text-[#7A4A22] leading-relaxed">
                Open any saree, dress, or co-ord set, select your size and colour, and add it to
                your bag.
              </p>
              <Link
                to="/products"
                onClick={onClose}
                className="inline-flex items-center justify-center px-6 py-2.5 rounded-full bg-[#D2622A] hover:bg-[#B64F1D] text-white text-xs font-semibold min-h-[42px]"
              >
                Browse Collections
              </Link>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={`${item.id}-${item.selectedSize}-${item.selectedColor}`}
                className="bg-white rounded-2xl border border-[#EFE2D5] p-3.5 flex gap-3.5 shadow-xs"
              >
                <Link
                  to={`/product/${item.slug}`}
                  onClick={onClose}
                  className="w-16 aspect-[3/4] rounded-xl overflow-hidden bg-[#F6DCC6] shrink-0"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover object-top"
                  />
                </Link>

                <div className="flex-1 min-w-0 flex flex-col justify-between gap-2">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <Link
                        to={`/product/${item.slug}`}
                        onClick={onClose}
                        className="text-sm font-medium text-[#1C1C1C] hover:text-[#D2622A] line-clamp-1 block"
                      >
                        {item.name}
                      </Link>
                      <p className="text-[11px] text-[#7A4A22] mt-0.5">
                        {item.selectedSize} • {item.selectedColor}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        removeFromCart(item.id, item.selectedSize, item.selectedColor);
                        showToast(`Removed ${item.name} from Bag`, 'info');
                      }}
                      aria-label={`Remove ${item.name}`}
                      className="p-1 text-[#7A4A22]/60 hover:text-[#D64545] transition-colors shrink-0"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <QuantityStepper
                      compact
                      value={item.quantity}
                      onChange={(nextQty) =>
                        updateQuantity(item.id, item.selectedSize, item.selectedColor, nextQty)
                      }
                    />
                    <span className="text-sm font-semibold text-[#1C1C1C]">
                      {formatPrice(item.price * item.quantity)}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Drawer Footer */}
        {items.length > 0 && (
          <div className="p-4 sm:p-5 bg-white border-t border-[#EFE2D5] space-y-3">
            <div className="flex items-baseline justify-between">
              <span className="text-xs font-medium uppercase tracking-wider text-[#7A4A22]">
                Subtotal
              </span>
              <span className="font-serif text-2xl font-semibold text-[#1C1C1C]">
                {formatPrice(subtotal)}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  navigate('/cart');
                }}
                className="py-3 px-4 rounded-full border border-[#EFE2D5] bg-[#FDF3EA] hover:bg-[#F6DCC6] text-[#1C1C1C] text-xs font-semibold min-h-[44px]"
              >
                View Bag
              </button>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  navigate('/checkout');
                }}
                className="py-3 px-4 rounded-full bg-[#D2622A] hover:bg-[#B64F1D] text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 min-h-[44px]"
              >
                <span>Buy Now</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
