import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Eye } from 'lucide-react';
import { useAdmin } from '../../../context/AdminContext';
import { formatPrice } from '../../../utils/formatPrice';
import AdminLayout from '../../../components/admin/AdminLayout';
import StatusBadge from '../../../components/admin/StatusBadge';

const STATUS_TABS = [
  'All',
  'Processing',
  'Confirmed',
  'Packed',
  'Shipped',
  'Out for Delivery',
  'Delivered',
  'Cancelled',
  'Returned',
];

export default function AdminOrdersPage() {
  const { adminOrders } = useAdmin();
  const [query, setQuery] = useState('');
  const [statusTab, setStatusTab] = useState('All');
  const [payFilter, setPayFilter] = useState('all');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return adminOrders.filter((o) => {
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
  }, [adminOrders, query, statusTab, payFilter]);

  return (
    <AdminLayout breadcrumb="Orders">
      <div className="space-y-5">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-[#1C1C1C]">
            Order Management ({filtered.length})
          </h1>
          <p className="text-xs sm:text-sm text-[#7A4A22]">
            Track customer orders, update fulfilment stages, and print invoices.
          </p>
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
          <select
            value={payFilter}
            onChange={(e) => setPayFilter(e.target.value)}
            className="h-10 px-3 rounded-xl bg-[#F7F7F7] border border-[#EAEAEA] text-xs sm:text-sm"
          >
            <option value="all">All Payment Methods</option>
            <option value="cod">Cash on Delivery</option>
            <option value="online">Online Payment</option>
          </select>
        </div>

        <div className="bg-white rounded-2xl border border-[#EAEAEA] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[780px] text-left text-xs sm:text-sm">
              <thead className="bg-[#F7F7F7] border-b border-[#EAEAEA] text-[11px] uppercase tracking-wider text-[#7A4A22]">
                <tr>
                  <th className="py-3 px-4">Order ID</th>
                  <th className="py-3 px-3">Customer</th>
                  <th className="py-3 px-3">Date</th>
                  <th className="py-3 px-3">Items</th>
                  <th className="py-3 px-3">Amount</th>
                  <th className="py-3 px-3">Payment</th>
                  <th className="py-3 px-3">Order Status</th>
                  <th className="py-3 px-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EAEAEA]">
                {filtered.map((ord) => (
                  <tr key={ord.id} className="hover:bg-[#FDF3EA]/40">
                    <td className="py-3 px-4 font-semibold text-[#D2622A]">#{ord.id}</td>
                    <td className="py-3 px-3 font-medium text-[#1C1C1C]">
                      {ord.address?.fullName || 'Customer'}
                    </td>
                    <td className="py-3 px-3 text-xs text-[#7A4A22]">{ord.date}</td>
                    <td className="py-3 px-3">{ord.items?.length || 1}</td>
                    <td className="py-3 px-3 font-semibold">{formatPrice(ord.total)}</td>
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
        </div>
      </div>
    </AdminLayout>
  );
}
