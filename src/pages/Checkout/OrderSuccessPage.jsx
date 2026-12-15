import { Link } from 'react-router-dom';
import { CheckCircle2, Package, ArrowRight } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { formatPrice } from '../../utils/formatPrice';
import EmptyState from '../../components/common/EmptyState';

export default function OrderSuccessPage() {
  const { lastOrder } = useCart();

  if (!lastOrder) {
    return (
      <div className="py-16 px-4">
        <EmptyState
          icon={Package}
          title="No Recent Order Found"
          description="Explore our collections or check your order history in My Account."
          actionLabel="Continue Shopping"
          actionTo="/products"
        />
      </div>
    );
  }

  return (
    <div className="py-10 sm:py-16 px-4">
      <div className="max-w-2xl mx-auto bg-white rounded-[28px] border border-[#EFE2D5] shadow-elevated p-6 sm:p-10 space-y-6 animate-fade-slide-up">
        <div className="text-center space-y-3">
          <div className="w-16 h-16 rounded-full bg-[#2E9E5B]/15 text-[#2E9E5B] flex items-center justify-center mx-auto animate-heart-pop">
            <CheckCircle2 className="w-9 h-9" />
          </div>
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D2622A] block">
            Order Placed (Frontend Simulation)
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl text-[#1C1C1C]">
            Thank You for Shopping With Us!
          </h1>
          <p className="text-sm text-[#7A4A22] max-w-md mx-auto">
            Your demonstration order <strong className="text-[#1C1C1C]">#{lastOrder.id}</strong> has
            been recorded locally. No real payment or external courier dispatch has occurred.
          </p>
        </div>

        {/* Summary Box */}
        <div className="bg-[#FDF3EA] rounded-2xl border border-[#EFE2D5] p-5 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <p className="font-semibold uppercase tracking-wider text-[#7A4A22]/75">
                Delivery Address
              </p>
              <p className="font-semibold text-[#1C1C1C] mt-1">{lastOrder.address?.fullName}</p>
              <p className="text-[#7A4A22]">
                {lastOrder.address?.house}, {lastOrder.address?.street}, {lastOrder.address?.city}{' '}
                — {lastOrder.address?.pinCode}
              </p>
            </div>
            <div>
              <p className="font-semibold uppercase tracking-wider text-[#7A4A22]/75">
                Payment & Total
              </p>
              <p className="font-semibold text-[#1C1C1C] mt-1">{lastOrder.paymentMethod}</p>
              <p className="text-sm font-semibold text-[#D2622A] mt-0.5">
                {formatPrice(lastOrder.total)}
              </p>
            </div>
          </div>

          <div className="pt-3 border-t border-[#EFE2D5] space-y-2.5">
            {lastOrder.items?.map((item) => (
              <div
                key={`${item.id}-${item.selectedSize}-${item.selectedColor}`}
                className="flex items-start justify-between gap-3 text-xs"
              >
                <div className="flex items-start gap-3 min-w-0">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-12 h-16 rounded-lg object-cover object-top shrink-0"
                  />
                  <div className="min-w-0">
                    <p className="font-medium text-[#1C1C1C] line-clamp-2 sm:truncate">
                      {item.name}
                    </p>
                    <p className="text-[#7A4A22] mt-0.5">
                      {item.selectedSize} • {item.selectedColor} × {item.quantity}
                    </p>
                  </div>
                </div>
                <span className="font-semibold text-[#1C1C1C] shrink-0">
                  {formatPrice(item.price * item.quantity)}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <Link
            to={`/account/orders/${lastOrder.id}`}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#1C1C1C] hover:bg-[#D2622A] text-white text-sm font-medium transition-colors min-h-[46px]"
          >
            <span>View My Orders</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            to="/products"
            className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 rounded-full border border-[#EFE2D5] bg-[#FDF3EA] hover:bg-[#F6DCC6] text-[#1C1C1C] text-sm font-medium transition-colors min-h-[46px]"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
}
