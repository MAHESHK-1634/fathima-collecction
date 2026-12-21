import { useState } from 'react';
import { Star, Check, X, EyeOff } from 'lucide-react';
import { useAdmin } from '../../../context/AdminContext';
import { useToast } from '../../../context/ToastContext';
import AdminLayout from '../../../components/admin/AdminLayout';
import StatusBadge from '../../../components/admin/StatusBadge';

export default function AdminReviewsPage() {
  const { adminReviews, setAdminReviews, logActivity } = useAdmin();
  const { showToast } = useToast();
  const [filter, setFilter] = useState('All');

  const filtered =
    filter === 'All' ? adminReviews : adminReviews.filter((r) => r.status === filter);

  const moderate = (id, status) => {
    setAdminReviews((prev) => prev.map((r) => (r.id === id ? { ...r, status } : r)));
    logActivity(`Marked review as ${status}`, 'Reviews', id);
    showToast(`Review set to ${status}`, 'info');
  };

  return (
    <AdminLayout breadcrumb="Reviews Moderation">
      <div className="space-y-5">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-[#1C1C1C]">
            Reviews & Ratings Moderation ({filtered.length})
          </h1>
          <p className="text-xs sm:text-sm text-[#7A4A22]">
            Approve, reject, or hide customer product reviews before displaying publicly.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {['All', 'Approved', 'Pending', 'Rejected'].map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setFilter(st)}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold border ${
                filter === st
                  ? 'bg-[#D2622A] text-white border-[#D2622A]'
                  : 'bg-white text-[#7A4A22] border-[#EAEAEA]'
              }`}
            >
              {st}
            </button>
          ))}
        </div>

        <div className="space-y-3">
          {filtered.map((rev) => (
            <article
              key={rev.id}
              className="bg-white rounded-2xl border border-[#EAEAEA] p-5 space-y-3"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-sm text-[#1C1C1C]">{rev.customerName}</span>
                    <span className="inline-flex items-center gap-0.5 text-xs font-semibold text-[#E8A317]">
                      <Star className="w-3.5 h-3.5 fill-[#E8A317]" /> {rev.rating}
                    </span>
                    <StatusBadge status={rev.status || 'Approved'} />
                  </div>
                  <p className="text-xs text-[#D2622A] font-medium mt-0.5">{rev.productName}</p>
                </div>
                <span className="text-xs text-[#7A4A22]">{rev.date}</span>
              </div>

              <p className="text-sm font-medium text-[#1C1C1C]">{rev.title}</p>
              <p className="text-xs text-[#7A4A22] leading-relaxed">{rev.comment}</p>

              <div className="flex flex-wrap gap-2 pt-2 border-t border-[#EAEAEA]">
                <button
                  type="button"
                  onClick={() => moderate(rev.id, 'Approved')}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#2E9E5B] text-white text-xs font-semibold"
                >
                  <Check className="w-3.5 h-3.5" /> Approve
                </button>
                <button
                  type="button"
                  onClick={() => moderate(rev.id, 'Pending')}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#F7F7F7] text-[#7A4A22] text-xs font-semibold"
                >
                  <EyeOff className="w-3.5 h-3.5" /> Hide
                </button>
                <button
                  type="button"
                  onClick={() => moderate(rev.id, 'Rejected')}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#D64545]/10 text-[#D64545] text-xs font-semibold"
                >
                  <X className="w-3.5 h-3.5" /> Reject
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </AdminLayout>
  );
}
