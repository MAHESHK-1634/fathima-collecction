import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Check,
  X,
  RefreshCw,
  Clock,
  CheckCircle2,
  PackageCheck,
  Search,
  Eye,
  ArrowRightLeft,
  RotateCcw,
} from 'lucide-react';
import { useAdmin } from '../../../context/AdminContext';
import { useToast } from '../../../context/ToastContext';
import { formatPrice } from '../../../utils/formatPrice';
import AdminLayout from '../../../components/admin/AdminLayout';
import DashboardStatCard from '../../../components/admin/DashboardStatCard';
import StatusBadge from '../../../components/admin/StatusBadge';
import AdminSelect from '../../../components/admin/AdminSelect';
import Modal from '../../../components/common/Modal';
import SortableTh from '../../../components/admin/SortableTh';
import TablePagination from '../../../components/admin/TablePagination';
import { useTableSort } from '../../../hooks/useTableSort';
import { useTablePagination } from '../../../hooks/useTablePagination';

const STATUS_TABS = [
  { id: 'All', label: 'All' },
  { id: 'pending_review', label: 'Pending Review' },
  { id: 'Approved', label: 'Approved' },
  { id: 'Completed', label: 'Completed' },
  { id: 'Rejected', label: 'Rejected' },
];

const RETURN_STATUSES = ['Pending', 'Requested', 'Approved', 'Completed', 'Rejected'];

const isPendingStatus = (status) => status === 'Pending' || status === 'Requested';

