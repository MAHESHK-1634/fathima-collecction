import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Eye, History } from 'lucide-react';
import { useAdmin } from '../../../context/AdminContext';
import { formatPrice } from '../../../utils/formatPrice';
import { isCompletedOrder } from '../../../utils/orderStatus';
import AdminLayout from '../../../components/admin/AdminLayout';
import StatusBadge from '../../../components/admin/StatusBadge';
import AdminSelect from '../../../components/admin/AdminSelect';
import SortableTh from '../../../components/admin/SortableTh';
import TablePagination from '../../../components/admin/TablePagination';
import { useTableSort } from '../../../hooks/useTableSort';
import { useTablePagination } from '../../../hooks/useTablePagination';

const STATUS_TABS = [
  'All',
  'Processing',
  'Confirmed',
  'Packed',
  'Shipped',
  'Out for Delivery',
  'Cancelled',
  'Returned',
];

export default function AdminOrdersPage() {
  const { adminOrders } = useAdmin();
  const [query, setQuery] = useState('');
  const [statusTab, setStatusTab] = useState('All');
  const [payFilter, setPayFilter] = useState('all');

  const activeOrders = useMemo(
    () => adminOrders.filter((o) => !isCompletedOrder(o)),
    [adminOrders]
  );

  const completedCount = adminOrders.length - activeOrders.length;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return activeOrders.filter((o) => {
      if (
        q &&
        !o.id.toLowerCase().includes(q) &&
        !(o.address?.fullName || '').toLowerCase().includes(q)
      ) {
        return false;
      }
      if (statusTab !== 'All' && o.status !== statusTab) return false;
      if (payFilter === 'cod' && o.paymentMethod !== 'Cash on Delivery') return false;
      if (payFilter === 'online' && o.paymentMethod === 'Cash on Delivery') return false;
      return true;
    });
  }, [activeOrders, query, statusTab, payFilter]);

  const {
    sortedItems: sortedOrders,
    sortConfig,
    requestSort,
  } = useTableSort(filtered, {
    id: (o) => o.id,
    customer: (o) => o.address?.fullName || o.customerName || 'Customer',
    date: (o) => o.date || '',
    items: (o) => o.items?.length || 1,
    total: (o) => Number(o.total || 0),
    payment: (o) => o.paymentMethod || '',
    status: (o) => o.status || '',
  });

  const pagination = useTablePagination(sortedOrders, 10);

  return (
    <AdminLayout breadcrumb="Orders">
      <div className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-[#1C1C1C]">
              Active Orders ({filtered.length})
            </h1>
            <p className="text-xs sm:text-sm text-[#7A4A22]">
              Track active customer orders in progress. Completed orders appear in Order History.
            </p>
          </div>
          <Link
            to="/admin/order-history"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-[#EAEAEA] hover:border-[#D2622A] text-xs font-semibold text-[#1C1C1C] transition-colors self-start sm:self-auto"
          >
            <History className="w-4 h-4 text-[#D2622A]" /> Order History ({completedCount})
          </Link>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
          {STATUS_TABS.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setStatusTab(tab)}
              className={`shrink-0 px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                statusTab === tab
                  ? 'bg-[#D2622A] text-white border-[#D2622A]'
                  : 'bg-white text-[#7A4A22] border-[#EAEAEA] hover:border-[#D2622A]'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="bg-white rounded-2xl border border-[#EAEAEA] p-4 flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[#7A4A22]/70 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by Order ID or Customer Name..."
              className="w-full h-10 pl-9 pr-3 rounded-xl bg-[#F7F7F7] border border-[#EAEAEA] text-xs sm:text-sm"
            />
          </div>
          <AdminSelect
            align="right"
            value={payFilter}
            onChange={setPayFilter}
            options={[
              { value: 'all', label: 'All Payment Methods' },
              { value: 'cod', label: 'Cash on Delivery' },
              { value: 'online', label: 'Online Payment' },
            ]}
            className="sm:min-w-[190px]"
            ariaLabel="Filter by payment method"
          />
        </div>

        <div className="bg-white rounded-2xl border border-[#EAEAEA]">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[780px] text-left text-xs sm:text-sm">
              <thead className="bg-[#F7F7F7] border-b border-[#EAEAEA] text-[11px] uppercase tracking-wider text-[#7A4A22]">
                <tr>
                  <SortableTh label="Order ID" sortKey="id" sortConfig={sortConfig} onSort={requestSort} className="px-4" />
                  <SortableTh label="Customer" sortKey="customer" sortConfig={sortConfig} onSort={requestSort} />
                  <SortableTh label="Date" sortKey="date" sortConfig={sortConfig} onSort={requestSort} />
                  <SortableTh label="Items" sortKey="items" sortConfig={sortConfig} onSort={requestSort} />
                  <SortableTh label="Amount" sortKey="total" sortConfig={sortConfig} onSort={requestSort} />
                  <SortableTh label="Payment" sortKey="payment" sortConfig={sortConfig} onSort={requestSort} />
                  <SortableTh label="Order Status" sortKey="status" sortConfig={sortConfig} onSort={requestSort} />
                  <th className="py-3 px-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EAEAEA]">
                {pagination.paginatedItems.map((ord) => (
                  <tr key={ord.id} className="hover:bg-[#FDF3EA]/40">
                    <td className="py-3 px-4 font-semibold text-[#D2622A]">#{ord.id}</td>
                    <td className="py-3 px-3 font-medium text-[#1C1C1C]">
                      {ord.address?.fullName || 'Customer'}
                    </td>
                    <td className="py-3 px-3 text-xs text-[#7A4A22]">{ord.date}</td>
                    <td className="py-3 px-3">{ord.items?.length || 1}</td>
                    <td className="py-3 px-3">
                      <span className="font-semibold text-[#1C1C1C]">{formatPrice(ord.total)}</span>
                      {Number(ord.discount) > 0 && (
                        <p className="text-[11px] text-[#2E9E5B]">
                          Saved {formatPrice(ord.discount)}
                          {ord.couponCode ? ` (${ord.couponCode})` : ''}
                        </p>
                      )}
                    </td>
                    <td className="py-3 px-3">
                      <span className="text-xs block text-[#1C1C1C]">{ord.paymentMethod}</span>
                      <StatusBadge status={ord.paymentStatus || 'Pending'} />
                    </td>
                    <td className="py-3 px-3">
                      <StatusBadge status={ord.status} />
                    </td>
                    <td className="py-3 px-4 text-right">
                      <Link
                        to={`/admin/orders/${ord.id}`}
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#FDF3EA] text-[#D2622A] text-xs font-semibold hover:bg-[#D2622A] hover:text-white transition-colors"
                      >
                        <Eye className="w-3.5 h-3.5" /> Manage
                      </Link>
                    </td>
                  </tr>
                ))}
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
