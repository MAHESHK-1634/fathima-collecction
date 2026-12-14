import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  CheckCircle2,
  Printer,
  RotateCcw,
  RefreshCw,
  XCircle,
  Package,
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
    let skippedNames = [];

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
      <div className="bg-white rounded-[24px] border border-[#EFE2D5] p-6 sm:p-8 shadow-soft space-y-7">
        <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-[#EFE2D5]">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-[#D2622A]">
              Order Details
            </span>
            <h1 className="font-serif text-2xl sm:text-3xl text-[#1C1C1C] mt-1">
              Order #{order.id}
            </h1>
            <p className="text-xs text-[#7A4A22] mt-1">
              Placed on {order.date} • {order.paymentMethod}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => setInvoiceOpen(true)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#EFE2D5] bg-[#FDF3EA] hover:bg-[#F6DCC6] text-xs font-semibold text-[#1C1C1C]"
            >
              <Printer className="w-3.5 h-3.5 text-[#D2622A]" /> Download Invoice
            </button>
            <button
              type="button"
              onClick={handleReorder}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#1C1C1C] hover:bg-[#D2622A] text-white text-xs font-semibold transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Re-order
            </button>
          </div>
        </div>

        {/* 6-Step Order Tracking Timeline */}
        {order.status !== 'Cancelled' ? (
          <div className="space-y-3">
            <h2 className="font-serif text-xl text-[#1C1C1C]">Order Tracking Timeline</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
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
          <h2 className="font-serif text-xl text-[#1C1C1C]">Items in Order</h2>
          {order.items?.map((item, idx) => (
            <div
              key={`${item.productId}-${idx}`}
              className="flex items-center justify-between gap-4 p-4 rounded-2xl bg-[#FDF3EA]/55 border border-[#EFE2D5]"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-14 h-18 rounded-xl object-cover object-top bg-[#F6DCC6]"
                />
                <div className="min-w-0">
                  <Link
                    to={`/product/${item.slug}`}
                    className="text-sm font-medium text-[#1C1C1C] hover:text-[#D2622A] truncate block"
                  >
                    {item.name}
                  </Link>
                  <p className="text-xs text-[#7A4A22] mt-0.5">
                    Size: {item.selectedSize} • Colour: {item.selectedColor} • Qty:{' '}
                    {item.quantity}
                  </p>
                </div>
              </div>
              <p className="text-sm font-semibold text-[#1C1C1C] shrink-0">
                {formatPrice(item.price * item.quantity)}
              </p>
            </div>
          ))}
        </div>

        {/* Shipping & Price Breakdown */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
          <div className="p-4 rounded-2xl bg-[#FDF3EA] border border-[#EFE2D5] space-y-1 text-xs">
            <p className="font-semibold uppercase tracking-wider text-[#D2622A]">
              Shipping Address
            </p>
            <p className="font-semibold text-[#1C1C1C]">{order.address?.fullName}</p>
            <p className="text-[#7A4A22]">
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
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#EFE2D5]">
          <Link
            to="/account/returns"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#7A4A22] hover:text-[#D2622A]"
          >
            <RefreshCw className="w-3.5 h-3.5" /> Request Return / Exchange
          </Link>

          {canCancel && (
            <button
              type="button"
              onClick={() => setCancelModalOpen(true)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#D64545] hover:underline"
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
        title={`Sample Invoice — #${order.id}`}
      >
        <div className="bg-white rounded-2xl border border-[#EFE2D5] p-6 space-y-5 text-xs sm:text-sm">
          <div className="flex justify-between items-start border-b border-[#EFE2D5] pb-4">
            <div>
              <p className="font-serif text-xl font-semibold text-[#1C1C1C]">
                FATHIMA LADIS COLLECTION
              </p>
              <p className="text-xs text-[#7A4A22]">Customer Sample Tax Invoice (Demo)</p>
            </div>
            <div className="text-right text-xs text-[#7A4A22]">
              <p>Order ID: #{order.id}</p>
              <p>Date: {order.date}</p>
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase text-[#7A4A22]">Billed & Shipped To</p>
            <p className="font-medium text-[#1C1C1C] mt-1">{order.address?.fullName}</p>
            <p className="text-xs text-[#7A4A22]">
              {order.address?.house}, {order.address?.street}, {order.address?.city},{' '}
              {order.address?.state} — {order.address?.pinCode}
            </p>
          </div>

          <table className="w-full text-left text-xs border-y border-[#EFE2D5]">
            <thead>
              <tr className="text-[#7A4A22] border-b border-[#EFE2D5]">
                <th className="py-2">Item</th>
                <th className="py-2">Variant</th>
                <th className="py-2">Qty</th>
                <th className="py-2 text-right">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EFE2D5]">
              {order.items?.map((item, i) => (
                <tr key={i}>
                  <td className="py-2.5 font-medium text-[#1C1C1C]">{item.name}</td>
                  <td className="py-2.5 text-[#7A4A22]">
                    {item.selectedSize} / {item.selectedColor}
                  </td>
                  <td className="py-2.5">{item.quantity}</td>
                  <td className="py-2.5 text-right font-semibold">
                    {formatPrice(item.price * item.quantity)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="flex justify-between items-center font-semibold text-base text-[#1C1C1C]">
            <span>Total Paid / Payable ({order.paymentMethod})</span>
            <span>{formatPrice(order.total)}</span>
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#D2622A] text-white text-xs font-semibold"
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
