import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Star,
  Check,
  X,
  EyeOff,
  Search,
  Package,
  User,
  ExternalLink,
  MessageSquare,
  CheckCircle2,
  Clock,
  ShieldCheck,
} from 'lucide-react';
import { useAdmin } from '../../../context/AdminContext';
import { useToast } from '../../../context/ToastContext';
import { formatPrice } from '../../../utils/formatPrice';
import AdminLayout from '../../../components/admin/AdminLayout';
import DashboardStatCard from '../../../components/admin/DashboardStatCard';
import StatusBadge from '../../../components/admin/StatusBadge';
import AdminSelect from '../../../components/admin/AdminSelect';

export default function AdminReviewsPage() {
  const { adminReviews, setAdminReviews, adminProducts, adminCustomers, logActivity } =
    useAdmin();
  const { showToast } = useToast();

  const [statusFilter, setStatusFilter] = useState('All');
  const [productFilter, setProductFilter] = useState('all');
  const [ratingFilter, setRatingFilter] = useState('all');
  const [query, setQuery] = useState('');

  const enrichedReviews = useMemo(() => {
    return adminReviews.map((rev) => {
      const reviewerName = rev.customerName || rev.name || 'Customer';
      const product =
        adminProducts.find(
          (p) =>
            (rev.productSlug && p.slug === rev.productSlug) ||
            (rev.productName && p.name.toLowerCase() === rev.productName.toLowerCase())
        ) || null;
      const customer =
        adminCustomers.find((c) => {
          const custName = c.name.toLowerCase();
          const revLower = reviewerName.toLowerCase();
          return custName === revLower || custName.startsWith(revLower.split(' ')[0]);
        }) || null;

      return {
        ...rev,
        reviewerName,
        status: rev.status || 'Approved',
        product,
        customer,
        displayImage: product?.images?.[0] || rev.photo || '',
      };
    });
  }, [adminReviews, adminProducts, adminCustomers]);

  const productFilterOptions = useMemo(() => {
    const countsByProduct = new Map();
    enrichedReviews.forEach((r) => {
      const key = r.productSlug || r.productName || 'unknown';
      const existing = countsByProduct.get(key);
      if (existing) {
        existing.count += 1;
      } else {
        countsByProduct.set(key, {
          value: key,
          name: r.product?.name || r.productName || 'Product',
          count: 1,
        });
      }
    });
    return [
      { value: 'all', label: `All Reviewed Products (${countsByProduct.size})` },
      ...Array.from(countsByProduct.values()).map((item) => ({
        value: item.value,
        label: `${item.name} (${item.count})`,
      })),
    ];
  }, [enrichedReviews]);

  const stats = useMemo(() => {
    const total = enrichedReviews.length;
    const approved = enrichedReviews.filter((r) => r.status === 'Approved').length;
    const pending = enrichedReviews.filter((r) => r.status === 'Pending').length;
    const avg =
      total > 0
        ? (
            enrichedReviews.reduce((sum, r) => sum + Number(r.rating || 5), 0) / total
          ).toFixed(1)
        : '0.0';
    return { total, approved, pending, avg };
  }, [enrichedReviews]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return enrichedReviews.filter((r) => {
      const matchStatus = statusFilter === 'All' || r.status === statusFilter;
      const prodKey = r.productSlug || r.productName || 'unknown';
      const matchProduct = productFilter === 'all' || prodKey === productFilter;
      const matchRating =
        ratingFilter === 'all'
          ? true
          : ratingFilter === '5'
          ? Number(r.rating) === 5
          : ratingFilter === '4'
          ? Number(r.rating) === 4
          : Number(r.rating) <= 3;
      const matchQuery =
        !q ||
        r.reviewerName.toLowerCase().includes(q) ||
        (r.productName || '').toLowerCase().includes(q) ||
        (r.title || '').toLowerCase().includes(q) ||
        (r.comment || '').toLowerCase().includes(q) ||
        (r.customer?.email || '').toLowerCase().includes(q) ||
        (r.customer?.mobile || '').includes(q);
      return matchStatus && matchProduct && matchRating && matchQuery;
    });
  }, [enrichedReviews, statusFilter, productFilter, ratingFilter, query]);

  const moderate = (id, status) => {
    setAdminReviews((prev) => prev.map((r) => (r.id === id ? { ...r, status } : r)));
    logActivity(`Marked review as ${status}`, 'Reviews', id);
    showToast(`Review set to ${status}.`, 'success');
  };

  return (
    <AdminLayout breadcrumb="Reviews Moderation">
      <div className="space-y-6">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-[#1C1C1C]">
            Reviews &amp; Ratings Moderation ({filtered.length})
          </h1>
          <p className="text-xs sm:text-sm text-[#7A4A22]">
            Filter by product, rating, or status and jump directly to linked products or customer accounts.
          </p>
        </div>

        {/* Summary KPI Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <DashboardStatCard
            title="Total Reviews"
            value={stats.total}
            subtitle="Across catalog products"
            icon={MessageSquare}
            accentClass="bg-[#FDF3EA] text-[#D2622A]"
          />
          <DashboardStatCard
            title="Approved (Live)"
            value={stats.approved}
            subtitle="Visible on storefront"
            icon={CheckCircle2}
            accentClass="bg-emerald-50 text-[#2E9E5B]"
          />
          <DashboardStatCard
            title="Pending Review"
            value={stats.pending}
            subtitle="Awaiting moderation"
            icon={Clock}
            accentClass="bg-amber-50 text-amber-700"
          />
          <DashboardStatCard
            title="Average Rating"
            value={`${stats.avg} / 5`}
            subtitle="Overall customer sentiment"
            icon={Star}
            accentClass="bg-amber-50 text-[#E8A317]"
          />
        </div>

        {/* Status Filter Pills */}
        <div className="flex flex-wrap items-center gap-2">
          {['All', 'Approved', 'Pending', 'Rejected'].map((st) => {
            const count =
              st === 'All'
                ? enrichedReviews.length
                : enrichedReviews.filter((r) => r.status === st).length;
            const active = statusFilter === st;
            return (
              <button
                key={st}
                type="button"
                onClick={() => setStatusFilter(st)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold border transition-colors ${
                  active
                    ? 'bg-[#D2622A] text-white border-[#D2622A]'
                    : 'bg-white text-[#7A4A22] border-[#EAEAEA] hover:border-[#D2622A]'
                }`}
              >
                <span>{st}</span>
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

        {/* Search + Product & Rating Filters */}
        <div className="bg-white rounded-2xl border border-[#EAEAEA] p-4 grid grid-cols-1 md:grid-cols-4 gap-3">
          <div className="relative md:col-span-2">
            <Search className="w-4 h-4 text-[#7A4A22]/70 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search customer, email, product, or review text..."
              className="w-full h-10 pl-9 pr-3 rounded-xl bg-[#F7F7F7] border border-[#EAEAEA] text-xs sm:text-sm focus:outline-none focus:bg-white focus:border-[#D2622A]"
            />
          </div>

          <AdminSelect
            value={productFilter}
            onChange={setProductFilter}
            options={productFilterOptions}
            ariaLabel="Filter by product"
          />

          <AdminSelect
            align="right"
            value={ratingFilter}
            onChange={setRatingFilter}
            options={[
              { value: 'all', label: 'All Star Ratings' },
              { value: '5', label: '5 Stars Only' },
              { value: '4', label: '4 Stars Only' },
              { value: '3_or_less', label: '3 Stars & Below' },
            ]}
            ariaLabel="Filter by rating"
          />
        </div>

        {/* Reviews List */}
        <div className="space-y-4">
          {filtered.length === 0 ? (
            <div className="bg-white rounded-2xl border border-[#EAEAEA] p-10 text-center space-y-1">
              <p className="text-sm font-semibold text-[#1C1C1C]">No matching reviews found</p>
              <p className="text-xs text-[#7A4A22]">
                Try clearing the product, rating, or search filter.
              </p>
            </div>
          ) : (
            filtered.map((rev) => (
              <article
                key={rev.id}
                className="bg-white rounded-2xl border border-[#EAEAEA] p-5 space-y-4"
              >
                {/* Top Row: Customer Info + Product Preview + Navigation Actions */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 pb-3.5 border-b border-[#F0EAE4]">
                  {/* Customer Info Card */}
                  <div className="flex items-start justify-between gap-3 rounded-xl bg-[#FDF3EA]/55 border border-[#EFE2D5] p-3">
                    <div className="flex items-start gap-2.5 min-w-0">
                      <div className="w-9 h-9 rounded-full bg-[#D2622A]/15 text-[#D2622A] flex items-center justify-center shrink-0">
                        <User className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="font-semibold text-xs sm:text-sm text-[#1C1C1C]">
                            {rev.reviewerName}
                          </span>
                          {rev.verified && (
                            <span className="inline-flex items-center gap-0.5 text-[10px] font-semibold px-2 py-0.5 rounded-full bg-emerald-50 text-[#2E9E5B]">
                              <ShieldCheck className="w-3 h-3" /> Verified
                            </span>
                          )}
                        </div>
                        <p className="text-[11px] text-[#7A4A22] mt-0.5 truncate">
                          {rev.customer
                            ? `${rev.customer.id} • ${rev.customer.email} • +91 ${rev.customer.mobile}`
                            : `${rev.city || 'Verified Shopper'}`}
                        </p>
                        {rev.customer && (
                          <p className="text-[11px] text-[#7A4A22] mt-0.5">
                            {rev.customer.city} • {rev.customer.ordersCount} Orders
                          </p>
                        )}
                      </div>
                    </div>

                    <Link
                      to={rev.customer ? `/admin/customers/${rev.customer.id}` : '/admin/customers'}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white border border-[#EFE2D5] text-[#D2622A] hover:bg-[#D2622A] hover:text-white text-[11px] font-semibold transition-colors shrink-0"
                    >
                      <span>{rev.customer ? 'Customer' : 'Directory'}</span>
                      <ExternalLink className="w-3 h-3" />
                    </Link>
                  </div>

                  {/* Reviewed Product Info Card */}
                  <div className="flex items-start justify-between gap-3 rounded-xl bg-[#F7F7F7] border border-[#EAEAEA] p-3">
                    <div className="flex items-start gap-2.5 min-w-0">
                      {rev.displayImage ? (
                        <img
                          src={rev.displayImage}
                          alt={rev.product?.name || rev.productName}
                          className="w-10 h-12 rounded-lg object-cover object-top bg-white shrink-0"
                        />
                      ) : (
                        <div className="w-10 h-12 rounded-lg bg-white text-[#D2622A] flex items-center justify-center shrink-0">
                          <Package className="w-4 h-4" />
                        </div>
                      )}
                      <div className="min-w-0">
                        <p className="font-semibold text-xs sm:text-sm text-[#1C1C1C] truncate">
                          {rev.product?.name || rev.productName}
                        </p>
                        <p className="text-[11px] text-[#7A4A22] mt-0.5 truncate">
                          {rev.product
                            ? `${rev.product.sku} • ${rev.product.category} • ${formatPrice(rev.product.price)}`
                            : 'Catalog Product'}
                        </p>
                      </div>
                    </div>

                    <Link
                      to={rev.product ? `/admin/products/${rev.product.id}` : '/admin/products'}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white border border-[#EAEAEA] text-[#1C1C1C] hover:border-[#D2622A] hover:text-[#D2622A] text-[11px] font-semibold transition-colors shrink-0"
                    >
                      <span>View Product</span>
                      <ExternalLink className="w-3 h-3" />
                    </Link>
                  </div>
                </div>

                {/* Review Content */}
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-50 text-[#E8A317] text-xs font-bold">
                        <Star className="w-3.5 h-3.5 fill-[#E8A317]" /> {rev.rating}.0
                      </span>
                      <StatusBadge status={rev.status} />
                      <h2 className="text-sm font-semibold text-[#1C1C1C]">{rev.title}</h2>
                    </div>
                    <span className="text-xs text-[#7A4A22]">{rev.date}</span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#7A4A22] leading-relaxed">
                    {rev.comment}
                  </p>
                </div>

                {/* Moderation Actions */}
                <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#F0EAE4]">
                  <span className="text-[11px] text-[#7A4A22]">Review ID: {rev.id}</span>
                  <div className="flex flex-wrap gap-2">
                    {rev.status !== 'Approved' && (
                      <button
                        type="button"
                        onClick={() => moderate(rev.id, 'Approved')}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#2E9E5B] hover:bg-[#25864c] text-white text-xs font-semibold transition-colors"
                      >
                        <Check className="w-3.5 h-3.5" /> Approve
                      </button>
                    )}
                    {rev.status !== 'Pending' && (
                      <button
                        type="button"
                        onClick={() => moderate(rev.id, 'Pending')}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#F7F7F7] hover:bg-[#EAEAEA] text-[#7A4A22] text-xs font-semibold transition-colors"
                      >
                        <EyeOff className="w-3.5 h-3.5" /> Hide
                      </button>
                    )}
                    {rev.status !== 'Rejected' && (
                      <button
                        type="button"
                        onClick={() => moderate(rev.id, 'Rejected')}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#D64545]/10 hover:bg-[#D64545]/20 text-[#D64545] text-xs font-semibold transition-colors"
                      >
                        <X className="w-3.5 h-3.5" /> Reject
                      </button>
                    )}
                  </div>
                </div>
              </article>
            ))
          )}
        </div>
      </div>
    </AdminLayout>
  );
}
