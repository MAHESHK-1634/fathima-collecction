import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Plus,
  Search,
  Eye,
  Pencil,
  Copy,
  Trash2,
  CheckSquare,
  IndianRupee,
  LayoutGrid,
  List,
} from 'lucide-react';
import { useAdmin } from '../../../context/AdminContext';
import { useToast } from '../../../context/ToastContext';
import { formatPrice } from '../../../utils/formatPrice';
import AdminLayout from '../../../components/admin/AdminLayout';
import StatusBadge from '../../../components/admin/StatusBadge';
import ConfirmModal from '../../../components/common/ConfirmModal';
import AdminSelect from '../../../components/admin/AdminSelect';
import SortableTh from '../../../components/admin/SortableTh';
import TablePagination from '../../../components/admin/TablePagination';
import { useTableSort } from '../../../hooks/useTableSort';
import { useTablePagination } from '../../../hooks/useTablePagination';

const getOfferPct = (p) =>
  p.discountPercentage ??
  (p.mrp > p.price ? Math.round(((p.mrp - p.price) / p.mrp) * 100) : 0);

const getStockLabel = (p) =>
  p.stockCount === 0
    ? 'Out of Stock'
    : p.stockCount <= 8
    ? `Low (${p.stockCount})`
    : `${p.stockCount} units`;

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
  const [viewMode, setViewMode] = useState('table');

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

  const {
    sortedItems: sortedProducts,
    sortConfig,
    requestSort,
  } = useTableSort(filtered, {
    name: (p) => p.name,
    sku: (p) => p.sku || '',
    category: (p) => p.category || '',
    price: (p) => Number(p.price || 0),
    offer: (p) => getOfferPct(p),
    stock: (p) => Number(p.stockCount || 0),
    status: (p) => p.status || 'Published',
  });

  const pagination = useTablePagination(sortedProducts, 12);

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

  const toggleProductStatus = (p) => {
    setAdminProducts((prev) =>
      prev.map((item) =>
        item.id === p.id
          ? { ...item, status: item.status === 'Published' ? 'Draft' : 'Published' }
          : item
      )
    );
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
              Create, edit, duplicate, and manage pricing &amp; visibility across your catalog.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <div
              role="group"
              aria-label="Product layout view"
              className="inline-flex items-center p-1 rounded-xl bg-white border border-[#EAEAEA]"
            >
              <button
                type="button"
                onClick={() => setViewMode('table')}
                aria-pressed={viewMode === 'table'}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                  viewMode === 'table'
                    ? 'bg-[#D2622A] text-white'
                    : 'text-[#7A4A22] hover:text-[#1C1C1C]'
                }`}
              >
                <List className="w-3.5 h-3.5" /> List
              </button>
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                aria-pressed={viewMode === 'grid'}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                  viewMode === 'grid'
                    ? 'bg-[#D2622A] text-white'
                    : 'text-[#7A4A22] hover:text-[#1C1C1C]'
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" /> Cards
              </button>
            </div>

            <Link
              to="/admin/products/add"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#D2622A] hover:bg-[#B64F1D] text-white text-xs sm:text-sm font-semibold min-h-[42px]"
            >
              <Plus className="w-4 h-4" /> Add Product
            </Link>
          </div>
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

          <AdminSelect
            value={catFilter}
            onChange={setCatFilter}
            options={[
              { value: 'all', label: 'All Categories' },
              ...adminCategories.map((c) => ({ value: c.slug, label: c.name })),
            ]}
            className="lg:min-w-[165px]"
            ariaLabel="Filter by category"
          />

          <AdminSelect
            value={stockFilter}
            onChange={setStockFilter}
            options={[
              { value: 'all', label: 'All Stock Levels' },
              { value: 'in', label: 'In Stock (>8)' },
              { value: 'low', label: 'Low Stock (1–8)' },
              { value: 'out', label: 'Out of Stock (0)' },
            ]}
            className="lg:min-w-[165px]"
            ariaLabel="Filter by stock level"
          />

          <AdminSelect
            align="right"
            value={statusFilter}
            onChange={setStatusFilter}
            options={[
              { value: 'all', label: 'All Statuses' },
              { value: 'Published', label: 'Published' },
              { value: 'Draft', label: 'Draft' },
            ]}
            className="lg:min-w-[145px]"
            ariaLabel="Filter by status"
          />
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

        {/* Product List / Card Grid */}
        {filtered.length === 0 ? (
          <div className="bg-white rounded-2xl border border-[#EAEAEA] p-12 text-center">
            <p className="text-sm font-semibold text-[#1C1C1C]">No matching products found</p>
            <p className="text-xs text-[#7A4A22] mt-1">
              Try clearing your search or adjusting category, stock, or status filters.
            </p>
          </div>
        ) : viewMode === 'grid' ? (
          <div className="space-y-3">
            <div className="flex items-center justify-between px-1">
              <label className="inline-flex items-center gap-2 text-xs font-medium text-[#7A4A22] cursor-pointer">
                <input
                  type="checkbox"
                  checked={filtered.length > 0 && selectedIds.length === filtered.length}
                  onChange={toggleAll}
                  className="w-4 h-4 rounded accent-[#D2622A]"
                />
                <span>Select all {filtered.length} products</span>
              </label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {pagination.paginatedItems.map((p) => {
                const offerPct = getOfferPct(p);
                const selected = selectedIds.includes(p.id);
                return (
                  <article
                    key={p.id}
                    className={`bg-white rounded-2xl border overflow-hidden flex flex-col justify-between transition-all ${
                      selected
                        ? 'border-[#D2622A] ring-2 ring-[#D2622A]/15'
                        : 'border-[#EAEAEA] hover:border-[#D2622A]/50'
                    }`}
                  >
                    <div>
                      <div className="relative aspect-[3/4] bg-[#FDF3EA] overflow-hidden">
                        <img
                          src={p.images?.[0]}
                          alt={p.name}
                          className="w-full h-full object-cover object-top"
                        />
                        <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5">
                          <label className="w-7 h-7 rounded-lg bg-white/95 border border-[#EAEAEA] flex items-center justify-center cursor-pointer shadow-xs">
                            <input
                              type="checkbox"
                              checked={selected}
                              onChange={() => toggleSelect(p.id)}
                              aria-label={`Select ${p.name}`}
                              className="w-4 h-4 rounded accent-[#D2622A]"
                            />
                          </label>
                        </div>
                        <button
                          type="button"
                          onClick={() => toggleProductStatus(p)}
                          title="Click to toggle status"
                          className="absolute top-2.5 right-2.5"
                        >
                          <StatusBadge status={p.status || 'Published'} />
                        </button>
                        {offerPct > 0 && (
                          <span className="absolute bottom-2.5 left-2.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#D2622A] text-white shadow-xs">
                            {offerPct}% OFF
                          </span>
                        )}
                      </div>

                      <div className="p-4 space-y-2">
                        <div className="flex items-center justify-between gap-2 text-[11px]">
                          <span className="font-medium text-[#D2622A] truncate">
                            {p.category}
                            {p.subcategory ? ` • ${p.subcategory}` : ''}
                          </span>
                          <span className="font-mono text-[#7A4A22] shrink-0">{p.sku}</span>
                        </div>

                        <h2 className="text-sm font-semibold text-[#1C1C1C] line-clamp-2 min-h-[2.5rem]">
                          {p.name}
                        </h2>

                        <div className="flex items-center justify-between gap-2 pt-0.5">
                          <div className="flex items-center gap-1">
                            {(p.colors || []).slice(0, 5).map((c) => (
                              <span
                                key={c.name}
                                title={c.name}
                                className="w-3 h-3 rounded-full border border-black/15"
                                style={{ backgroundColor: c.hex }}
                              />
                            ))}
                          </div>
                          <span className="text-[11px] text-[#7A4A22]">
                            {(p.sizes || []).slice(0, 4).join(', ')}
                            {(p.sizes || []).length > 4 ? ' +' : ''}
                          </span>
                        </div>

                        <div className="flex items-center justify-between gap-2 pt-1">
                          <div>
                            <span className="font-bold text-sm text-[#1C1C1C]">
                              {formatPrice(p.price)}
                            </span>
                            {p.mrp > p.price && (
                              <span className="text-[11px] text-[#7A4A22]/60 line-through ml-1.5">
                                {formatPrice(p.mrp)}
                              </span>
                            )}
                          </div>
                          <StatusBadge status={getStockLabel(p)} />
                        </div>
                      </div>
                    </div>

                    <div className="px-4 py-2.5 border-t border-[#F0EAE4] bg-[#FDF3EA]/35 flex items-center justify-between gap-1">
                      <button
                        type="button"
                        onClick={() => navigate(`/admin/products/${p.id}`)}
                        title="View product"
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg hover:bg-white text-[#7A4A22] text-xs font-medium transition-colors"
                      >
                        <Eye className="w-3.5 h-3.5" /> View
                      </button>
                      <button
                        type="button"
                        onClick={() => navigate(`/admin/products/${p.id}/edit`)}
                        title="Edit product"
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg hover:bg-white text-[#D2622A] text-xs font-semibold transition-colors"
                      >
                        <Pencil className="w-3.5 h-3.5" /> Edit
                      </button>
                      <div className="flex items-center gap-0.5">
                        <button
                          type="button"
                          onClick={() => {
                            duplicateProduct(p);
                            showToast(`Duplicated ${p.name}`, 'info');
                          }}
                          title="Duplicate product"
                          className="p-1.5 rounded-lg hover:bg-white text-[#1C1C1C]"
                        >
                          <Copy className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteTarget(p)}
                          title="Delete product"
                          className="p-1.5 rounded-lg hover:bg-[#D64545]/10 text-[#D64545]"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            <div className="bg-white rounded-2xl border border-[#EAEAEA]">
              <TablePagination
                currentPage={pagination.currentPage}
                totalPages={pagination.totalPages}
                pageSize={pagination.pageSize}
                totalItems={pagination.totalItems}
                startItem={pagination.startItem}
                endItem={pagination.endItem}
                onPageChange={pagination.setPage}
                onPageSizeChange={pagination.setPageSize}
                pageSizeOptions={[8, 12, 24, 48]}
                className="rounded-2xl border-t-0"
              />
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-2xl border border-[#EAEAEA]">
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
                        className="w-4 h-4 rounded accent-[#D2622A]"
                      />
                    </th>
                    <SortableTh label="Product" sortKey="name" sortConfig={sortConfig} onSort={requestSort} />
                    <SortableTh label="SKU" sortKey="sku" sortConfig={sortConfig} onSort={requestSort} />
                    <SortableTh label="Category" sortKey="category" sortConfig={sortConfig} onSort={requestSort} />
                    <SortableTh label="Price / MRP" sortKey="price" sortConfig={sortConfig} onSort={requestSort} />
                    <SortableTh label="Offer" sortKey="offer" sortConfig={sortConfig} onSort={requestSort} />
                    <SortableTh label="Stock" sortKey="stock" sortConfig={sortConfig} onSort={requestSort} />
                    <SortableTh label="Status" sortKey="status" sortConfig={sortConfig} onSort={requestSort} />
                    <th className="py-3 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EAEAEA]">
                  {pagination.paginatedItems.map((p) => {
                    const offerPct = getOfferPct(p);
                    return (
                      <tr key={p.id} className="hover:bg-[#FDF3EA]/40 transition-colors">
                        <td className="py-3 px-4">
                          <input
                            type="checkbox"
                            checked={selectedIds.includes(p.id)}
                            onChange={() => toggleSelect(p.id)}
                            aria-label={`Select ${p.name}`}
                            className="w-4 h-4 rounded accent-[#D2622A]"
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
                              <div className="flex items-center gap-1.5 mt-0.5">
                                <span className="text-[11px] text-[#7A4A22]">
                                  {p.subcategory || p.createdAt || '2026-11-12'}
                                </span>
                                {(p.colors || []).length > 0 && (
                                  <span className="inline-flex items-center gap-1 ml-1">
                                    {(p.colors || []).slice(0, 4).map((c) => (
                                      <span
                                        key={c.name}
                                        title={c.name}
                                        className="w-2.5 h-2.5 rounded-full border border-black/15"
                                        style={{ backgroundColor: c.hex }}
                                      />
                                    ))}
                                  </span>
                                )}
                              </div>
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
                          {offerPct > 0 ? (
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#FDF3EA] text-[#D2622A]">
                              {offerPct}% OFF
                            </span>
                          ) : (
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-[#F7F7F7] text-[#7A4A22]">
                              No Offer
                            </span>
                          )}
                        </td>
                        <td className="py-3 px-3">
                          <StatusBadge status={getStockLabel(p)} />
                        </td>
                        <td className="py-3 px-3">
                          <button
                            type="button"
                            onClick={() => toggleProductStatus(p)}
                            title="Click to toggle status"
                          >
                            <StatusBadge status={p.status || 'Published'} />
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
                    );
                  })}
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
              pageSizeOptions={[10, 20, 50, 100]}
              className="rounded-b-2xl"
            />
          </div>
        )}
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
