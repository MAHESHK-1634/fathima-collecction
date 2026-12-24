import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  History,
  IndianRupee,
  CheckCircle2,
  Tag,
  TrendingUp,
  Search,
  Eye,
  ClipboardList,
} from 'lucide-react';
import { useAdmin } from '../../../context/AdminContext';
import { formatPrice } from '../../../utils/formatPrice';
import { isCompletedOrder } from '../../../utils/orderStatus';
import AdminLayout from '../../../components/admin/AdminLayout';
import DashboardStatCard from '../../../components/admin/DashboardStatCard';
import StatusBadge from '../../../components/admin/StatusBadge';
import AdminSelect from '../../../components/admin/AdminSelect';
import SortableTh from '../../../components/admin/SortableTh';
import TablePagination from '../../../components/admin/TablePagination';
import { useTableSort } from '../../../hooks/useTableSort';
import { useTablePagination } from '../../../hooks/useTablePagination';

export default function AdminOrderHistoryPage() {
  const { adminOrders } = useAdmin();

  const [query, setQuery] = useState('');
  const [payFilter, setPayFilter] = useState('all');

  const completedOrders = useMemo(
    () => adminOrders.filter(isCompletedOrder),
    [adminOrders]
  );

  const stats = useMemo(() => {
    const count = completedOrders.length;
    const revenue = completedOrders.reduce((s, o) => s + Number(o.total || 0), 0);
    const discounts = completedOrders.reduce((s, o) => s + Number(o.discount || 0), 0);
    const avg = count > 0 ? Math.round(revenue / count) : 0;
    return { count, revenue, discounts, avg };
  }, [completedOrders]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return completedOrders.filter((o) => {
      const customerName = (o.address?.fullName || o.customerName || '').toLowerCase();
      const customerMobile = o.address?.mobile || o.customerPhone || '';
      const productText = (o.items || []).map((i) => i.name).join(' ').toLowerCase();
      const matchQuery =
        !q ||
        o.id.toLowerCase().includes(q) ||
        customerName.includes(q) ||
        customerMobile.includes(q) ||
        productText.includes(q);
      const isCod = o.paymentMethod === 'Cash on Delivery';
      const matchPay =
        payFilter === 'all' ? true : payFilter === 'cod' ? isCod : !isCod;
      return matchQuery && matchPay;
    });
  }, [completedOrders, query, payFilter]);

  const {
    sortedItems: sortedOrders,
    sortConfig,
    requestSort,
  } = useTableSort(filtered, {
    date: (o) => o.date || '',
    customer: (o) => o.address?.fullName || o.customerName || 'Customer',
    items: (o) => o.items?.length || 1,
    total: (o) => Number(o.total || 0),
    payment: (o) => o.paymentMethod || '',
    status: (o) => o.status || '',
  });

  const pagination = useTablePagination(sortedOrders, 10);

  return (
    <AdminLayout breadcrumb="Order History">
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-[#1C1C1C]">
              Order History ({filtered.length})
            </h1>
            <p className="text-xs sm:text-sm text-[#7A4A22]">
              Completed and delivered orders archive with full payment &amp; PDF invoice records.
            </p>
          </div>
          <Link
            to="/admin/orders"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-[#EAEAEA] hover:border-[#D2622A] text-xs font-semibold text-[#1C1C1C] transition-colors self-start sm:self-auto"
          >
            <ClipboardList className="w-4 h-4 text-[#D2622A]" /> View Active Orders
          </Link>
        </div>

        {/* Completed Order KPIs */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <DashboardStatCard
            title="Completed Orders"
            value={stats.count}
            subtitle="Delivered & closed"
            icon={CheckCircle2}
            accentClass="bg-emerald-50 text-[#2E9E5B]"
          />
          <DashboardStatCard
            title="Completed Revenue"
            value={formatPrice(stats.revenue)}
            subtitle="Settled order volume"
            icon={IndianRupee}
            accentClass="bg-[#FDF3EA] text-[#D2622A]"
          />
          <DashboardStatCard
            title="Discounts Applied"
            value={formatPrice(stats.discounts)}
            subtitle="Coupon & offer savings"
            icon={Tag}
            accentClass="bg-indigo-50 text-indigo-700"
          />
          <DashboardStatCard
            title="Avg Order Value"
            value={formatPrice(stats.avg)}
            subtitle="Per completed order"
            icon={TrendingUp}
            accentClass="bg-amber-50 text-amber-700"
          />
        </div>

        {/* Search & Payment Filter */}
        <div className="bg-white rounded-2xl border border-[#EAEAEA] p-4 flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[#7A4A22]/70 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search completed Order ID, customer, mobile, or product..."
              className="w-full h-10 pl-9 pr-3 rounded-xl bg-[#F7F7F7] border border-[#EAEAEA] text-xs sm:text-sm focus:outline-none focus:bg-white focus:border-[#D2622A]"
            />
          </div>
          <AdminSelect
            align="right"
            value={payFilter}
            onChange={setPayFilter}
            options={[
              { value: 'all', label: 'All Payment Methods' },
              { value: 'online', label: 'Online Payment' },
              { value: 'cod', label: 'Cash on Delivery' },
            ]}
            className="sm:min-w-[190px]"
            ariaLabel="Filter completed orders by payment method"
          />
        </div>

        {/* Completed Orders Table */}
        <div className="bg-white rounded-2xl border border-[#EAEAEA]">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[920px] text-left text-xs sm:text-sm">
              <thead className="bg-[#F7F7F7] border-b border-[#EAEAEA] text-[11px] uppercase tracking-wider text-[#7A4A22]">
                <tr>
                  <SortableTh label="Order ID & Date" sortKey="date" sortConfig={sortConfig} onSort={requestSort} className="px-4" />
                  <SortableTh label="Customer" sortKey="customer" sortConfig={sortConfig} onSort={requestSort} />
                  <SortableTh label="Items Summary" sortKey="items" sortConfig={sortConfig} onSort={requestSort} />
                  <SortableTh label="Amount & Discount" sortKey="total" sortConfig={sortConfig} onSort={requestSort} />
                  <SortableTh label="Payment" sortKey="payment" sortConfig={sortConfig} onSort={requestSort} />
                  <SortableTh label="Status" sortKey="status" sortConfig={sortConfig} onSort={requestSort} />
                  <th className="py-3 px-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EAEAEA]">
                {pagination.paginatedItems.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="py-12 px-4 text-center">
                      <History className="w-7 h-7 text-[#D2622A]/50 mx-auto mb-2" />
                      <p className="text-sm font-medium text-[#1C1C1C]">
                        No completed orders match this filter
                      </p>
                      <p className="text-xs text-[#7A4A22] mt-1">
                        Orders marked as Delivered automatically move here from active Orders.
                      </p>
                    </td>
                  </tr>
                ) : (
                  pagination.paginatedItems.map((ord) => {
                    const firstItem = ord.items?.[0];
                    const extraItems = Math.max(0, (ord.items?.length || 1) - 1);
                    const {
    sortedItems: sortedOrders,
    sortConfig,
    requestSort,
  } = useTableSort(filtered, {
    date: (o) => o.date || '',
    customer: (o) => o.address?.fullName || o.customerName || 'Customer',
    items: (o) => o.items?.length || 1,
    total: (o) => Number(o.total || 0),
    payment: (o) => o.paymentMethod || '',
    status: (o) => o.status || '',
  });

  const pagination = useTablePagination(sortedOrders, 10);

  return (
                      <tr key={ord.id} className="hover:bg-[#FDF3EA]/40 transition-colors">
                        <td className="py-3.5 px-4">
                          <Link
                            to={`/admin/orders/${ord.id}`}
                            className="font-mono font-semibold text-[#D2622A] hover:underline"
                          >
                            #{ord.id}
                          </Link>
                          <p className="text-[11px] text-[#7A4A22] mt-0.5">{ord.date}</p>
                        </td>

                        <td className="py-3.5 px-3">
                          <p className="font-medium text-[#1C1C1C]">
                            {ord.address?.fullName || ord.customerName || 'Customer'}
                          </p>
                          <p className="text-[11px] text-[#7A4A22]">
                            +91 {ord.address?.mobile || ord.customerPhone || '—'}
                            {ord.address?.city ? ` • ${ord.address.city}` : ''}
                          </p>
                        </td>

                        <td className="py-3.5 px-3">
                          <div className="flex items-center gap-2.5">
                            {firstItem?.image && (
                              <img
                                src={firstItem.image}
                                alt={firstItem.name}
                                className="w-9 h-11 rounded-lg object-cover object-top bg-[#FDF3EA] shrink-0"
                              />
                            )}
                            <div className="min-w-0 max-w-[200px]">
                              <p className="text-xs font-medium text-[#1C1C1C] truncate">
                                {firstItem?.name || 'Order Item'}
                              </p>
                              <p className="text-[11px] text-[#7A4A22]">
                                {ord.items?.length || 1} item{(ord.items?.length || 1) > 1 ? 's' : ''}
                                {extraItems > 0 ? ` (+${extraItems} more)` : ''}
                              </p>
                            </div>
                          </div>
                        </td>

                        <td className="py-3.5 px-3">
                          <span className="font-semibold text-[#1C1C1C]">
                            {formatPrice(ord.total)}
                          </span>
                          {Number(ord.discount) > 0 && (
                            <p className="text-[11px] text-[#2E9E5B]">
                              Saved {formatPrice(ord.discount)}
                              {ord.couponCode ? ` (${ord.couponCode})` : ''}
                            </p>
                          )}
                        </td>

                        <td className="py-3.5 px-3">
                          <span className="text-xs block text-[#1C1C1C]">
                            {ord.paymentMethod}
                          </span>
                          <StatusBadge status={ord.paymentStatus || 'Paid'} />
                        </td>

                        <td className="py-3.5 px-3">
                          <StatusBadge status={ord.status} />
                        </td>

                        <td className="py-3.5 px-4 text-right">
                          <Link
                            to={`/admin/orders/${ord.id}`}
                            title="View Order Details"
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#FDF3EA] hover:bg-[#D2622A] text-[#D2622A] hover:text-white text-xs font-semibold transition-colors"
                          >
                            <Eye className="w-3.5 h-3.5" /> View
                          </Link>
                        </td>
                      </tr>
                    );
                  })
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
    </AdminLayout>
  );
}
