import { Truck, ShieldCheck } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { BRAND_CONFIG } from '../../styles/designTokens';
import { formatPrice } from '../../utils/formatPrice';

export default function PriceSummary({ actionSlot }) {
  const {
    itemCount,
    mrpTotal,
    productSavings,
    subtotal,
    discount,
    shippingCharge,
    freeShippingRemaining,
    finalTotal,
    appliedCoupon,
  } = useCart();

  const progressPct = Math.min(
    100,
    Math.round((subtotal / BRAND_CONFIG.freeShippingThreshold) * 100)
  );

  return (
    <div className="bg-white rounded-[24px] border border-[#EFE2D5] p-5 sm:p-6 shadow-soft space-y-5">
      <h2 className="font-serif text-xl sm:text-2xl text-[#1C1C1C]">Order Summary</h2>

      {/* Free Shipping Progress */}
      <div className="p-3.5 rounded-2xl bg-[#FDF3EA] border border-[#EFE2D5] space-y-2">
        <div className="flex items-center gap-2 text-xs font-medium text-[#7A4A22]">
          <Truck className="w-4 h-4 text-[#D2622A] shrink-0" />
          {freeShippingRemaining === 0 && subtotal > 0 ? (
            <span className="text-[#2E9E5B] font-semibold">
              You unlocked Complimentary Pan-India Shipping!
            </span>
          ) : (
            <span>
              Add <strong className="text-[#1C1C1C]">{formatPrice(freeShippingRemaining)}</strong>{' '}
              more for Free Shipping
            </span>
          )}
        </div>
        <div className="h-2 rounded-full bg-white overflow-hidden border border-[#EFE2D5]">
          <div
            className="h-full bg-[#D2622A] rounded-full transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>

      {/* Price Breakdown */}
      <div className="space-y-2.5 text-sm">
        <div className="flex justify-between text-[#7A4A22]">
          <span>Total MRP ({itemCount} items)</span>
          <span>{formatPrice(mrpTotal)}</span>
        </div>

        {productSavings > 0 && (
          <div className="flex justify-between text-[#2E9E5B]">
            <span>Discount on MRP</span>
            <span>− {formatPrice(productSavings)}</span>
          </div>
        )}

        <div className="flex justify-between text-[#1C1C1C] font-medium pt-1 border-t border-[#EFE2D5]/70">
          <span>Subtotal</span>
          <span>{formatPrice(subtotal)}</span>
        </div>

        {discount > 0 && (
          <div className="flex justify-between text-[#2E9E5B]">
            <span>Coupon ({appliedCoupon?.code})</span>
            <span>− {formatPrice(discount)}</span>
          </div>
        )}

        <div className="flex justify-between text-[#7A4A22]">
          <span>Shipping Charge</span>
          <span>
            {shippingCharge === 0 && subtotal > 0 ? (
              <span className="text-[#2E9E5B] font-semibold">FREE</span>
            ) : (
              formatPrice(shippingCharge)
            )}
          </span>
        </div>

        <div className="flex justify-between items-baseline pt-3 border-t border-[#EFE2D5] text-base sm:text-lg font-semibold text-[#1C1C1C]">
          <span>Final Payable</span>
          <span className="font-serif text-2xl">{formatPrice(finalTotal)}</span>
        </div>
      </div>

      {actionSlot}

      <div className="flex items-center justify-center gap-2 text-[11px] text-[#7A4A22]/80 pt-1">
        <ShieldCheck className="w-4 h-4 text-[#2E9E5B]" />
        <span>Safe Checkout • Cash on Delivery Available</span>
      </div>
    </div>
  );
}
