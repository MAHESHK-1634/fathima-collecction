import { Link, useLocation } from 'react-router-dom';
import { CreditCard, Banknote, CheckCircle2, FileSpreadsheet } from 'lucide-react';
import { useAdmin } from '../../../context/AdminContext';
import { useToast } from '../../../context/ToastContext';
import { formatPrice } from '../../../utils/formatPrice';
import AdminLayout from '../../../components/admin/AdminLayout';
import DashboardStatCard from '../../../components/admin/DashboardStatCard';
import StatusBadge from '../../../components/admin/StatusBadge';

export default function AdminPaymentsPage() {
  const { pathname } = useLocation();
  const { adminOrders, updateOrder } = useAdmin();
  const { showToast } = useToast();

  const isCodMode = pathname === '/admin/cod';
  const isInvoicesMode = pathname === '/admin/invoices';

  const displayedOrders = isCodMode
    ? adminOrders.filter((o) => o.paymentMethod === 'Cash on Delivery')
    : adminOrders;

  const totalAmount = displayedOrders.reduce((s, o) => s + (o.total || 0), 0);
  const paidCount = displayedOrders.filter((o) => o.paymentStatus === 'Paid').length;
  const codPending = adminOrders.filter(
    (o) => o.paymentMethod === 'Cash on Delivery' && o.codStatus !== 'Collected'
  ).length;

  return (
    <AdminLayout
      breadcrumb={
        isCodMode ? 'COD Management' : isInvoicesMode ? 'Invoices' : 'Payments'
      }
    >
      <div className="space-y-6">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-[#1C1C1C]">
            {isCodMode
              ? 'Cash on Delivery (COD) Management'
              : isInvoicesMode
              ? 'Customer Invoices'
              : 'Payment Management'}
          </h1>
          <p className="text-xs sm:text-sm text-[#7A4A22]">
            {isCodMode
              ? 'Track COD collections independently of fulfilment status (simulated demo).'
              : 'Monitor simulated payment statuses, COD orders, and order invoices.'}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <DashboardStatCard
            title={isCodMode ? 'COD Revenue' : 'Total Payment Volume'}
            value={formatPrice(totalAmount)}
            change={`${displayedOrders.length} orders`}
            icon={isCodMode ? Banknote : CreditCard}
          />
          <DashboardStatCard
            title="Paid / Settled"
            value={paidCount}
            change="Verified demo"
            icon={CheckCircle2}
            accentClass="bg-[#2E9E5B]/10 text-[#2E9E5B]"
          />
          <DashboardStatCard
            title="COD Pending Collection"
            value={codPending}
            change="Awaiting collection"
            positive={false}
            icon={Banknote}
            accentClass="bg-[#E8A317]/15 text-[#9A6600]"
          />
        </div>

        <div className="bg-white rounded-2xl border border-[#EAEAEA] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-left text-xs sm:text-sm">
              <thead className="bg-[#F7F7F7] border-b border-[#EAEAEA] text-[11px] uppercase tracking-wider text-[#7A4A22]">
                <tr>
                  <th className="py-3 px-4">Ref / Order ID</th>
                  <th className="py-3 px-3">Customer</th>
                  <th className="py-3 px-3">Date</th>
                  <th className="py-3 px-3">Method</th>
                  <th className="py-3 px-3">Amount</th>
                  <th className="py-3 px-3">{isCodMode ? 'COD Status' : 'Payment Status'}</th>
                  <th className="py-3 px-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EAEAEA]">
                {displayedOrders.map((ord) => (
                  <tr key={ord.id} className="hover:bg-[#FDF3EA]/40">
                    <td className="py-3 px-4 font-semibold text-[#D2622A]">#{ord.id}</td>
                    <td className="py-3 px-3 font-medium">{ord.address?.fullName}</td>
                    <td className="py-3 px-3 text-xs text-[#7A4A22]">{ord.date}</td>
                    <td className="py-3 px-3 text-xs">{ord.paymentMethod}</td>
                    <td className="py-3 px-3 font-semibold">{formatPrice(ord.total)}</td>
                    <td className="py-3 px-3">
                      <StatusBadge
                        status={isCodMode ? ord.codStatus || 'Pending' : ord.paymentStatus || 'Pending'}
                      />
                    </td>
                    <td className="py-3 px-4 text-right">
                      {isInvoicesMode ? (
                        <Link
                          to={`/admin/orders/${ord.id}`}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#FDF3EA] text-[#D2622A] text-xs font-semibold"
                        >
                          <FileSpreadsheet className="w-3.5 h-3.5" /> View Invoice
                        </Link>
                      ) : isCodMode ? (
                        <button
                          type="button"
                          onClick={() => {
                            updateOrder(ord.id, {
                              codStatus: 'Collected',
                              paymentStatus: 'Paid',
                            });
                            showToast(`Marked COD collected for #${ord.id}`, 'success');
                          }}
                          className="px-3 py-1.5 rounded-lg bg-[#2E9E5B] text-white text-xs font-semibold"
                        >
                          Mark Collected
                        </button>
                      ) : (
                        <select
                          value={ord.paymentStatus || 'Pending'}
                          onChange={(e) => {
                            updateOrder(ord.id, { paymentStatus: e.target.value });
                            showToast(`Payment status updated for #${ord.id}`, 'info');
                          }}
                          className="h-8 px-2 rounded-lg bg-[#F7F7F7] border border-[#EAEAEA] text-xs"
                        >
                          <option>Pending</option>
                          <option>Paid</option>
                          <option>Failed</option>
                          <option>Refunded</option>
                        </select>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
