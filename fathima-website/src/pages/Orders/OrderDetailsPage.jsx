import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  CheckCircle2,
  Printer,
  RotateCcw,
  RefreshCw,
  XCircle,
  Package,
  ArrowLeft,
} from 'lucide-react';
import { PRODUCTS } from '../../data/products';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import { useToast } from '../../context/ToastContext';
import { formatPrice } from '../../utils/formatPrice';
import AccountLayout from '../../components/account/AccountLayout';
import Modal from '../../components/common/Modal';
import ConfirmModal from '../../components/common/ConfirmModal';
import EmptyState from '../../components/common/EmptyState';

const TRACKING_STEPS = [
  'Order Placed',
  'Order Confirmed',
  'Packed',
  'Shipped',
  'Out for Delivery',
  'Delivered',
];

export default function OrderDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { orders, cancelOrder } = useAuth();
  const { addToCart } = useCart();
  const { showToast } = useToast();

  const [invoiceOpen, setInvoiceOpen] = useState(false);
  const [cancelModalOpen, setCancelModalOpen] = useState(false);

  const order = orders.find((o) => o.id === id);

  if (!order) {
    return (
      <AccountLayout title="Order Not Found">
        <EmptyState
          icon={Package}
          title="Order Not Found"
          description="We could not locate this order ID in your account history."
          actionLabel="Back to My Orders"
          actionTo="/account/orders"
        />
      </AccountLayout>
    );
  }

  const canCancel = order.status === 'Processing' || order.status === 'Order Placed';
  const activeStep =
    order.status === 'Delivered'
      ? 6
      : order.status === 'Shipped'
      ? 4
      : order.trackingStep || 2;

  const handleReorder = () => {
    let addedCount = 0;
    const skippedNames = [];

    order.items.forEach((item) => {
      const product = PRODUCTS.find((p) => p.id === item.productId || p.slug === item.slug);
      if (!product || !product.inStock) {
        skippedNames.push(item.name);
        return;
      }
      const stock =
        product.variantStock?.[`${item.selectedSize}-${item.selectedColor}`] ??
        (product.inStock ? 3 : 0);
      if (stock <= 0) {
        skippedNames.push(`${item.name} (${item.selectedSize})`);
        return;
      }
      addToCart(product, {
        size: item.selectedSize,
        color: item.selectedColor,
        quantity: item.quantity,
      });
      addedCount += 1;
    });

    if (addedCount > 0) {
      showToast(`Added ${addedCount} item(s) to Shopping Bag`, 'success');
      if (skippedNames.length > 0) {
        showToast(`Unavailable variant(s): ${skippedNames.join(', ')}`, 'info');
      }
      navigate('/cart');
    } else {
      showToast('None of the items in this order are currently available.', 'error');
    }
  };

  return (
    <AccountLayout title={`Order #${order.id}`}>
      <div className="bg-white rounded-[22px] sm:rounded-[24px] border border-[#EFE2D5] p-4 sm:p-8 shadow-soft space-y-6 sm:space-y-7">
        {/* Back link on mobile + Header */}
        <div className="space-y-4 pb-5 border-b border-[#EFE2D5]">
          <Link
            to="/account/orders"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#7A4A22] hover:text-[#D2622A]"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to My Orders
          </Link>

          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[#D2622A]">
                Order Details
              </span>
              <h1 className="font-serif text-2xl sm:text-3xl text-[#1C1C1C] mt-0.5">
                Order #{order.id}
              </h1>
              <p className="text-xs text-[#7A4A22] mt-1">
                Placed on {order.date} • {order.paymentMethod}
              </p>
            </div>

            <div className="grid grid-cols-2 sm:flex items-center gap-2.5 w-full sm:w-auto">
              <button
                type="button"
                onClick={() => setInvoiceOpen(true)}
                className="inline-flex items-center justify-center gap-1.5 px-3.5 sm:px-4 py-2.5 rounded-full border border-[#EFE2D5] bg-[#FDF3EA] hover:bg-[#F6DCC6] text-xs font-semibold text-[#1C1C1C] min-h-[44px]"
              >
                <Printer className="w-3.5 h-3.5 text-[#D2622A] shrink-0" />
                <span>Invoice</span>
              </button>
              <button
                type="button"
                onClick={handleReorder}
                className="inline-flex items-center justify-center gap-1.5 px-3.5 sm:px-4 py-2.5 rounded-full bg-[#1C1C1C] hover:bg-[#D2622A] text-white text-xs font-semibold transition-colors min-h-[44px]"
              >
                <RotateCcw className="w-3.5 h-3.5 shrink-0" />
                <span>Re-order</span>
              </button>
            </div>
          </div>
        </div>

        {/* 6-Step Order Tracking Timeline */}
        {order.status !== 'Cancelled' ? (
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-serif text-lg sm:text-xl text-[#1C1C1C]">
                Order Tracking Timeline
              </h2>
              <span className="px-3 py-0.5 rounded-full bg-[#F6DCC6] text-[#D2622A] text-[11px] font-semibold">
                {order.status}
              </span>
            </div>

            {/* Mobile Vertical Stepper */}
            <div className="sm:hidden bg-[#FDF3EA]/55 rounded-2xl border border-[#EFE2D5] p-4 space-y-3">
              {TRACKING_STEPS.map((label, idx) => {
                const stepNum = idx + 1;
                const completed = stepNum <= activeStep;
                const isLast = idx === TRACKING_STEPS.length - 1;
                return (
                  <div key={label} className="flex items-start gap-3">
                    <div className="flex flex-col items-center">
                      <CheckCircle2
                        className={`w-5 h-5 shrink-0 ${
                          completed ? 'text-[#2E9E5B]' : 'text-[#7A4A22]/30'
                        }`}
                      />
                      {!isLast && (
                        <span
                          className={`w-[2px] h-4 mt-1 rounded-full ${
                            stepNum < activeStep ? 'bg-[#2E9E5B]' : 'bg-[#EFE2D5]'
                          }`}
                        />
                      )}
                    </div>
                    <div className="flex-1 flex items-center justify-between pt-0.5">
                      <span
                        className={`text-xs font-semibold ${
                          completed ? 'text-[#1C1C1C]' : 'text-[#7A4A22]/60'
                        }`}
                      >
                        {label}
                      </span>
                      <span className="text-[10px] text-[#7A4A22]/75">
                        {completed ? 'Completed' : 'Pending'}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Tablet & Desktop Horizontal Grid */}
            <div className="hidden sm:grid sm:grid-cols-3 lg:grid-cols-6 gap-3">
              {TRACKING_STEPS.map((label, idx) => {
                const stepNum = idx + 1;
                const completed = stepNum <= activeStep;
                return (
                  <div
                    key={label}
                    className={`p-3 rounded-2xl border text-center space-y-1.5 ${
                      completed
                        ? 'bg-[#2E9E5B]/10 border-[#2E9E5B]/30 text-[#1C1C1C]'
                        : 'bg-[#FDF3EA]/60 border-[#EFE2D5] text-[#7A4A22]/60'
                    }`}
                  >
                    <CheckCircle2
                      className={`w-5 h-5 mx-auto ${
                        completed ? 'text-[#2E9E5B]' : 'text-[#7A4A22]/30'
                      }`}
                    />
                    <p className="text-[11px] font-semibold leading-tight">{label}</p>
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="p-4 rounded-2xl bg-[#D64545]/10 border border-[#D64545]/30 text-sm text-[#D64545] font-medium">
            This order has been cancelled.
          </div>
        )}

        {/* Ordered Items */}
        <div className="space-y-3">
          <h2 className="font-serif text-lg sm:text-xl text-[#1C1C1C]">Items in Order</h2>
          {order.items?.map((item, idx) => (
            <div
              key={`${item.productId}-${idx}`}
              className="flex items-start gap-3.5 p-3.5 sm:p-4 rounded-2xl bg-[#FDF3EA]/55 border border-[#EFE2D5]"
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-16 h-[84px] rounded-xl object-cover object-top bg-[#F6DCC6] shrink-0"
              />
              <div className="flex-1 min-w-0 space-y-1.5">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-1 sm:gap-4">
                  <Link
                    to={`/product/${item.slug}`}
                    className="text-sm font-medium text-[#1C1C1C] hover:text-[#D2622A] line-clamp-2"
                  >
                    {item.name}
                  </Link>
                  <p className="text-sm font-semibold text-[#1C1C1C] shrink-0">
                    {formatPrice(item.price * item.quantity)}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 text-[11px] text-[#7A4A22]">
                  <span className="px-2 py-0.5 rounded-full bg-white border border-[#EFE2D5]">
                    Size: {item.selectedSize}
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-white border border-[#EFE2D5]">
                    {item.selectedColor}
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-white border border-[#EFE2D5]">
                    Qty: {item.quantity}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Shipping & Price Breakdown */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
          <div className="p-4 rounded-2xl bg-[#FDF3EA] border border-[#EFE2D5] space-y-1 text-xs">
            <p className="font-semibold uppercase tracking-wider text-[#D2622A]">
              Shipping Address
            </p>
            <p className="font-semibold text-[#1C1C1C]">{order.address?.fullName}</p>
            <p className="text-[#7A4A22] leading-relaxed">
              {order.address?.house}, {order.address?.street}, {order.address?.area},{' '}
              {order.address?.city}, {order.address?.state} — {order.address?.pinCode}
            </p>
            <p className="text-[#1C1C1C] pt-1">Mobile: +91 {order.address?.mobile}</p>
          </div>

          <div className="p-4 rounded-2xl bg-[#FDF3EA] border border-[#EFE2D5] space-y-1.5 text-xs">
            <p className="font-semibold uppercase tracking-wider text-[#D2622A]">
              Payment Summary
            </p>
            <div className="flex justify-between text-[#7A4A22]">
              <span>Subtotal</span>
              <span>{formatPrice(order.subtotal || order.total)}</span>
            </div>
            {order.discount > 0 && (
              <div className="flex justify-between text-[#2E9E5B]">
                <span>Coupon Discount</span>
                <span>− {formatPrice(order.discount)}</span>
              </div>
            )}
            <div className="flex justify-between text-[#7A4A22]">
              <span>Shipping</span>
              <span>{order.shippingCharge ? formatPrice(order.shippingCharge) : 'FREE'}</span>
            </div>
            <div className="flex justify-between font-semibold text-sm text-[#1C1C1C] pt-1.5 border-t border-[#EFE2D5]">
              <span>Grand Total</span>
              <span>{formatPrice(order.total)}</span>
            </div>
          </div>
        </div>

        {/* Secondary Actions */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-3 border-t border-[#EFE2D5]">
          <Link
            to="/account/returns"
            className="inline-flex items-center justify-center sm:justify-start gap-1.5 px-4 py-2.5 sm:p-0 rounded-full border border-[#EFE2D5] sm:border-0 text-xs font-semibold text-[#7A4A22] hover:text-[#D2622A] min-h-[42px] sm:min-h-0"
          >
            <RefreshCw className="w-3.5 h-3.5" /> Request Return / Exchange
          </Link>

          {canCancel && (
            <button
              type="button"
              onClick={() => setCancelModalOpen(true)}
              className="inline-flex items-center justify-center sm:justify-start gap-1.5 px-4 py-2.5 sm:p-0 rounded-full border border-[#D64545]/30 sm:border-0 text-xs font-semibold text-[#D64545] hover:underline min-h-[42px] sm:min-h-0"
            >
              <XCircle className="w-3.5 h-3.5" /> Cancel Order
            </button>
          )}
        </div>
      </div>

      {/* Printable Sample Invoice Modal */}
      <Modal
        isOpen={invoiceOpen}
        onClose={() => setInvoiceOpen(false)}
        title={`Invoice #${order.id}`}
      >
        <div className="bg-white rounded-2xl border border-[#EFE2D5] p-4 sm:p-6 space-y-5 text-xs sm:text-sm">
          <div className="flex flex-col sm:flex-row justify-between items-start gap-2 border-b border-[#EFE2D5] pb-4">
            <div>
              <p className="font-serif text-lg sm:text-xl font-semibold text-[#1C1C1C]">
                FATHIMA LADIS COLLECTION
              </p>
              <p className="text-xs text-[#7A4A22]">Customer Sample Tax Invoice (Demo)</p>
            </div>
            <div className="sm:text-right text-xs text-[#7A4A22]">
              <p>Order ID: #{order.id}</p>
              <p>Date: {order.date}</p>
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase text-[#7A4A22]">Billed & Shipped To</p>
            <p className="font-medium text-[#1C1C1C] mt-1">{order.address?.fullName}</p>
            <p className="text-xs text-[#7A4A22] leading-relaxed">
              {order.address?.house}, {order.address?.street}, {order.address?.city},{' '}
              {order.address?.state} — {order.address?.pinCode}
            </p>
          </div>

          <div className="overflow-x-auto -mx-1 px-1">
            <table className="w-full min-w-[360px] text-left text-xs border-y border-[#EFE2D5]">
              <thead>
                <tr className="text-[#7A4A22] border-b border-[#EFE2D5]">
                  <th className="py-2 pr-2">Item</th>
                  <th className="py-2 px-2">Variant</th>
                  <th className="py-2 px-2">Qty</th>
                  <th className="py-2 pl-2 text-right">Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EFE2D5]">
                {order.items?.map((item, i) => (
                  <tr key={i}>
                    <td className="py-2.5 pr-2 font-medium text-[#1C1C1C]">{item.name}</td>
                    <td className="py-2.5 px-2 text-[#7A4A22]">
                      {item.selectedSize} / {item.selectedColor}
                    </td>
                    <td className="py-2.5 px-2">{item.quantity}</td>
                    <td className="py-2.5 pl-2 text-right font-semibold">
                      {formatPrice(item.price * item.quantity)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex flex-wrap justify-between items-center gap-2 font-semibold text-sm sm:text-base text-[#1C1C1C]">
            <span>Total ({order.paymentMethod})</span>
            <span>{formatPrice(order.total)}</span>
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#D2622A] text-white text-xs font-semibold min-h-[44px]"
            >
              <Printer className="w-4 h-4" /> Print Invoice
            </button>
          </div>
        </div>
      </Modal>

      <ConfirmModal
        isOpen={cancelModalOpen}
        onClose={() => setCancelModalOpen(false)}
        onConfirm={() => {
          cancelOrder(order.id);
          showToast(`Order #${order.id} cancelled`, 'info');
        }}
        title="Cancel This Order?"
        message={`Are you sure you want to cancel Order #${order.id}?`}
        confirmLabel="Yes, Cancel Order"
        danger
      />
    </AccountLayout>
  );
}