export default function AdminReturnsPage() {
  const { adminReturns, adminOrders, adminProducts, updateReturn } = useAdmin();
  const { showToast } = useToast();

  const [statusTab, setStatusTab] = useState('All');
  const [typeFilter, setTypeFilter] = useState('all');
  const [query, setQuery] = useState('');
  const [activeRequest, setActiveRequest] = useState(null);
  const [modalStatus, setModalStatus] = useState('Pending');
  const [modalNote, setModalNote] = useState('');

  const enrichedReturns = useMemo(() => {
    return adminReturns.map((req) => {
      const order = adminOrders.find((o) => o.id === req.orderId) || null;
      const orderItem =
        order?.items?.find((it) => it.name === req.productName) || order?.items?.[0] || null;
      const catalogProduct =
        adminProducts.find((p) => p.name === req.productName) || null;

      return {
        ...req,
        customerName:
          order?.customerName || order?.address?.fullName || 'Store Customer',
        customerPhone: order?.customerPhone || order?.address?.mobile || '—',
        productImage: orderItem?.image || catalogProduct?.images?.[0] || '',
        itemValue:
          Number(orderItem?.price || catalogProduct?.price || order?.total || 0),
        originalSize: orderItem?.selectedSize || null,
        itemColor: orderItem?.selectedColor || null,
      };
    });
  }, [adminReturns, adminOrders, adminProducts]);

  const counts = useMemo(() => {
    const pending = enrichedReturns.filter((r) => isPendingStatus(r.status)).length;
    const approved = enrichedReturns.filter((r) => r.status === 'Approved').length;
    const completed = enrichedReturns.filter((r) => r.status === 'Completed').length;
    return { total: enrichedReturns.length, pending, approved, completed };
  }, [enrichedReturns]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return enrichedReturns.filter((r) => {
      const matchTab =
        statusTab === 'All'
          ? true
          : statusTab === 'pending_review'
          ? isPendingStatus(r.status)
          : r.status === statusTab;
      const matchType = typeFilter === 'all' || r.type === typeFilter;
      const matchQuery =
        !q ||
        r.id.toLowerCase().includes(q) ||
        r.orderId.toLowerCase().includes(q) ||
        r.productName.toLowerCase().includes(q) ||
        r.customerName.toLowerCase().includes(q);
      return matchTab && matchType && matchQuery;
    });
  }, [enrichedReturns, statusTab, typeFilter, query]);

  const {
    sortedItems: sortedReturns,
    sortConfig,
    requestSort,
  } = useTableSort(filtered, {
    id: (r) => r.createdAt || r.id,
    product: (r) => r.productName || '',
    customer: (r) => r.customerName || '',
    value: (r) => Number(r.itemValue || 0),
    status: (r) => r.status || '',
  });

  const pagination = useTablePagination(sortedReturns, 10);

  const handleAction = (req, status, note) => {
    updateReturn(req.id, {
      status,
      ...(note !== undefined ? { adminNote: note } : {}),
    });
    showToast(`Updated ${req.id} to ${status}.`, 'success');
    if (activeRequest?.id === req.id) {
      setActiveRequest(null);
    }
  };

  const openInspectModal = (req) => {
    setActiveRequest(req);
    setModalStatus(req.status || 'Pending');
    setModalNote(req.adminNote || '');
  };

  return (
    <AdminLayout breadcrumb="Returns & Exchanges">
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-[#1C1C1C]">
              Returns &amp; Exchanges ({adminReturns.length})
            </h1>
            <p className="text-xs sm:text-sm text-[#7A4A22]">
              Review customer size swaps, approve refunds, and track resolution status.
            </p>
          </div>
        </div>

        {/* Summary KPI Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <DashboardStatCard
            title="Total Requests"
            value={counts.total}
            subtitle="All exchange & refund logs"
            icon={RefreshCw}
            accentClass="bg-[#FDF3EA] text-[#D2622A]"
          />
          <DashboardStatCard
            title="Awaiting Review"
            value={counts.pending}
            subtitle="Pending or newly requested"
            icon={Clock}
            accentClass="bg-amber-50 text-amber-700"
          />
          <DashboardStatCard
            title="Approved"
            value={counts.approved}
            subtitle="Ready for exchange or payout"
            icon={CheckCircle2}
            accentClass="bg-emerald-50 text-[#2E9E5B]"
          />
          <DashboardStatCard
            title="Completed"
            value={counts.completed}
            subtitle="Closed & fulfilled requests"
            icon={PackageCheck}
            accentClass="bg-[#1C1C1C]/5 text-[#1C1C1C]"
          />
        </div>

        {/* Status Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
          {STATUS_TABS.map((tab) => {
            const count =
              tab.id === 'All'
                ? counts.total
                : tab.id === 'pending_review'
                ? counts.pending
                : enrichedReturns.filter((r) => r.status === tab.id).length;
            const active = statusTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setStatusTab(tab.id)}
                className={`shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-medium border transition-colors ${
                  active
                    ? 'bg-[#D2622A] text-white border-[#D2622A]'
                    : 'bg-white text-[#7A4A22] border-[#EAEAEA] hover:border-[#D2622A]'
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.5 rounded-full font-semibold ${
                    active ? 'bg-white/20 text-white' : 'bg-[#F7F7F7] text-[#1C1C1C]'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Search & Type Filter */}
        <div className="bg-white rounded-2xl border border-[#EAEAEA] p-4 flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[#7A4A22]/70 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by Request ID, Order ID, customer, or product..."
              className="w-full h-10 pl-9 pr-3 rounded-xl bg-[#F7F7F7] border border-[#EAEAEA] text-xs sm:text-sm focus:outline-none focus:bg-white focus:border-[#D2622A]"
            />
          </div>
          <AdminSelect
            align="right"
            value={typeFilter}
            onChange={setTypeFilter}
            options={[
              { value: 'all', label: 'All Request Types' },
              { value: 'Exchange', label: 'Size Exchange' },
              { value: 'Refund', label: 'Refund Request' },
            ]}
            className="sm:min-w-[190px]"
            ariaLabel="Filter by request type"
          />
        </div>

        {/* Structured Requests Table */}
        <div className="bg-white rounded-2xl border border-[#EAEAEA]">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px] text-left text-xs sm:text-sm">
              <thead className="bg-[#F7F7F7] border-b border-[#EAEAEA] text-[11px] uppercase tracking-wider text-[#7A4A22]">
                <tr>
                  <SortableTh label="Request ID" sortKey="id" sortConfig={sortConfig} onSort={requestSort} className="px-4" />
                  <SortableTh label="Product & Reason" sortKey="product" sortConfig={sortConfig} onSort={requestSort} />
                  <SortableTh label="Customer / Order" sortKey="customer" sortConfig={sortConfig} onSort={requestSort} />
                  <SortableTh label="Type & Value" sortKey="value" sortConfig={sortConfig} onSort={requestSort} />
                  <SortableTh label="Status" sortKey="status" sortConfig={sortConfig} onSort={requestSort} />
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EAEAEA]">
                {pagination.paginatedItems.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="py-12 px-4 text-center">
                      <p className="text-sm font-medium text-[#1C1C1C]">
                        No matching return or exchange requests
                      </p>
                      <p className="text-xs text-[#7A4A22] mt-1">
                        Adjust your search or status filter to view other records.
                      </p>
                    </td>
                  </tr>
                ) : (
                  pagination.paginatedItems.map((req) => {
                    const pending = isPendingStatus(req.status);
                    const approved = req.status === 'Approved';
                    return (
                      <tr key={req.id} className="hover:bg-[#FDF3EA]/40 transition-colors">
                        <td className="py-3.5 px-4 align-top">
                          <p className="font-mono text-xs font-semibold text-[#1C1C1C]">
                            {req.id}
                          </p>
                          <p className="text-[11px] text-[#7A4A22] mt-0.5">{req.createdAt}</p>
                        </td>

                        <td className="py-3.5 px-3 align-top">
                          <div className="flex items-start gap-3">
                            {req.productImage ? (
                              <img
                                src={req.productImage}
                                alt={req.productName}
                                className="w-10 h-12 rounded-lg object-cover object-top bg-[#FDF3EA] shrink-0"
                              />
                            ) : (
                              <div className="w-10 h-12 rounded-lg bg-[#FDF3EA] text-[#D2622A] flex items-center justify-center shrink-0">
                                <RefreshCw className="w-4 h-4" />
                              </div>
                            )}
                            <div className="min-w-0 max-w-[280px]">
                              <p className="font-medium text-[#1C1C1C] truncate">
                                {req.productName}
                              </p>
                              <p className="text-[11px] text-[#7A4A22] line-clamp-2 mt-0.5">
                                {req.reason}
                              </p>
                              {req.replacementSize && (
                                <span className="inline-flex items-center gap-1 mt-1 px-2 py-0.5 rounded-full bg-[#FDF3EA] text-[#D2622A] text-[10px] font-semibold">
                                  <ArrowRightLeft className="w-3 h-3" />
                                  {req.originalSize
                                    ? `${req.originalSize} → ${req.replacementSize}`
                                    : `Size ${req.replacementSize}`}
                                </span>
                              )}
                            </div>
                          </div>
                        </td>

                        <td className="py-3.5 px-3 align-top">
                          <p className="font-medium text-[#1C1C1C] text-xs">{req.customerName}</p>
                          <Link
                            to={`/admin/orders/${req.orderId}`}
                            className="inline-block font-mono text-[11px] font-semibold text-[#D2622A] hover:underline mt-0.5"
                          >
                            #{req.orderId}
                          </Link>
                          <p className="text-[11px] text-[#7A4A22] mt-0.5">{req.customerPhone}</p>
                        </td>

                        <td className="py-3.5 px-3 align-top">
                          <span
                            className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${
                              req.type === 'Exchange'
                                ? 'bg-[#FDF3EA] text-[#D2622A]'
                                : 'bg-indigo-50 text-indigo-700'
                            }`}
                          >
                            {req.type === 'Exchange' ? (
                              <ArrowRightLeft className="w-3 h-3" />
                            ) : (
                              <RotateCcw className="w-3 h-3" />
                            )}
                            {req.type}
                          </span>
                          {req.itemValue > 0 && (
                            <p className="text-xs font-semibold text-[#1C1C1C] mt-1">
                              {formatPrice(req.itemValue)}
                            </p>
                          )}
                        </td>

                        <td className="py-3.5 px-3 align-top">
                          <StatusBadge status={req.status} />
                        </td>

                        <td className="py-3.5 px-4 align-top">
                          <div className="flex items-center justify-end gap-1.5 flex-wrap">
                            {pending && (
                              <>
                                <button
                                  type="button"
                                  onClick={() => handleAction(req, 'Approved')}
                                  title="Approve request"
                                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#2E9E5B] hover:bg-[#25864c] text-white text-[11px] font-semibold transition-colors"
                                >
                                  <Check className="w-3.5 h-3.5" /> Approve
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleAction(req, 'Rejected')}
                                  title="Reject request"
                                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#D64545]/10 hover:bg-[#D64545]/20 text-[#D64545] text-[11px] font-semibold transition-colors"
                                >
                                  <X className="w-3.5 h-3.5" /> Reject
                                </button>
                              </>
                            )}
                            {approved && (
                              <button
                                type="button"
                                onClick={() => handleAction(req, 'Completed')}
                                title="Mark completed"
                                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#1C1C1C] hover:bg-[#D2622A] text-white text-[11px] font-semibold transition-colors"
                              >
                                <PackageCheck className="w-3.5 h-3.5" /> Complete
                              </button>
                            )}
                            <button
                              type="button"
                              onClick={() => openInspectModal(req)}
                              title="Inspect & update request"
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#F7F7F7] hover:bg-[#FDF3EA] text-[#1C1C1C] hover:text-[#D2622A] text-[11px] font-semibold border border-[#EAEAEA] transition-colors"
                            >
                              <Eye className="w-3.5 h-3.5" /> Review
                            </button>
                          </div>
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

      {/* Request Inspection & Status Resolution Modal */}
      <Modal
        isOpen={Boolean(activeRequest)}
        onClose={() => setActiveRequest(null)}
        title={activeRequest ? `${activeRequest.id} • ${activeRequest.type}` : 'Review Request'}
        maxWidth="max-w-lg"
      >
        {activeRequest && (
          <div className="space-y-4">
            <div className="flex items-start gap-3.5 bg-white rounded-2xl border border-[#EFE2D5] p-3.5">
              {activeRequest.productImage ? (
                <img
                  src={activeRequest.productImage}
                  alt={activeRequest.productName}
                  className="w-16 h-20 rounded-xl object-cover object-top bg-[#FDF3EA] shrink-0"
                />
              ) : (
                <div className="w-16 h-20 rounded-xl bg-[#FDF3EA] flex items-center justify-center shrink-0">
                  <RefreshCw className="w-5 h-5 text-[#D2622A]" />
                </div>
              )}
              <div className="min-w-0 flex-1 space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-mono text-[#7A4A22]">
                    Order #{activeRequest.orderId}
                  </span>
                  <StatusBadge status={activeRequest.status} />
                </div>
                <p className="text-sm font-semibold text-[#1C1C1C]">
                  {activeRequest.productName}
                </p>
                <p className="text-xs text-[#7A4A22]">
                  {activeRequest.customerName} • {activeRequest.customerPhone}
                </p>
                {activeRequest.replacementSize && (
                  <p className="text-xs font-semibold text-[#D2622A]">
                    Requested Size Swap:{' '}
                    {activeRequest.originalSize
                      ? `${activeRequest.originalSize} → ${activeRequest.replacementSize}`
                      : `Size ${activeRequest.replacementSize}`}
                  </p>
                )}
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-[#EFE2D5] p-3.5 space-y-2 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-semibold text-[#7A4A22]">Customer Reason</span>
                <span className="text-[11px] text-[#7A4A22]">
                  Requested {activeRequest.createdAt}
                </span>
              </div>
              <p className="text-[#1C1C1C] leading-relaxed">{activeRequest.reason}</p>
            </div>

            <div className="space-y-3 bg-white rounded-2xl border border-[#EFE2D5] p-3.5">
              <div>
                <label className="text-xs font-medium text-[#7A4A22] block mb-1">
                  Update Status
                </label>
                <AdminSelect
                  variant="warm"
                  value={modalStatus}
                  onChange={setModalStatus}
                  options={RETURN_STATUSES}
                  ariaLabel="Return request status"
                />
              </div>

              <div>
                <label className="text-xs font-medium text-[#7A4A22] block mb-1">
                  Internal Resolution Note
                </label>
                <textarea
                  rows={2}
                  value={modalNote}
                  onChange={(e) => setModalNote(e.target.value)}
                  placeholder="Add size availability note or refund remark..."
                  className="w-full p-3 rounded-xl bg-[#F7F7F7] border border-[#EAEAEA] text-xs focus:outline-none focus:bg-white focus:border-[#D2622A]"
                />
              </div>
            </div>

            <div className="flex items-center justify-between gap-2 pt-1">
              <Link
                to={`/admin/orders/${activeRequest.orderId}`}
                onClick={() => setActiveRequest(null)}
                className="text-xs font-semibold text-[#D2622A] hover:underline"
              >
                View Order #{activeRequest.orderId}
              </Link>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setActiveRequest(null)}
                  className="px-4 py-2 rounded-full border border-[#EFE2D5] bg-white text-xs font-medium text-[#1C1C1C]"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => handleAction(activeRequest, modalStatus, modalNote)}
                  className="px-5 py-2 rounded-full bg-[#D2622A] hover:bg-[#b85322] text-white text-xs font-semibold"
                >
                  Save Decision
                </button>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </AdminLayout>
  );
}
