import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Plus, Search, Eye, Pencil, Copy, Trash2, CheckSquare, IndianRupee } from 'lucide-react';
import { useAdmin } from '../../../context/AdminContext';
import { useToast } from '../../../context/ToastContext';
import { formatPrice } from '../../../utils/formatPrice';
import AdminLayout from '../../../components/admin/AdminLayout';
import StatusBadge from '../../../components/admin/StatusBadge';
import ConfirmModal from '../../../components/common/ConfirmModal';

export default function AdminProductsPage() {
  const navigate = useNavigate();
  const { adminProducts, setAdminProducts, adminCategories, deleteProduct, duplicateProduct } =
    useAdmin();
  const { showToast } = useToast();

  const [query, setQuery] = useState('');
  const [catFilter, setCatFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [stockFilter, setStockFilter] = useState('all');
  const [selectedIds, setSelectedIds] = useState([]);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return adminProducts.filter((p) => {
      if (
        q &&
        !p.name.toLowerCase().includes(q) &&
        !p.sku?.toLowerCase().includes(q) &&
        !p.id.toLowerCase().includes(q)
      ) {
        return false;
      }
      if (catFilter !== 'all' && p.categorySlug !== catFilter) return false;
      if (statusFilter !== 'all' && p.status !== statusFilter) return false;
      if (stockFilter === 'in' && p.stockCount <= 8) return false;
      if (stockFilter === 'low' && (p.stockCount === 0 || p.stockCount > 8)) return false;
      if (stockFilter === 'out' && p.stockCount > 0) return false;
      return true;
    });
  }, [adminProducts, query, catFilter, statusFilter, stockFilter]);

  const toggleSelect = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const toggleAll = () => {
    if (selectedIds.length === filtered.length) setSelectedIds([]);
    else setSelectedIds(filtered.map((p) => p.id));
  };

  const bulkUpdateStatus = (nextStatus) => {
    setAdminProducts((prev) =>
      prev.map((p) => (selectedIds.includes(p.id) ? { ...p, status: nextStatus } : p))
    );
    showToast(`Updated ${selectedIds.length} product(s) to ${nextStatus}`, 'success');
    setSelectedIds([]);
  };

  const bulkPriceDiscount = () => {
    setAdminProducts((prev) =>
      prev.map((p) =>
        selectedIds.includes(p.id)
          ? { ...p, price: Math.max(499, Math.round(p.price * 0.9)) }
          : p
      )
    );
    showToast(`Applied 10% bulk price reduction to ${selectedIds.length} product(s)`, 'info');
    setSelectedIds([]);
  };

  const bulkDelete = () => {
    setAdminProducts((prev) => prev.filter((p) => !selectedIds.includes(p.id)));
    showToast(`Deleted ${selectedIds.length} product(s)`, 'info');
    setSelectedIds([]);
  };

  return (
    <AdminLayout breadcrumb="Products">
      <div className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-[#1C1C1C]">
              Product Management ({filtered.length})
            </h1>
            <p className="text-xs sm:text-sm text-[#7A4A22]">
              Create, edit, duplicate, and manage pricing & visibility across your catalog.
            </p>
          </div>
          <Link
            to="/admin/products/add"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#D2622A] hover:bg-[#B64F1D] text-white text-xs sm:text-sm font-semibold min-h-[42px]"
          >
            <Plus className="w-4 h-4" /> Add Product
          </Link>
        </div>

        {/* Search & Filters */}
        <div className="bg-white rounded-2xl border border-[#EAEAEA] p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <div className="relative">
            <Search className="w-4 h-4 text-[#7A4A22]/70 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search name, SKU, or ID..."
              className="w-full h-10 pl-9 pr-3 rounded-xl bg-[#F7F7F7] border border-[#EAEAEA] text-xs sm:text-sm focus:outline-none focus:bg-white focus:border-[#D2622A]"
            />
          </div>

          <select
            value={catFilter}
            onChange={(e) => setCatFilter(e.target.value)}
            className="h-10 px-3 rounded-xl bg-[#F7F7F7] border border-[#EAEAEA] text-xs sm:text-sm"
          >
            <option value="all">All Categories</option>
            {adminCategories.map((c) => (
              <option key={c.slug} value={c.slug}>
                {c.name}
              </option>
            ))}
          </select>

          <select
            value={stockFilter}
            onChange={(e) => setStockFilter(e.target.value)}
            className="h-10 px-3 rounded-xl bg-[#F7F7F7] border border-[#EAEAEA] text-xs sm:text-sm"
          >
            <option value="all">All Stock Levels</option>
            <option value="in">In Stock (&gt;8)</option>
            <option value="low">Low Stock (1–8)</option>
            <option value="out">Out of Stock (0)</option>
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="h-10 px-3 rounded-xl bg-[#F7F7F7] border border-[#EAEAEA] text-xs sm:text-sm"
          >
            <option value="all">All Statuses</option>
            <option value="Published">Published</option>
            <option value="Draft">Draft</option>
          </select>
        </div>

        {/* Bulk Actions */}
        {selectedIds.length > 0 && (
          <div className="bg-[#FDF3EA] border border-[#F6DCC6] rounded-2xl px-4 py-3 flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs font-semibold text-[#1C1C1C] flex items-center gap-1.5">
              <CheckSquare className="w-4 h-4 text-[#D2622A]" />
              {selectedIds.length} selected
            </span>
            <div className="flex flex-wrap gap-2 text-xs">
              <button
                type="button"
                onClick={() => bulkUpdateStatus('Published')}
                className="px-3 py-1.5 rounded-lg bg-[#2E9E5B] text-white font-semibold"
              >
                Activate
              </button>
              <button
                type="button"
                onClick={() => bulkUpdateStatus('Draft')}
                className="px-3 py-1.5 rounded-lg bg-white border border-[#EAEAEA] text-[#7A4A22] font-semibold"
              >
                Move to Draft
              </button>
              <button
                type="button"
                onClick={bulkPriceDiscount}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white border border-[#EAEAEA] text-[#1C1C1C] font-semibold"
              >
                <IndianRupee className="w-3 h-3" /> -10% Price
              </button>
              <button
                type="button"
                onClick={bulkDelete}
                className="px-3 py-1.5 rounded-lg bg-[#D64545] text-white font-semibold"
              >
                Delete Selected
              </button>
            </div>
          </div>
        )}

        {/* Product Table */}
        <div className="bg-white rounded-2xl border border-[#EAEAEA] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[820px] text-left text-xs sm:text-sm">
              <thead className="bg-[#F7F7F7] border-b border-[#EAEAEA] text-[11px] uppercase tracking-wider text-[#7A4A22]">
                <tr>
                  <th className="py-3 px-4 w-10">
                    <input
                      type="checkbox"
                      checked={filtered.length > 0 && selectedIds.length === filtered.length}
                      onChange={toggleAll}
                      aria-label="Select all products"
                      className="w-4 h-4 rounded text-[#D2622A]"
                    />
                  </th>
                  <th className="py-3 px-3">Product</th>
                  <th className="py-3 px-3">SKU</th>
                  <th className="py-3 px-3">Category</th>
                  <th className="py-3 px-3">Price / MRP</th>
                  <th className="py-3 px-3">Stock</th>
                  <th className="py-3 px-3">Status</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EAEAEA]">
                {filtered.map((p) => (
                  <tr key={p.id} className="hover:bg-[#FDF3EA]/40 transition-colors">
                    <td className="py-3 px-4">
                      <input
                        type="checkbox"
                        checked={selectedIds.includes(p.id)}
                        onChange={() => toggleSelect(p.id)}
                        aria-label={`Select ${p.name}`}
                        className="w-4 h-4 rounded text-[#D2622A]"
                      />
                    </td>
                    <td className="py-3 px-3">
                      <div className="flex items-center gap-3">
                        <img
                          src={p.images?.[0]}
                          alt={p.name}
                          className="w-10 h-12 rounded-lg object-cover object-top bg-[#FDF3EA] shrink-0"
                        />
                        <div className="min-w-0">
                          <p className="font-medium text-[#1C1C1C] truncate max-w-[210px]">
                            {p.name}
                          </p>
                          <p className="text-[11px] text-[#7A4A22]">
                            {p.createdAt || '2026-11-12'}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-3 font-mono text-xs text-[#7A4A22]">{p.sku}</td>
                    <td className="py-3 px-3 text-xs">{p.category}</td>
                    <td className="py-3 px-3">
                      <span className="font-semibold text-[#1C1C1C]">{formatPrice(p.price)}</span>
                      <span className="text-[11px] text-[#7A4A22]/60 line-through ml-1.5">
                        {formatPrice(p.mrp)}
                      </span>
                    </td>
                    <td className="py-3 px-3">
                      <StatusBadge
                        status={
                          p.stockCount === 0
                            ? 'Out of Stock'
                            : p.stockCount <= 8
                            ? `Low (${p.stockCount})`
                            : `${p.stockCount} units`
                        }
                      />
                    </td>
                    <td className="py-3 px-3">
                      <button
                        type="button"
                        onClick={() =>
                          setAdminProducts((prev) =>
                            prev.map((item) =>
                              item.id === p.id
                                ? {
                                    ...item,
                                    status: item.status === 'Published' ? 'Draft' : 'Published',
                                  }
                                : item
                            )
                          )
                        }
                        title="Click to toggle status"
                      >
                        <StatusBadge
                          status={p.status === 'Published' ? 'Active' : 'Pending'}
                        />
                      </button>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center justify-end gap-1">
                        <button
                          type="button"
                          onClick={() => navigate(`/admin/products/${p.id}`)}
                          title="View product"
                          className="p-2 rounded-lg hover:bg-[#F7F7F7] text-[#7A4A22]"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => navigate(`/admin/products/${p.id}/edit`)}
                          title="Edit product"
                          className="p-2 rounded-lg hover:bg-[#FDF3EA] text-[#D2622A]"
                        >
                          <Pencil className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            duplicateProduct(p);
                            showToast(`Duplicated ${p.name}`, 'info');
                          }}
                          title="Duplicate product"
                          className="p-2 rounded-lg hover:bg-[#F7F7F7] text-[#1C1C1C]"
                        >
                          <Copy className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteTarget(p)}
                          title="Delete product"
                          className="p-2 rounded-lg hover:bg-[#D64545]/10 text-[#D64545]"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <ConfirmModal
        isOpen={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => {
          if (deleteTarget) {
            deleteProduct(deleteTarget.id);
            showToast(`Deleted ${deleteTarget.name}`, 'info');
          }
        }}
        title="Delete Product?"
        message={`Delete "${deleteTarget?.name}" from the catalog? Historical orders referencing this item remain intact.`}
        confirmLabel="Delete Product"
        danger
      />
    </AdminLayout>
  );
}
