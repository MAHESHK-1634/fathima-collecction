import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Eye } from 'lucide-react';
import { useAdmin } from '../../../context/AdminContext';
import { formatPrice } from '../../../utils/formatPrice';
import AdminLayout from '../../../components/admin/AdminLayout';
import StatusBadge from '../../../components/admin/StatusBadge';
import SortableTh from '../../../components/admin/SortableTh';
import TablePagination from '../../../components/admin/TablePagination';
import { useTableSort } from '../../../hooks/useTableSort';
import { useTablePagination } from '../../../hooks/useTablePagination';

export default function AdminCustomersPage() {
  const { adminCustomers } = useAdmin();
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return adminCustomers.filter(
      (c) =>
        !q ||
        c.name.toLowerCase().includes(q) ||
        c.email.toLowerCase().includes(q) ||
        c.mobile.includes(q)
    );
  }, [adminCustomers, query]);

  const {
    sortedItems: sortedCustomers,
    sortConfig,
    requestSort,
  } = useTableSort(filtered, {
    name: (c) => c.name,
    email: (c) => c.email,
    city: (c) => c.city || '',
    orders: (c) => Number(c.ordersCount || 0),
    spent: (c) => Number(c.totalSpent || 0),
    status: (c) => c.status || 'Active',
  });

  const pagination = useTablePagination(sortedCustomers, 10);

  return (
    <AdminLayout breadcrumb="Customers">
      <div className="space-y-5">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-[#1C1C1C]">
            Customer Directory ({filtered.length})
          </h1>
          <p className="text-xs sm:text-sm text-[#7A4A22]">
            View shopper profiles, order counts, and lifetime spending.
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-[#EAEAEA] p-4">
          <div className="relative max-w-md">
            <Search className="w-4 h-4 text-[#7A4A22]/70 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search name, email, or mobile..."
              className="w-full h-10 pl-9 pr-3 rounded-xl bg-[#F7F7F7] border border-[#EAEAEA] text-xs sm:text-sm"
            />
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-[#EAEAEA]">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[740px] text-left text-xs sm:text-sm">
              <thead className="bg-[#F7F7F7] border-b border-[#EAEAEA] text-[11px] uppercase tracking-wider text-[#7A4A22]">
                <tr>
                  <SortableTh label="Customer" sortKey="name" sortConfig={sortConfig} onSort={requestSort} className="px-4" />
                  <SortableTh label="Contact" sortKey="email" sortConfig={sortConfig} onSort={requestSort} />
                  <SortableTh label="City" sortKey="city" sortConfig={sortConfig} onSort={requestSort} />
                  <SortableTh label="Orders" sortKey="orders" sortConfig={sortConfig} onSort={requestSort} />
                  <SortableTh label="Total Spent" sortKey="spent" sortConfig={sortConfig} onSort={requestSort} />
                  <SortableTh label="Status" sortKey="status" sortConfig={sortConfig} onSort={requestSort} />
                  <th className="py-3 px-4 text-right">Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EAEAEA]">
                {pagination.paginatedItems.map((cust) => (
                  <tr key={cust.id} className="hover:bg-[#FDF3EA]/40">
                    <td className="py-3 px-4">
                      <p className="font-semibold text-[#1C1C1C]">{cust.name}</p>
                      <p className="text-[11px] text-[#7A4A22]">{cust.id}</p>
                    </td>
                    <td className="py-3 px-3 text-xs">
                      <p>{cust.email}</p>
                      <p className="text-[#7A4A22]">+91 {cust.mobile}</p>
                    </td>
                    <td className="py-3 px-3 text-xs">{cust.city}</td>
                    <td className="py-3 px-3 font-semibold">{cust.ordersCount}</td>
                    <td className="py-3 px-3 font-semibold">{formatPrice(cust.totalSpent)}</td>
                    <td className="py-3 px-3">
                      <StatusBadge status={cust.status} />
                    </td>
                    <td className="py-3 px-4 text-right">
                      <Link
                        to={`/admin/customers/${cust.id}`}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#FDF3EA] text-[#D2622A] text-xs font-semibold"
                      >
                        <Eye className="w-3.5 h-3.5" /> View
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
