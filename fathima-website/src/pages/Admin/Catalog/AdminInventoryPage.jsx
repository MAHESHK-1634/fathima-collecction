import { useMemo, useState } from 'react';
import { Search, Download, Plus, Minus, Boxes, AlertTriangle } from 'lucide-react';
import { useAdmin } from '../../../context/AdminContext';
import { useToast } from '../../../context/ToastContext';
import { formatPrice } from '../../../utils/formatPrice';
import AdminLayout from '../../../components/admin/AdminLayout';
import DashboardStatCard from '../../../components/admin/DashboardStatCard';
import StatusBadge from '../../../components/admin/StatusBadge';
import AdminSelect from '../../../components/admin/AdminSelect';
import SortableTh from '../../../components/admin/SortableTh';
import TablePagination from '../../../components/admin/TablePagination';
import { useTableSort } from '../../../hooks/useTableSort';
import { useTablePagination } from '../../../hooks/useTablePagination';

export default function AdminInventoryPage() {
  const { adminProducts, adjustVariantStock, stockMovements } = useAdmin();
  const { showToast } = useToast();

  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const variants = useMemo(() => {
    const rows = [];
    adminProducts.forEach((p) => {
      p.sizes.forEach((size) => {
        p.colors.forEach((color) => {
          const key = `${size}-${color.name}`;
          const qty = p.variantStock?.[key] ?? 0;
          const status = qty === 0 ? 'Out of Stock' : qty <= 3 ? 'Low Stock' : 'In Stock';
          rows.push({
            id: `${p.id}-${key}`,
            productId: p.id,
            variantKey: key,
            sku: `${p.sku}-${size.replace(/\s+/g, '')}-${color.name.slice(0, 3).toUpperCase()}`,
            productName: p.name,
            image: p.images?.[0],
            category: p.category,
            size,
            color: color.name,
            qty,
            reserved: qty > 2 ? 1 : 0,
            price: p.price,
            status,
          });
        });
      });
    });
    return rows;
  }, [adminProducts]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return variants.filter((v) => {
      if (
        q &&
        !v.productName.toLowerCase().includes(q) &&
        !v.sku.toLowerCase().includes(q)
      ) {
        return false;
      }
      if (statusFilter !== 'all' && v.status !== statusFilter) return false;
      return true;
    });
  }, [variants, query, statusFilter]);

  const totalUnits = variants.reduce((s, v) => s + v.qty, 0);
  const lowCount = variants.filter((v) => v.status === 'Low Stock').length;
  const outCount = variants.filter((v) => v.status === 'Out of Stock').length;
  const totalValue = variants.reduce((s, v) => s + v.qty * v.price, 0);

  const exportCsv = () => {
    const header = 'SKU,Product,Size,Colour,Available,Status\n';
    const body = filtered
      .map((r) => `"${r.sku}","${r.productName}","${r.size}","${r.color}",${r.qty},"${r.status}"`)
      .join('\n');
    const blob = new Blob([header + body], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'fathima-inventory.csv';
    a.click();
    URL.revokeObjectURL(url);
    showToast('Inventory CSV exported', 'success');
  };

  const {
    sortedItems: sortedRows,
    sortConfig,
    requestSort,
  } = useTableSort(filtered, {
    product: (r) => r.productName,
    sku: (r) => r.sku,
    variant: (r) => `${r.size} ${r.color}`,
    qty: (r) => Number(r.qty || 0),
    status: (r) => r.status,
  });

  const pagination = useTablePagination(sortedRows, 10);

  return (
    <AdminLayout breadcrumb="Inventory">
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-[#1C1C1C]">
              Variant Inventory Control
            </h1>
            <p className="text-xs sm:text-sm text-[#7A4A22]">
              Adjust stock per size & colour combination and track recent stock movements.
            </p>
          </div>
          <button
            type="button"
            onClick={exportCsv}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-[#EAEAEA] hover:border-[#D2622A] text-xs font-semibold text-[#1C1C1C]"
          >
            <Download className="w-4 h-4 text-[#D2622A]" /> Export CSV
          </button>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <DashboardStatCard
            title="Total Stock Units"
            value={totalUnits}
            change={`${variants.length} variants`}
            icon={Boxes}
          />
          <DashboardStatCard
            title="Inventory Value"
            value={formatPrice(totalValue)}
            change="Retail valuation"
            icon={Boxes}
            accentClass="bg-[#2E9E5B]/10 text-[#2E9E5B]"
          />
          <DashboardStatCard
            title="Low Stock Variants"
            value={lowCount}
            change="≤ 3 units"
            positive={false}
            icon={AlertTriangle}
            accentClass="bg-[#E8A317]/15 text-[#9A6600]"
          />
          <DashboardStatCard
            title="Out of Stock"
            value={outCount}
            change="Restock needed"
            positive={false}
            icon={AlertTriangle}
            accentClass="bg-[#D64545]/10 text-[#D64545]"
          />
        </div>

        <div className="bg-white rounded-2xl border border-[#EAEAEA] p-4 flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[#7A4A22]/70 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search variant SKU or product..."
              className="w-full h-10 pl-9 pr-3 rounded-xl bg-[#F7F7F7] border border-[#EAEAEA] text-xs sm:text-sm focus:outline-none focus:bg-white focus:border-[#D2622A]"
            />
          </div>
          <AdminSelect
            value={statusFilter}
            onChange={setStatusFilter}
            options={[
              { value: 'all', label: 'All Stock Status' },
              { value: 'In Stock', label: 'In Stock' },
              { value: 'Low Stock', label: 'Low Stock' },
              { value: 'Out of Stock', label: 'Out of Stock' },
            ]}
            className="sm:min-w-[175px]"
            ariaLabel="Filter by stock status"
          />
        </div>

        <div className="bg-white rounded-2xl border border-[#EAEAEA]">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[780px] text-left text-xs sm:text-sm">
              <thead className="bg-[#F7F7F7] border-b border-[#EAEAEA] text-[11px] uppercase tracking-wider text-[#7A4A22]">
                <tr>
                  <SortableTh label="Product" sortKey="product" sortConfig={sortConfig} onSort={requestSort} className="px-4" />
                  <SortableTh label="Variant SKU" sortKey="sku" sortConfig={sortConfig} onSort={requestSort} />
                  <SortableTh label="Size / Colour" sortKey="variant" sortConfig={sortConfig} onSort={requestSort} />
                  <SortableTh label="Available" sortKey="qty" sortConfig={sortConfig} onSort={requestSort} />
                  <SortableTh label="Status" sortKey="status" sortConfig={sortConfig} onSort={requestSort} />
                  <th className="py-3 px-4 text-right">Adjust Stock</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EAEAEA]">
                {pagination.paginatedItems.map((row) => (
                  <tr key={row.id} className="hover:bg-[#FDF3EA]/40">
                    <td className="py-2.5 px-4">
                      <div className="flex items-center gap-2.5">
                        <img
                          src={row.image}
                          alt={row.productName}
                          className="w-9 h-11 rounded-lg object-cover object-top shrink-0"
                        />
                        <span className="font-medium text-[#1C1C1C] truncate max-w-[180px]">
                          {row.productName}
                        </span>
                      </div>
                    </td>
                    <td className="py-2.5 px-3 font-mono text-xs text-[#7A4A22]">{row.sku}</td>
                    <td className="py-2.5 px-3 text-xs">
                      <strong>{row.size}</strong> • {row.color}
                    </td>
                    <td className="py-2.5 px-3 font-semibold">{row.qty}</td>
                    <td className="py-2.5 px-3">
                      <StatusBadge status={row.status} />
                    </td>
                    <td className="py-2.5 px-4">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          type="button"
                          onClick={() =>
                            adjustVariantStock(row.productId, row.variantKey, -1, 'Admin reduction')
                          }
                          disabled={row.qty <= 0}
                          className="w-8 h-8 rounded-lg border border-[#EAEAEA] hover:bg-[#F7F7F7] disabled:opacity-40 flex items-center justify-center"
                          aria-label="Decrease stock"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            adjustVariantStock(row.productId, row.variantKey, 5, 'Restock +5')
                          }
                          className="px-2.5 h-8 rounded-lg bg-[#FDF3EA] border border-[#F6DCC6] text-[#D2622A] text-xs font-semibold hover:bg-[#D2622A] hover:text-white transition-colors inline-flex items-center gap-1"
                        >
                          <Plus className="w-3 h-3" /> 5
                        </button>
                      </div>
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

        {/* Stock Movement History */}
        <div className="bg-white rounded-2xl border border-[#EAEAEA] p-5 space-y-3">
          <h2 className="text-base font-semibold text-[#1C1C1C]">Recent Stock Movements</h2>
          <div className="space-y-2">
            {stockMovements.slice(0, 6).map((mov) => (
              <div
                key={mov.id}
                className="p-3 rounded-xl bg-[#F7F7F7] flex flex-wrap items-center justify-between gap-2 text-xs"
              >
                <div>
                  <span className="font-semibold text-[#1C1C1C]">{mov.productName}</span>
                  <span className="text-[#7A4A22] ml-2">({mov.variant})</span>
                  <p className="text-[11px] text-[#7A4A22]/80">{mov.reason}</p>
                </div>
                <div className="text-right">
                  <span
                    className={`font-bold ${
                      String(mov.delta).startsWith('+') ? 'text-[#2E9E5B]' : 'text-[#D64545]'
                    }`}
                  >
                    {mov.delta} units
                  </span>
                  <p className="text-[10px] text-[#7A4A22]/75">{mov.date}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
