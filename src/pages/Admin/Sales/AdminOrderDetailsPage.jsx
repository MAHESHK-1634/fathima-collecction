import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Printer, CheckCircle2, Save, MessageCircle } from 'lucide-react';
import { buildAdminOrderWhatsAppUrl } from '../../../utils/whatsappOrderMessage';
import { useAdmin } from '../../../context/AdminContext';
import { useToast } from '../../../context/ToastContext';
import { formatPrice } from '../../../utils/formatPrice';
import AdminLayout from '../../../components/admin/AdminLayout';
import StatusBadge from '../../../components/admin/StatusBadge';
import Modal from '../../../components/common/Modal';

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
  const [notes, setNotes] = useState(order?.notes || '');
  const [invoiceOpen, setInvoiceOpen] = useState(false);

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
      paymentStatus: nextStatus === 'Delivered' ? 'Paid' : order.paymentStatus,
      notes,
    });
    showToast(`Order #${order.id} updated to ${nextStatus}`, 'success');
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
              <Printer className="w-4 h-4 text-[#D2622A]" /> Print / Sample Invoice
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
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-medium text-[#7A4A22] block mb-1">
                    Order Status
                  </label>
                  <select
                    value={nextStatus}
                    onChange={(e) => setNextStatus(e.target.value)}
                    className="w-full h-10 px-3 rounded-xl bg-[#F7F7F7] border border-[#EAEAEA] text-sm"
                  >
                    {ALLOWED_FLOW.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-medium text-[#7A4A22] block mb-1">
                    Courier & Tracking
                  </label>
                  <p className="h-10 px-3 rounded-xl bg-[#F7F7F7] border border-[#EAEAEA] text-xs flex items-center text-[#1C1C1C]">
                    {order.courier} • {order.trackingId}
                  </p>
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
                  placeholder="Packing instructions, call confirmation, or courier remarks..."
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
              <h2 className="text-sm font-semibold text-[#1C1C1C]">Payment Summary</h2>
              <div className="flex justify-between text-[#7A4A22]">
                <span>Subtotal</span>
                <span>{formatPrice(order.subtotal || order.total)}</span>
              </div>
              {order.discount > 0 && (
                <div className="flex justify-between text-[#2E9E5B]">
                  <span>Discount</span>
                  <span>− {formatPrice(order.discount)}</span>
                </div>
              )}
              <div className="flex justify-between font-bold text-sm text-[#1C1C1C] pt-2 border-t border-[#EAEAEA]">
                <span>Total</span>
                <span>{formatPrice(order.total)}</span>
              </div>
              <div className="pt-1 flex items-center justify-between">
                <span className="text-[#7A4A22]">Payment Status</span>
                <StatusBadge status={order.paymentStatus || 'Pending'} />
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

      <Modal
        isOpen={invoiceOpen}
        onClose={() => setInvoiceOpen(false)}
        title={`Invoice — #${order.id}`}
      >
        <div className="bg-white rounded-xl border border-[#EAEAEA] p-5 space-y-4 text-xs">
          <div className="flex justify-between border-b border-[#EAEAEA] pb-3">
            <div>
              <p className="font-serif text-lg font-semibold">FATHIMA LADIS COLLECTION</p>
              <p className="text-[#7A4A22]">Admin Sample Invoice</p>
            </div>
            <div className="text-right">
              <p>#{order.id}</p>
              <p>{order.date}</p>
            </div>
          </div>
          <p>
            <strong>Customer:</strong> {order.address?.fullName} ({order.address?.city} —{' '}
            {order.address?.pinCode})
          </p>
          <p className="text-sm font-bold">Total: {formatPrice(order.total)}</p>
          <button
            type="button"
            onClick={() => window.print()}
            className="px-4 py-2 rounded-xl bg-[#D2622A] text-white font-semibold"
          >
            Print Invoice
          </button>
        </div>
      </Modal>
    </AdminLayout>
  );
}
