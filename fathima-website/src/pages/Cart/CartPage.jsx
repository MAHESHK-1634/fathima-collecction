import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, Trash2, Bookmark, ArrowRight } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useToast } from '../../context/ToastContext';
import { formatPrice } from '../../utils/formatPrice';
import Breadcrumbs from '../../components/common/Breadcrumbs';
import QuantityStepper from '../../components/common/QuantityStepper';
import CouponBox from '../../components/cart/CouponBox';
import PriceSummary from '../../components/cart/PriceSummary';
import EmptyState from '../../components/common/EmptyState';
import ConfirmModal from '../../components/common/ConfirmModal';

export default function CartPage() {
  const navigate = useNavigate();
  const {
    items,
    savedForLater,
    itemCount,
    finalTotal,
    updateQuantity,
    removeFromCart,
    saveItemForLater,
    moveSavedToCart,
    removeSavedItem,
  } = useCart();
  const { showToast } = useToast();

  const [pendingRemove, setPendingRemove] = useState(null);

  return (
    <div className="py-3.5 sm:py-10 pb-36 lg:pb-12">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 space-y-4 sm:space-y-6">
        <Breadcrumbs items={[{ label: 'Shopping Bag' }]} />

        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 sm:gap-3">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D2622A]">
              Your Curated Selection
            </span>
            <h1 className="font-serif text-2xl sm:text-4xl text-[#1C1C1C] mt-1">
              Shopping Bag ({itemCount})
            </h1>
          </div>
          <Link
            to="/products"
            className="text-xs sm:text-sm font-semibold text-[#7A4A22] hover:text-[#D2622A]"
          >
            Continue Shopping →
          </Link>
        </div>

        {items.length === 0 ? (
          <EmptyState
            icon={ShoppingBag}
            title="Your Shopping Bag is Empty"
            description="Looks like you haven’t added any drapes or festive outfits yet. Explore our new arrivals to find your look."
            actionLabel="Browse New Arrivals"
            actionTo="/products?filter=new"
          />
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-7 items-start">
            {/* Cart Items List */}
            <div className="lg:col-span-8 space-y-4">
              {items.map((item) => (
                <article
                  key={`${item.id}-${item.selectedSize}-${item.selectedColor}`}
                  className="bg-white rounded-[20px] sm:rounded-[22px] border border-[#EFE2D5] p-3.5 sm:p-5 flex gap-3.5 sm:gap-5 shadow-card"
                >
                  <Link
                    to={`/product/${item.slug}`}
                    className="w-20 sm:w-28 aspect-[3/4] rounded-2xl overflow-hidden bg-[#F6DCC6] shrink-0"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover object-top"
                    />
                  </Link>

                  <div className="flex-1 min-w-0 flex flex-col justify-between gap-2.5 sm:gap-3">
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-1.5 sm:gap-3">
                      <div className="min-w-0">
                        <Link
                          to={`/product/${item.slug}`}
                          className="font-serif text-sm sm:text-lg text-[#1C1C1C] hover:text-[#D2622A] line-clamp-2 sm:line-clamp-1 block leading-snug"
                        >
                          {item.name}
                        </Link>
                        <div className="flex flex-wrap gap-1.5 mt-1.5 text-[11px] sm:text-xs text-[#7A4A22]">
                          <span className="px-2 py-0.5 rounded-full bg-[#FDF3EA] border border-[#EFE2D5]">
                            Size: <strong className="text-[#1C1C1C]">{item.selectedSize}</strong>
                          </span>
                          <span className="px-2 py-0.5 rounded-full bg-[#FDF3EA] border border-[#EFE2D5]">
                            <strong className="text-[#1C1C1C]">{item.selectedColor}</strong>
                          </span>
                        </div>
                      </div>

                      <div className="flex sm:flex-col items-baseline sm:items-end gap-2 sm:gap-0 shrink-0">
                        <p className="text-sm sm:text-lg font-semibold text-[#1C1C1C]">
                          {formatPrice(item.price * item.quantity)}
                        </p>
                        {item.mrp > item.price && (
                          <p className="text-[11px] sm:text-xs text-[#7A4A22]/60 line-through">
                            {formatPrice(item.mrp * item.quantity)}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2.5 pt-2 border-t border-[#EFE2D5]/70">
                      <QuantityStepper
                        compact
                        value={item.quantity}
                        onChange={(nextQty) =>
                          updateQuantity(item.id, item.selectedSize, item.selectedColor, nextQty)
                        }
                      />

                      <div className="flex items-center gap-3 text-xs font-medium">
                        <button
                          type="button"
                          onClick={() => {
                            saveItemForLater(item);
                            showToast(`Saved ${item.name} for later`, 'info');
                          }}
                          className="inline-flex items-center gap-1 text-[#7A4A22] hover:text-[#D2622A] py-1"
                        >
                          <Bookmark className="w-3.5 h-3.5" />
                          <span className="hidden xs:inline sm:inline">Save</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => setPendingRemove(item)}
                          className="inline-flex items-center gap-1 text-[#D64545] hover:underline py-1"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Remove</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* Summary & Coupons */}
            <div className="lg:col-span-4 space-y-4 lg:sticky lg:top-24">
              <CouponBox />
              <PriceSummary
                actionSlot={
                  <button
                    type="button"
                    onClick={() => navigate('/checkout')}
                    className="w-full py-3.5 px-6 rounded-full bg-[#D2622A] hover:bg-[#B64F1D] text-white text-sm font-medium flex items-center justify-center gap-2 transition-colors min-h-[48px]"
                  >
                    <span>Proceed to Checkout</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                }
              />
            </div>
          </div>
        )}

        {/* Save for Later Section */}
        {savedForLater.length > 0 && (
          <section className="pt-8 border-t border-[#EFE2D5] space-y-4">
            <h2 className="font-serif text-xl sm:text-2xl text-[#1C1C1C]">
              Saved for Later ({savedForLater.length})
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {savedForLater.map((saved) => (
                <div
                  key={`${saved.id}-${saved.selectedSize}-${saved.selectedColor}`}
                  className="bg-white rounded-[20px] border border-[#EFE2D5] p-3.5 sm:p-4 flex gap-3.5 shadow-card"
                >
                  <img
                    src={saved.image}
                    alt={saved.name}
                    className="w-[72px] h-24 rounded-xl object-cover object-top bg-[#F6DCC6] shrink-0"
                  />
                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <p className="text-sm font-medium text-[#1C1C1C] truncate">{saved.name}</p>
                      <p className="text-xs text-[#7A4A22] mt-0.5">
                        {saved.selectedSize} • {saved.selectedColor}
                      </p>
                      <p className="text-sm font-semibold text-[#1C1C1C] mt-1">
                        {formatPrice(saved.price)}
                      </p>
                    </div>
                    <div className="flex items-center gap-3 pt-2">
                      <button
                        type="button"
                        onClick={() => {
                          moveSavedToCart(saved);
                          showToast(`Moved ${saved.name} back to Bag`, 'success');
                        }}
                        className="text-xs font-semibold text-[#D2622A] hover:underline"
                      >
                        Move to Bag
                      </button>
                      <button
                        type="button"
                        onClick={() => removeSavedItem(saved)}
                        className="text-xs text-[#7A4A22]/75 hover:text-[#D64545]"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Mobile Sticky Checkout CTA */}
      {items.length > 0 && (
        <div className="fixed bottom-[57px] inset-x-0 z-30 lg:hidden bg-white/95 backdrop-blur-md border-t border-[#EFE2D5] px-4 py-2.5 flex items-center justify-between gap-4 shadow-elevated">
          <div>
            <p className="text-[11px] text-[#7A4A22]">Total Payable</p>
            <p className="text-base font-semibold text-[#1C1C1C]">{formatPrice(finalTotal)}</p>
          </div>
          <button
            type="button"
            onClick={() => navigate('/checkout')}
            className="px-6 py-2.5 rounded-full bg-[#D2622A] text-white text-xs font-semibold min-h-[42px]"
          >
            Checkout →
          </button>
        </div>
      )}

      <ConfirmModal
        isOpen={Boolean(pendingRemove)}
        onClose={() => setPendingRemove(null)}
        onConfirm={() => {
          if (pendingRemove) {
            removeFromCart(
              pendingRemove.id,
              pendingRemove.selectedSize,
              pendingRemove.selectedColor
            );
            showToast(`Removed ${pendingRemove.name} from Bag`, 'info');
          }
        }}
        title="Remove Item?"
        message={`Are you sure you want to remove "${pendingRemove?.name}" from your shopping bag?`}
        confirmLabel="Remove"
        danger
      />
    </div>
  );
}
