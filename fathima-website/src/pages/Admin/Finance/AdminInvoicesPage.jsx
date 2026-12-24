import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FileSpreadsheet,
  IndianRupee,
  CheckCircle2,
  Clock,
  Tag,
  Download,
  Search,
  CreditCard,
  Banknote,
} from 'lucide-react';
import { useAdmin } from '../../../context/AdminContext';
import { useToast } from '../../../context/ToastContext';
import { formatPrice } from '../../../utils/formatPrice';
import { buildInvoiceData, downloadInvoicePdf } from '../../../utils/invoiceGenerator';
import AdminLayout from '../../../components/admin/AdminLayout';
import DashboardStatCard from '../../../components/admin/DashboardStatCard';
import StatusBadge from '../../../components/admin/StatusBadge';
import AdminSelect from '../../../components/admin/AdminSelect';
import OrderInvoiceModal from '../../../components/orders/OrderInvoiceModal';
import SortableTh from '../../../components/admin/SortableTh';
import TablePagination from '../../../components/admin/TablePagination';
import { useTableSort } from '../../../hooks/useTableSort';
import { useTablePagination } from '../../../hooks/useTablePagination';

export default function AdminInvoicesPage() {
  const { adminOrders, updateOrder } = useAdmin();
  const { showToast } = useToast();

  const [query, setQuery] = useState('');
  const [methodFilter, setMethodFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [invoiceOrder, setInvoiceOrder] = useState(null);

  const enrichedInvoices = useMemo(
    () =>
      adminOrders.map((ord) => {
        const inv = buildInvoiceData(ord);
        const isOnline = String(inv.paymentMethod).toLowerCase().includes('online');
        const resolvedPayStatus =
          ord.paymentStatus || (ord.status === 'Delivered' ? 'Paid' : isOnline ? 'Paid' : 'Pending');
        const txRef = isOnline ? `PAY-${ord.id.replace(/[^0-9]/g, '').slice(-6) || '849201'}` : 'COD Collection';
        return {
          ord,
          inv,
          isOnline,
          resolvedPayStatus,
          txRef,
        };
      }),
    [adminOrders]
  );

  const stats = useMemo(() => {
    const totalAmount = enrichedInvoices.reduce((s, x) => s + x.inv.total, 0);
    const totalDiscounts = enrichedInvoices.reduce((s, x) => s + x.inv.discount, 0);
    const discountOrders = enrichedInvoices.filter((x) => x.inv.discount > 0).length;
    const paidRows = enrichedInvoices.filter((x) => x.resolvedPayStatus === 'Paid');
    const paidAmount = paidRows.reduce((s, x) => s + x.inv.total, 0);
    const pendingRows = enrichedInvoices.filter((x) => x.resolvedPayStatus !== 'Paid');
    const pendingAmount = pendingRows.reduce((s, x) => s + x.inv.total, 0);

    return {
      totalAmount,
      totalDiscounts,
      discountOrders,
      paidCount: paidRows.length,
      paidAmount,
      pendingCount: pendingRows.length,
      pendingAmount,
    };
  }, [enrichedInvoices]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return enrichedInvoices.filter(({ ord, inv, isOnline, resolvedPayStatus }) => {
      const matchMethod =
        methodFilter === 'all'
          ? true
          : methodFilter === 'online'
          ? isOnline
          : !isOnline;
      const matchStatus =
        statusFilter === 'all' || resolvedPayStatus === statusFilter;
      const matchQuery =
        !q ||
        inv.invoiceNumber.toLowerCase().includes(q) ||
        ord.id.toLowerCase().includes(q) ||
        inv.customerName.toLowerCase().includes(q) ||
        (inv.couponCode || '').toLowerCase().includes(q) ||
        inv.customerMobile.includes(q);
      return matchMethod && matchStatus && matchQuery;
    });
  }, [enrichedInvoices, methodFilter, statusFilter, query]);

  const {
    sortedItems: sortedInvoices,
    sortConfig,
    requestSort,
  } = useTableSort(filtered, {
    date: (x) => x.inv.date || x.ord.id,
    customer: (x) => x.inv.customerName || '',
    payment: (x) => x.inv.paymentMethod || '',
    subtotal: (x) => Number(x.inv.subtotal || 0),
    gst: (x) => Number(x.inv.totalGst || 0),
    total: (x) => Number(x.inv.total || 0),
    status: (x) => x.resolvedPayStatus || '',
  });

  const pagination = useTablePagination(sortedInvoices, 10);

  const handleDownloadPdf = (ord, inv) => {
    if (downloadInvoicePdf(ord)) {
      showToast(`Downloaded ${inv.invoiceNumber}.pdf`, 'success');
    }
  };

  const togglePaymentStatus = (ord, currentStatus) => {
    const next = currentStatus === 'Paid' ? 'Pending' : 'Paid';
    updateOrder(ord.id, { paymentStatus: next });
    showToast(`Marked #${ord.id} payment as ${next}.`, 'info');
  };

  return (
    <AdminLayout breadcrumb="Invoices & Payments">
      <div className="space-y-6">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-[#1C1C1C]">
            Invoices &amp; Payment Details ({filtered.length})
          </h1>
          <p className="text-xs sm:text-sm text-[#7A4A22]">
            Track billing totals, coupon discounts, GST breakdown, payment modes, and download PDF invoices.
          </p>
        </div>

        {/* 4 Financial KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <DashboardStatCard
            title="Net Invoiced Value"
            value={formatPrice(stats.totalAmount)}
            subtitle={`${adminOrders.length} total invoices`}
            icon={IndianRupee}
            accentClass="bg-[#FDF3EA] text-[#D2622A]"
          />
          <DashboardStatCard
            title="Discounts & Coupons"
            value={formatPrice(stats.totalDiscounts)}
            subtitle={`Applied on ${stats.discountOrders} orders`}
            icon={Tag}
            accentClass="bg-indigo-50 text-indigo-700"
          />
          <DashboardStatCard
            title="Paid / Settled"
            value={formatPrice(stats.paidAmount)}
            subtitle={`${stats.paidCount} invoices settled`}
            icon={CheckCircle2}
            accentClass="bg-emerald-50 text-[#2E9E5B]"
          />
          <DashboardStatCard
            title="Pending Collection"
            value={formatPrice(stats.pendingAmount)}
            subtitle={`${stats.pendingCount} awaiting payment`}
            icon={Clock}
            accentClass="bg-amber-50 text-amber-700"
          />
        </div>

        {/* Search & Payment Filters */}
        <div className="bg-white rounded-2xl border border-[#EAEAEA] p-4 grid grid-cols-1 md:grid-cols-4 gap-3">
          <div className="relative md:col-span-2">
            <Search className="w-4 h-4 text-[#7A4A22]/70 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search Invoice, Order ID, customer, or coupon..."
              className="w-full h-10 pl-9 pr-3 rounded-xl bg-[#F7F7F7] border border-[#EAEAEA] text-xs sm:text-sm focus:outline-none focus:bg-white focus:border-[#D2622A]"
            />
          </div>

          <AdminSelect
            value={methodFilter}
            onChange={setMethodFilter}
            options={[
              { value: 'all', label: 'All Payment Methods' },
              { value: 'online', label: 'Online Payment' },
              { value: 'cod', label: 'Cash on Delivery' },
            ]}
            ariaLabel="Filter by payment method"
          />

          <AdminSelect
            align="right"
            value={statusFilter}
            onChange={setStatusFilter}
            options={[
              { value: 'all', label: 'All Payment Statuses' },
              { value: 'Paid', label: 'Paid / Settled' },
              { value: 'Pending', label: 'Pending Collection' },
            ]}
            ariaLabel="Filter by payment status"
          />
        </div>

        {/* Detailed Invoices & Payments Table */}
        <div className="bg-white rounded-2xl border border-[#EAEAEA]">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[980px] text-left text-xs sm:text-sm">
              <thead className="bg-[#F7F7F7] border-b border-[#EAEAEA] text-[11px] uppercase tracking-wider text-[#7A4A22]">
                <tr>
                  <SortableTh label="Invoice / Order" sortKey="date" sortConfig={sortConfig} onSort={requestSort} className="px-4" />
                  <SortableTh label="Customer" sortKey="customer" sortConfig={sortConfig} onSort={requestSort} />
                  <SortableTh label="Payment Details" sortKey="payment" sortConfig={sortConfig} onSort={requestSort} />
                  <SortableTh label="Subtotal & Discount" sortKey="subtotal" sortConfig={sortConfig} onSort={requestSort} />
                  <SortableTh label="GST (5%) & Shipping" sortKey="gst" sortConfig={sortConfig} onSort={requestSort} />
                  <SortableTh label="Net Total" sortKey="total" sortConfig={sortConfig} onSort={requestSort} />
                  <SortableTh label="Pay Status" sortKey="status" sortConfig={sortConfig} onSort={requestSort} />
                  <th className="py-3 px-4 text-right">Invoice</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EAEAEA]">
                {pagination.paginatedItems.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="py-12 px-4 text-center">
                      <p className="text-sm font-medium text-[#1C1C1C]">No matching invoices</p>
                      <p className="text-xs text-[#7A4A22] mt-1">
                        Adjust your search or payment filter to view other records.
                      </p>
                    </td>
                  </tr>
                ) : (
                  pagination.paginatedItems.map(({ ord, inv, isOnline, resolvedPayStatus, txRef }) => (
                    <tr key={ord.id} className="hover:bg-[#FDF3EA]/40 transition-colors">
                      <td className="py-3.5 px-4 align-top">
                        <p className="font-mono font-semibold text-[#D2622A]">
                          {inv.invoiceNumber}
                        </p>
                        <Link
                          to={`/admin/orders/${ord.id}`}
                          className="text-[11px] font-mono text-[#1C1C1C] hover:text-[#D2622A] hover:underline"
                        >
                          #{ord.id}
                        </Link>
                        <p className="text-[11px] text-[#7A4A22] mt-0.5">{inv.date}</p>
                      </td>

                      <td className="py-3.5 px-3 align-top">
                        <p className="font-medium text-[#1C1C1C]">{inv.customerName}</p>
                        <p className="text-[11px] text-[#7A4A22]">+91 {inv.customerMobile}</p>
                        {ord.address?.city && (
                          <p className="text-[11px] text-[#7A4A22]/80">{ord.address.city}</p>
                        )}
                      </td>

                      <td className="py-3.5 px-3 align-top">
                        <span
                          className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold ${
                            isOnline
                              ? 'bg-emerald-50 text-[#2E9E5B]'
                              : 'bg-[#FDF3EA] text-[#D2622A]'
                          }`}
                        >
                          {isOnline ? (
                            <CreditCard className="w-3 h-3" />
                          ) : (
                            <Banknote className="w-3 h-3" />
                          )}
                          {isOnline ? 'Online' : 'COD'}
                        </span>
                        <p className="text-[11px] font-mono text-[#7A4A22] mt-1">{txRef}</p>
                      </td>

                      <td className="py-3.5 px-3 align-top text-xs">
                        <p className="text-[#1C1C1C]">
                          Subtotal: <strong>{formatPrice(inv.subtotal)}</strong>
                        </p>
                        {inv.discount > 0 ? (
                          <div className="flex flex-wrap items-center gap-1.5 mt-1">
                            <span className="text-[#2E9E5B] font-semibold">
                              -{formatPrice(inv.discount)}
                            </span>
                            {inv.couponCode && (
                              <span className="px-1.5 py-0.5 rounded bg-[#FDF3EA] border border-[#D2622A]/20 text-[10px] font-mono font-semibold text-[#D2622A]">
                                {inv.couponCode}
                              </span>
                            )}
                          </div>
                        ) : (
                          <p className="text-[11px] text-[#7A4A22]/70 mt-1">No discount</p>
                        )}
                      </td>

                      <td className="py-3.5 px-3 align-top text-xs">
                        <p className="text-[#7A4A22]">
                          GST (Incl.): <span className="text-[#1C1C1C] font-medium">{formatPrice(inv.totalGst)}</span>
                        </p>
                        <p className="text-[11px] text-[#7A4A22] mt-0.5">
                          Shipping:{' '}
                          <span className="text-[#1C1C1C] font-medium">
                            {inv.shippingCharge > 0 ? formatPrice(inv.shippingCharge) : 'Free'}
                          </span>
                        </p>
                      </td>

                      <td className="py-3.5 px-3 align-top">
                        <p className="font-bold text-[#1C1C1C]">{formatPrice(inv.total)}</p>
                        <p className="text-[10px] text-[#7A4A22]">
                          Taxable {formatPrice(inv.taxableValue)}
                        </p>
                      </td>

                      <td className="py-3.5 px-3 align-top">
                        <button
                          type="button"
                          onClick={() => togglePaymentStatus(ord, resolvedPayStatus)}
                          title="Click to toggle Paid / Pending"
                        >
                          <StatusBadge status={resolvedPayStatus} />
                        </button>
                      </td>

                      <td className="py-3.5 px-4 align-top text-right">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => setInvoiceOrder(ord)}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#FDF3EA] hover:bg-[#F6DCC6] text-[#D2622A] text-xs font-semibold transition-colors"
                          >
                            <FileSpreadsheet className="w-3.5 h-3.5" /> View
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDownloadPdf(ord, inv)}
                            title="Download PDF"
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#D2622A] hover:bg-[#b85322] text-white text-xs font-semibold transition-colors"
                          >
                            <Download className="w-3.5 h-3.5" /> PDF
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
          <TablePagination
            currentPage={pagination.currentPage}
            totalPages={pagination.totalPages}
            pageSize={pagination.pageSize}
            totalItems={pagination.totalItems}
            startItem={pagination.startItem}
            endItem={pagination.endItem}
            onPageChange={pagination.setPage}
            onPageSizeChange={pagination.setPageSize}
            className="rounded-b-2xl"
          />
        </div>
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
