import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Printer, CheckCircle2, Save, MessageCircle, Download } from 'lucide-react';
import { buildAdminOrderWhatsAppUrl } from '../../../utils/whatsappOrderMessage';
import { useAdmin } from '../../../context/AdminContext';
import { useToast } from '../../../context/ToastContext';
import { formatPrice } from '../../../utils/formatPrice';
import { buildInvoiceData, downloadInvoicePdf } from '../../../utils/invoiceGenerator';
import AdminLayout from '../../../components/admin/AdminLayout';
import StatusBadge from '../../../components/admin/StatusBadge';
import OrderInvoiceModal from '../../../components/orders/OrderInvoiceModal';
import AdminSelect from '../../../components/admin/AdminSelect';

const ALLOWED_FLOW = [
  'Order Placed',
  'Confirmed',
  'Processing',
  'Packed',
  'Shipped',
  'Out for Delivery',
  'Delivered',
  'Cancelled',
];

export default function AdminOrderDetailsPage() {
  const { id } = useParams();
  const { adminOrders, updateOrder } = useAdmin();
  const { showToast } = useToast();

  const order = adminOrders.find((o) => o.id === id) || adminOrders[0];
  const [nextStatus, setNextStatus] = useState(order?.status || 'Processing');
  const [nextPayStatus, setNextPayStatus] = useState(
    order?.paymentStatus || (order?.status === 'Delivered' ? 'Paid' : 'Pending')
  );
  const [notes, setNotes] = useState(order?.notes || '');
  const [invoiceOpen, setInvoiceOpen] = useState(false);

  const inv = buildInvoiceData(order);

  if (!order) {
    return (
      <AdminLayout breadcrumb="Order Details">
        <div className="bg-white rounded-2xl border border-[#EAEAEA] p-8 text-center">
          Order not found.
        </div>
      </AdminLayout>
    );
  }

  const handleSaveStatus = () => {
    const stepMap = {
      'Order Placed': 1,
      Confirmed: 2,
      Processing: 2,
      Packed: 3,
      Shipped: 4,
      'Out for Delivery': 5,
      Delivered: 6,
    };
    updateOrder(order.id, {
      status: nextStatus,
      trackingStep: stepMap[nextStatus] || order.trackingStep,
      paymentStatus: nextStatus === 'Delivered' ? 'Paid' : nextPayStatus,
      notes,
    });
    showToast(`Order #${order.id} updated to ${nextStatus}`, 'success');
  };

  const handleDownloadPdf = () => {
    if (downloadInvoicePdf(order) && inv) {
      showToast(`Downloaded ${inv.invoiceNumber}.pdf`, 'success');
    }
  };

  return (
    <AdminLayout breadcrumb={`Order #${order.id}`}>
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link
              to="/admin/orders"
              className="w-10 h-10 rounded-xl bg-white border border-[#EAEAEA] flex items-center justify-center"
            >
              <ArrowLeft className="w-4 h-4" />
            </Link>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-bold text-[#1C1C1C]">
                  Order #{order.id}
                </h1>
                <StatusBadge status={order.status} />
              </div>
              <p className="text-xs text-[#7A4A22]">
                Placed on {order.date} • {order.paymentMethod}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <a
              href={buildAdminOrderWhatsAppUrl(order)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#25D366] hover:bg-[#1FB858] text-white text-xs font-semibold"
            >
              <MessageCircle className="w-4 h-4" /> WhatsApp Alert
            </a>
            <button
              type="button"
              onClick={() => setInvoiceOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-[#EAEAEA] hover:border-[#D2622A] text-xs font-semibold text-[#1C1C1C]"
            >
              <Printer className="w-4 h-4 text-[#D2622A]" /> View Invoice
            </button>
            <button
              type="button"
              onClick={handleDownloadPdf}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#D2622A] hover:bg-[#B64F1D] text-white text-xs font-semibold"
            >
              <Download className="w-4 h-4" /> Download PDF
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8 space-y-6">
            {/* Ordered Items */}
            <section className="bg-white rounded-2xl border border-[#EAEAEA] p-5 space-y-4">
              <h2 className="text-base font-semibold text-[#1C1C1C]">Ordered Products</h2>
              <div className="space-y-3">
                {order.items?.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-xl bg-[#F7F7F7] flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-12 h-16 rounded-lg object-cover object-top shrink-0"
                      />
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-[#1C1C1C] truncate">{item.name}</p>
                        <p className="text-xs text-[#7A4A22]">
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
            </section>

            {/* Fulfilment & Notes Control */}
            <section className="bg-white rounded-2xl border border-[#EAEAEA] p-5 space-y-4">
              <h2 className="text-base font-semibold text-[#1C1C1C]">
                Update Fulfilment & Admin Notes
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-lg">
                <div>
                  <label className="text-xs font-medium text-[#7A4A22] block mb-1">
                    Order Status
                  </label>
                  <AdminSelect
                    value={nextStatus}
                    onChange={setNextStatus}
                    options={ALLOWED_FLOW}
                    ariaLabel="Order status"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-[#7A4A22] block mb-1">
                    Payment Status
                  </label>
                  <AdminSelect
                    value={nextPayStatus}
                    onChange={setNextPayStatus}
                    options={['Pending', 'Paid', 'Payable on Delivery', 'Refunded']}
                    ariaLabel="Payment status"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-medium text-[#7A4A22] block mb-1">
                  Internal Admin Notes
                </label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Packing instructions or internal order remarks..."
                  className="w-full p-3 rounded-xl bg-[#F7F7F7] border border-[#EAEAEA] text-xs"
                />
              </div>

              <button
                type="button"
                onClick={handleSaveStatus}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#D2622A] hover:bg-[#B64F1D] text-white text-xs font-semibold"
              >
                <Save className="w-4 h-4" /> Save Order Update
              </button>
            </section>
          </div>

          {/* Right: Customer, Address, Payment */}
          <div className="lg:col-span-4 space-y-5">
            <section className="bg-white rounded-2xl border border-[#EAEAEA] p-5 space-y-2 text-xs">
              <h2 className="text-sm font-semibold text-[#1C1C1C]">Customer & Delivery</h2>
              <p className="font-semibold text-[#1C1C1C]">{order.address?.fullName}</p>
              <p className="text-[#7A4A22] leading-relaxed">
                {order.address?.house}, {order.address?.street}, {order.address?.area},{' '}
                {order.address?.city}, {order.address?.state} — {order.address?.pinCode}
              </p>
              <p className="font-medium text-[#1C1C1C] pt-1">
                Mobile: +91 {order.address?.mobile}
              </p>
            </section>

            <section className="bg-white rounded-2xl border border-[#EAEAEA] p-5 space-y-2.5 text-xs">
              <div className="flex items-center justify-between gap-2 pb-1 border-b border-[#F0EAE4]">
                <h2 className="text-sm font-semibold text-[#1C1C1C]">Payment &amp; Billing Summary</h2>
                {inv?.invoiceNumber && (
                  <span className="font-mono text-[11px] font-semibold text-[#D2622A]">
                    {inv.invoiceNumber}
                  </span>
                )}
              </div>

              <div className="flex justify-between text-[#7A4A22]">
                <span>Payment Method</span>
                <span className="font-semibold text-[#1C1C1C]">{order.paymentMethod}</span>
              </div>

              <div className="flex justify-between text-[#7A4A22]">
                <span>Items Subtotal</span>
                <span className="font-medium text-[#1C1C1C]">
                  {formatPrice(inv?.subtotal ?? order.subtotal ?? order.total)}
                </span>
              </div>

              <div className="flex justify-between text-[#7A4A22]">
                <span>
                  Discount {order.couponCode ? `(${order.couponCode})` : ''}
                </span>
                <span
                  className={
                    Number(inv?.discount || 0) > 0
                      ? 'text-[#2E9E5B] font-semibold'
                      : 'text-[#7A4A22]'
                  }
                >
                  {Number(inv?.discount || 0) > 0
                    ? `− ${formatPrice(inv.discount)}`
                    : '₹0'}
                </span>
              </div>

              <div className="flex justify-between text-[#7A4A22]">
                <span>Shipping Charge</span>
                <span className="font-medium text-[#1C1C1C]">
                  {Number(inv?.shippingCharge || 0) > 0
                    ? formatPrice(inv.shippingCharge)
                    : 'Free'}
                </span>
              </div>

              <div className="flex justify-between text-[#7A4A22]">
                <span>Taxable Value</span>
                <span>{formatPrice(inv?.taxableValue || 0)}</span>
              </div>

              <div className="flex justify-between text-[#7A4A22]">
                <span>GST (5% Incl. CGST/SGST)</span>
                <span>{formatPrice(inv?.totalGst || 0)}</span>
              </div>

              <div className="flex justify-between font-bold text-sm text-[#1C1C1C] pt-2 border-t border-[#EAEAEA]">
                <span>Net Payable / Total</span>
                <span>{formatPrice(order.total)}</span>
              </div>

              <div className="pt-1 flex items-center justify-between">
                <span className="text-[#7A4A22]">Payment Status</span>
                <StatusBadge status={order.paymentStatus || nextPayStatus || 'Pending'} />
              </div>
            </section>

            <section className="bg-white rounded-2xl border border-[#EAEAEA] p-5 space-y-2.5 text-xs">
              <h2 className="text-sm font-semibold text-[#1C1C1C]">Order Timeline</h2>
              {['Order Placed', 'Confirmed', 'Packed', 'Shipped', 'Delivered'].map((st, idx) => (
                <div key={st} className="flex items-center gap-2">
                  <CheckCircle2
                    className={`w-4 h-4 ${
                      idx + 1 <= (order.trackingStep || 2)
                        ? 'text-[#2E9E5B]'
                        : 'text-[#EAEAEA]'
                    }`}
                  />
                  <span className="text-[#1C1C1C]">{st}</span>
                </div>
              ))}
            </section>
          </div>
        </div>
      </div>

      <OrderInvoiceModal
        isOpen={invoiceOpen}
        onClose={() => setInvoiceOpen(false)}
        order={order}
        isAdmin
      />
    </AdminLayout>
  );
}
