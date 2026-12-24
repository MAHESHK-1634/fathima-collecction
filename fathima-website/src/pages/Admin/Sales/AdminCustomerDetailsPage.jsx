import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  UserCheck,
  MapPin,
  ShoppingBag,
  IndianRupee,
  TrendingUp,
  RefreshCw,
  FileText,
  Download,
  ExternalLink,
  MessageCircle,
  Star,
  KeyRound,
  Mail,
  Phone,
  Calendar,
} from 'lucide-react';
import { useAdmin } from '../../../context/AdminContext';
import { useToast } from '../../../context/ToastContext';
import { SAMPLE_ADDRESSES } from '../../../data/orders';
import { formatPrice } from '../../../utils/formatPrice';
import { buildInvoiceData, downloadInvoicePdf } from '../../../utils/invoiceGenerator';
import AdminLayout from '../../../components/admin/AdminLayout';
import DashboardStatCard from '../../../components/admin/DashboardStatCard';
import StatusBadge from '../../../components/admin/StatusBadge';
import OrderInvoiceModal from '../../../components/orders/OrderInvoiceModal';

export default function AdminCustomerDetailsPage() {
  const { id } = useParams();
  const {
    adminCustomers,
    setAdminCustomers,
    adminOrders,
    adminReturns,
    adminReviews,
  } = useAdmin();
  const { showToast } = useToast();

  const [activeTab, setActiveTab] = useState('orders');
  const [invoiceOrder, setInvoiceOrder] = useState(null);

  const customer = adminCustomers.find((c) => c.id === id) || adminCustomers[0];

  const customerOrders = useMemo(() => {
    if (!customer) return [];
    const nameLower = customer.name.toLowerCase();
    const emailLower = (customer.email || '').toLowerCase();
    return adminOrders.filter((ord) => {
      const ordEmail = (ord.customerEmail || '').toLowerCase();
      const ordPhone = ord.customerPhone || ord.address?.mobile || '';
      const ordName = (ord.customerName || ord.address?.fullName || '').toLowerCase();
      return (
        (emailLower && ordEmail === emailLower) ||
        (customer.mobile && ordPhone === customer.mobile) ||
        ordName === nameLower
      );
    });
  }, [adminOrders, customer]);

  const savedAddresses = useMemo(() => {
    if (!customer) return [];
    const list = [];
    const seen = new Set();

    const pushAddr = (addr, fallbackLabel = 'Shipping') => {
      if (!addr) return;
      const line = [addr.house, addr.street, addr.area, addr.city, addr.state]
        .filter(Boolean)
        .join(', ');
      if (!line) return;
      const key = `${line}-${addr.pinCode || ''}`.toLowerCase();
      if (seen.has(key)) return;
      seen.add(key);
      list.push({
        id: addr.id || key,
        label: addr.label || fallbackLabel,
        fullName: addr.fullName || customer.name,
        mobile: addr.mobile || customer.mobile,
        line,
        pinCode: addr.pinCode || '',
        isDefault: Boolean(addr.isDefault),
      });
    };

    if (customer.id === 'CUST-1001') {
      SAMPLE_ADDRESSES.forEach((a) => pushAddr(a));
    }
    customerOrders.forEach((o, idx) => pushAddr(o.address, `Order Address ${idx + 1}`));
    return list;
  }, [customer, customerOrders]);

  const customerReturns = useMemo(() => {
    const orderIds = new Set(customerOrders.map((o) => o.id));
    return adminReturns.filter((r) => orderIds.has(r.orderId));
  }, [adminReturns, customerOrders]);

  const customerReviews = useMemo(() => {
    if (!customer) return [];
    const firstName = customer.name.split(' ')[0].toLowerCase();
    return adminReviews.filter((rev) => {
      const reviewer = (rev.customerName || rev.name || '').toLowerCase();
      return reviewer === customer.name.toLowerCase() || reviewer.startsWith(firstName);
    });
  }, [adminReviews, customer]);

  if (!customer) return null;

  const loginHandle = customer.username || customer.email.split('@')[0];
  const lifetimeRevenue = Math.max(
    Number(customer.totalSpent || 0),
    customerOrders.reduce((s, o) => s + Number(o.total || 0), 0)
  );
  const totalOrdersCount = Math.max(Number(customer.ordersCount || 0), customerOrders.length);
  const avgOrderValue = Math.round(lifetimeRevenue / Math.max(1, totalOrdersCount));
  const customerTier =
    lifetimeRevenue >= 15000 ? 'VIP Patron' : lifetimeRevenue >= 8000 ? 'Gold Member' : 'Member';

  const toggleStatus = () => {
    const next = customer.status === 'Active' ? 'Inactive' : 'Active';
    setAdminCustomers((prev) =>
      prev.map((c) => (c.id === customer.id ? { ...c, status: next } : c))
    );
    showToast(`Account set to ${next}.`, 'info');
  };

  const handleDownloadPdf = (ord) => {
    const inv = buildInvoiceData(ord);
    if (downloadInvoicePdf(ord) && inv) {
      showToast(`Downloaded ${inv.invoiceNumber}.pdf`, 'success');
    }
  };

  return (
    <AdminLayout breadcrumb={customer.name}>
      <div className="space-y-6">
        {/* Header Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link
              to="/admin/customers"
              aria-label="Back to customers"
              className="w-10 h-10 rounded-xl bg-white border border-[#EAEAEA] hover:border-[#D2622A] flex items-center justify-center transition-colors"
            >
              <ArrowLeft className="w-4 h-4 text-[#1C1C1C]" />
            </Link>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-bold text-[#1C1C1C]">
                  {customer.name}
                </h1>
                <StatusBadge status={customer.status} />
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#FDF3EA] text-[#D2622A] border border-[#D2622A]/20">
                  {customerTier}
                </span>
              </div>
              <p className="text-xs text-[#7A4A22] mt-0.5">
                {customer.id} • Login ID: <span className="font-medium text-[#1C1C1C]">{customer.email}</span> • Joined {customer.joinedAt}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={`https://wa.me/91${customer.mobile}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#25D366]/10 border border-[#25D366]/30 text-[#128C7E] text-xs font-semibold hover:bg-[#25D366]/20 transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5" /> WhatsApp
            </a>
            <button
              type="button"
              onClick={toggleStatus}
              className="px-4 py-2 rounded-xl bg-white border border-[#EAEAEA] text-xs font-semibold text-[#1C1C1C] hover:border-[#D2622A] transition-colors"
            >
              {customer.status === 'Active' ? 'Deactivate Account' : 'Activate Account'}
            </button>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <DashboardStatCard
            title="Total Orders"
            value={totalOrdersCount}
            subtitle={`${customerOrders.length} recorded in order ledger`}
            icon={ShoppingBag}
            accentClass="bg-[#FDF3EA] text-[#D2622A]"
          />
          <DashboardStatCard
            title="Lifetime Revenue"
            value={formatPrice(lifetimeRevenue)}
            subtitle="Gross value across purchases"
            icon={IndianRupee}
            accentClass="bg-emerald-50 text-[#2E9E5B]"
          />
          <DashboardStatCard
            title="Avg Order Value"
            value={formatPrice(avgOrderValue)}
            subtitle="Per completed/active order"
            icon={TrendingUp}
            accentClass="bg-amber-50 text-amber-700"
          />
          <DashboardStatCard
            title="Returns & Reviews"
            value={`${customerReturns.length} / ${customerReviews.length}`}
            subtitle="Return requests / submitted reviews"
            icon={RefreshCw}
            accentClass="bg-indigo-50 text-indigo-700"
          />
        </div>

        {/* Login & Profile Info + Saved Delivery Addresses */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {/* Account & Login Information */}
          <section className="bg-white rounded-2xl border border-[#EAEAEA] p-5 space-y-4">
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#F0EAE4]">
              <h2 className="text-base font-semibold text-[#1C1C1C] flex items-center gap-2">
                <UserCheck className="w-4 h-4 text-[#D2622A]" />
                Account &amp; Login Information
              </h2>
              <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-emerald-50 text-[#2E9E5B]">
                Email &amp; Phone Verified
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="rounded-xl bg-[#F7F7F7] p-3 space-y-1">
                <span className="text-[11px] text-[#7A4A22] flex items-center gap-1">
                  <KeyRound className="w-3 h-3 text-[#D2622A]" /> Customer ID &amp; Handle
                </span>
                <p className="font-semibold text-[#1C1C1C] font-mono">
                  {customer.id} • @{loginHandle}
                </p>
              </div>
              <div className="rounded-xl bg-[#F7F7F7] p-3 space-y-1">
                <span className="text-[11px] text-[#7A4A22] flex items-center gap-1">
                  <Mail className="w-3 h-3 text-[#D2622A]" /> Login Email ID
                </span>
                <p className="font-semibold text-[#1C1C1C] break-all">{customer.email}</p>
              </div>
              <div className="rounded-xl bg-[#F7F7F7] p-3 space-y-1">
                <span className="text-[11px] text-[#7A4A22] flex items-center gap-1">
                  <Phone className="w-3 h-3 text-[#D2622A]" /> Registered Mobile
                </span>
                <p className="font-semibold text-[#1C1C1C]">+91 {customer.mobile}</p>
              </div>
              <div className="rounded-xl bg-[#F7F7F7] p-3 space-y-1">
                <span className="text-[11px] text-[#7A4A22] flex items-center gap-1">
                  <Calendar className="w-3 h-3 text-[#D2622A]" /> Member Since &amp; City
                </span>
                <p className="font-semibold text-[#1C1C1C]">
                  {customer.joinedAt} • {customer.city}
                </p>
              </div>
            </div>
          </section>

          {/* Saved Customer Addresses */}
          <section className="bg-white rounded-2xl border border-[#EAEAEA] p-5 space-y-4">
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#F0EAE4]">
              <h2 className="text-base font-semibold text-[#1C1C1C] flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#D2622A]" />
                Saved Delivery Addresses ({savedAddresses.length})
              </h2>
            </div>

            {savedAddresses.length === 0 ? (
              <div className="rounded-xl bg-[#FDF3EA]/50 border border-[#EFE2D5] p-4 text-xs text-[#7A4A22]">
                Primary Region: <strong className="text-[#1C1C1C]">{customer.city}</strong>. No full street address captured in order history yet.
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {savedAddresses.map((addr) => (
                  <div
                    key={addr.id}
                    className="rounded-xl bg-[#FDF3EA]/50 border border-[#EFE2D5] p-3.5 text-xs space-y-1"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-semibold text-[#1C1C1C]">{addr.label}</span>
                      {addr.isDefault && (
                        <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[#D2622A] text-white">
                          Default
                        </span>
                      )}
                    </div>
                    <p className="font-medium text-[#1C1C1C]">{addr.fullName}</p>
                    <p className="text-[#7A4A22] leading-relaxed">
                      {addr.line}
                      {addr.pinCode ? ` — ${addr.pinCode}` : ''}
                    </p>
                    <p className="text-[11px] text-[#7A4A22]">+91 {addr.mobile}</p>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>

        {/* Orders & Invoices / Returns / Reviews Panel */}
        <section className="bg-white rounded-2xl border border-[#EAEAEA] overflow-hidden">
          <div className="px-5 pt-4 pb-3 border-b border-[#EAEAEA] flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
              {[
                { id: 'orders', label: `Orders & Invoices (${customerOrders.length})` },
                { id: 'returns', label: `Returns & Exchanges (${customerReturns.length})` },
                { id: 'reviews', label: `Reviews (${customerReviews.length})` },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`shrink-0 px-4 py-2 rounded-full text-xs font-semibold border transition-colors ${
                    activeTab === tab.id
                      ? 'bg-[#D2622A] text-white border-[#D2622A]'
                      : 'bg-[#F7F7F7] text-[#7A4A22] border-[#EAEAEA] hover:border-[#D2622A]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="p-5">
            {activeTab === 'orders' && (
              <div className="space-y-4">
                {customerOrders.length === 0 ? (
                  <p className="text-xs text-[#7A4A22] py-6 text-center">
                    No matching orders found for {customer.name} in the active order store.
                  </p>
                ) : (
                  customerOrders.map((ord) => {
                    const inv = buildInvoiceData(ord);
                    return (
                      <article
                        key={ord.id}
                        className="rounded-2xl border border-[#EFE2D5] overflow-hidden"
                      >
                        {/* Order Header */}
                        <div className="bg-[#FDF3EA]/60 px-4 py-3 flex flex-wrap items-center justify-between gap-3 border-b border-[#EFE2D5]">
                          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs">
                            <Link
                              to={`/admin/orders/${ord.id}`}
                              className="font-mono font-bold text-[#D2622A] hover:underline"
                            >
                              #{ord.id}
                            </Link>
                            <span className="text-[#7A4A22]">Placed {ord.date}</span>
                            <span className="text-[#7A4A22]">• {ord.paymentMethod}</span>
                            {inv?.invoiceNumber && (
                              <span className="px-2 py-0.5 rounded-full bg-white border border-[#EFE2D5] text-[11px] font-medium text-[#1C1C1C]">
                                {inv.invoiceNumber}
                              </span>
                            )}
                            <StatusBadge status={ord.status} />
                          </div>

                          <div className="flex flex-wrap items-center gap-2">
                            <button
                              type="button"
                              onClick={() => setInvoiceOrder(ord)}
                              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-white border border-[#EFE2D5] text-[#1C1C1C] hover:border-[#D2622A] text-xs font-semibold transition-colors"
                            >
                              <FileText className="w-3.5 h-3.5 text-[#D2622A]" /> View Invoice
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDownloadPdf(ord)}
                              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#D2622A] hover:bg-[#b85322] text-white text-xs font-semibold transition-colors"
                            >
                              <Download className="w-3.5 h-3.5" /> PDF
                            </button>
                            <Link
                              to={`/admin/orders/${ord.id}`}
                              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#1C1C1C] text-white text-xs font-semibold hover:bg-[#D2622A] transition-colors"
                            >
                              <ExternalLink className="w-3.5 h-3.5" /> Order
                            </Link>
                          </div>
                        </div>

                        {/* Line Items + Financial Summary */}
                        <div className="p-4 bg-white space-y-3">
                          <div className="divide-y divide-[#F0EAE4]">
                            {(ord.items || []).map((item, idx) => (
                              <div
                                key={`${ord.id}-${item.productId || idx}`}
                                className="py-2.5 first:pt-0 last:pb-0 flex items-center justify-between gap-3 text-xs"
                              >
                                <div className="flex items-center gap-3 min-w-0">
                                  {item.image && (
                                    <img
                                      src={item.image}
                                      alt={item.name}
                                      className="w-11 h-14 rounded-lg object-cover object-top bg-[#FDF3EA] shrink-0"
                                    />
                                  )}
                                  <div className="min-w-0">
                                    <p className="font-semibold text-[#1C1C1C] truncate">
                                      {item.name}
                                    </p>
                                    <p className="text-[11px] text-[#7A4A22] mt-0.5">
                                      Size: {item.selectedSize || 'Standard'}
                                      {item.selectedColor ? ` • ${item.selectedColor}` : ''} • Qty{' '}
                                      {item.quantity}
                                    </p>
                                  </div>
                                </div>
                                <div className="text-right shrink-0">
                                  <p className="font-semibold text-[#1C1C1C]">
                                    {formatPrice(item.price * item.quantity)}
                                  </p>
                                  <p className="text-[11px] text-[#7A4A22]">
                                    {formatPrice(item.price)} each
                                  </p>
                                </div>
                              </div>
                            ))}
                          </div>

                          <div className="pt-3 border-t border-[#F0EAE4] flex flex-wrap items-center justify-between gap-2 text-xs text-[#7A4A22]">
                            <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                              <span>
                                Subtotal:{' '}
                                <strong className="text-[#1C1C1C]">
                                  {formatPrice(ord.subtotal || ord.total)}
                                </strong>
                              </span>
                              {Number(ord.discount) > 0 && (
                                <span className="text-[#2E9E5B]">
                                  Discount{ord.couponCode ? ` (${ord.couponCode})` : ''}: -
                                  {formatPrice(ord.discount)}
                                </span>
                              )}
                              <span>
                                Shipping:{' '}
                                <strong className="text-[#1C1C1C]">
                                  {Number(ord.shippingCharge) > 0
                                    ? formatPrice(ord.shippingCharge)
                                    : 'Free'}
                                </strong>
                              </span>
                            </div>
                            <p className="text-sm font-bold text-[#1C1C1C]">
                              Total Paid: {formatPrice(ord.total)}
                            </p>
                          </div>
                        </div>
                      </article>
                    );
                  })
                )}
              </div>
            )}

            {activeTab === 'returns' && (
              <div className="space-y-3">
                {customerReturns.length === 0 ? (
                  <p className="text-xs text-[#7A4A22] py-6 text-center">
                    No return or exchange requests associated with {customer.name}.
                  </p>
                ) : (
                  customerReturns.map((req) => (
                    <div
                      key={req.id}
                      className="rounded-xl border border-[#EFE2D5] p-4 flex flex-wrap items-center justify-between gap-3 text-xs"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="font-mono font-semibold text-[#1C1C1C]">{req.id}</span>
                          <span className="px-2 py-0.5 rounded-full bg-[#FDF3EA] text-[#D2622A] font-semibold text-[11px]">
                            {req.type}
                          </span>
                          <StatusBadge status={req.status} />
                        </div>
                        <p className="font-medium text-[#1C1C1C]">
                          {req.productName} • Order #{req.orderId}
                        </p>
                        <p className="text-[#7A4A22]">{req.reason}</p>
                      </div>
                      <Link
                        to="/admin/returns"
                        className="px-3 py-1.5 rounded-lg bg-[#FDF3EA] text-[#D2622A] font-semibold"
                      >
                        Manage Return
                      </Link>
                    </div>
                  ))
                )}
              </div>
            )}

            {activeTab === 'reviews' && (
              <div className="space-y-3">
                {customerReviews.length === 0 ? (
                  <p className="text-xs text-[#7A4A22] py-6 text-center">
                    No product reviews submitted by {customer.name} yet.
                  </p>
                ) : (
                  customerReviews.map((rev) => (
                    <div
                      key={rev.id}
                      className="rounded-xl border border-[#EFE2D5] p-4 space-y-1.5 text-xs"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="inline-flex items-center gap-1 font-semibold text-[#D2622A]">
                            <Star className="w-3.5 h-3.5 fill-[#D2622A]" /> {rev.rating}.0
                          </span>
                          <span className="font-semibold text-[#1C1C1C]">{rev.title}</span>
                        </div>
                        <StatusBadge status={rev.status || 'Approved'} />
                      </div>
                      <p className="text-[#7A4A22] leading-relaxed">{rev.comment}</p>
                      <p className="text-[11px] text-[#7A4A22]">Posted {rev.date}</p>
                    </div>
                  ))
                )}
              </div>
            )}
          </div>
        </section>
      </div>

      <OrderInvoiceModal
        isOpen={Boolean(invoiceOrder)}
        onClose={() => setInvoiceOrder(null)}
        order={invoiceOrder}
        isAdmin
      />
    </AdminLayout>
  );
}
