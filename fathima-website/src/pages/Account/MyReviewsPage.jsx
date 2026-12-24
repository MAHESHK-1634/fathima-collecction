import { useState } from 'react';
import { Star, Trash2, Pencil } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import AccountLayout from '../../components/account/AccountLayout';
import EmptyState from '../../components/common/EmptyState';

export default function MyReviewsPage() {
  const { userReviews, updateUserReview, deleteUserReview } = useAuth();
  const { showToast } = useToast();

  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState('');
  const [editComment, setEditComment] = useState('');

  const startEdit = (rev) => {
    setEditingId(rev.id);
    setEditTitle(rev.title);
    setEditComment(rev.comment);
  };

  const saveEdit = (id) => {
    updateUserReview(id, { title: editTitle.trim(), comment: editComment.trim() });
    setEditingId(null);
    showToast('Review updated', 'success');
  };

  return (
    <AccountLayout title="My Reviews">
      <div className="bg-transparent sm:bg-white rounded-none sm:rounded-[24px] border-0 sm:border sm:border-[#EFE2D5] p-0 sm:p-8 shadow-none sm:shadow-soft space-y-4 sm:space-y-6">
        <div>
          <h1 className="font-serif text-2xl sm:text-3xl text-[#1C1C1C]">My Reviews</h1>
          <p className="text-xs text-[#7A4A22] mt-1">
            Manage your submitted product ratings and feedback.
          </p>
        </div>

        {userReviews.length === 0 ? (
          <EmptyState
            icon={Star}
            title="No Reviews Submitted Yet"
            description="Share your thoughts on any product page after your purchase."
            actionLabel="Browse Products"
            actionTo="/products"
          />
        ) : (
          <div className="space-y-3 sm:space-y-4">
            {userReviews.map((rev) => (
              <article
                key={rev.id}
                className="p-4 sm:p-5 rounded-2xl border border-[#EFE2D5] bg-white sm:bg-[#FDF3EA]/45 shadow-card sm:shadow-none space-y-3"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold text-[#D2622A]">{rev.productName}</p>
                    <div className="flex items-center gap-1 mt-1">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className={`w-3.5 h-3.5 ${
                            i < rev.rating
                              ? 'fill-[#E8A317] text-[#E8A317]'
                              : 'text-[#EFE2D5]'
                          }`}
                        />
                      ))}
                      <span className="text-[11px] text-[#7A4A22] ml-2">{rev.date}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => startEdit(rev)}
                      aria-label="Edit review"
                      className="p-2 rounded-full hover:bg-white text-[#7A4A22]"
                    >
                      <Pencil className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        deleteUserReview(rev.id);
                        showToast('Review deleted', 'info');
                      }}
                      aria-label="Delete review"
                      className="p-2 rounded-full hover:bg-[#D64545]/10 text-[#D64545]"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {editingId === rev.id ? (
                  <div className="space-y-2.5 pt-1">
                    <input
                      type="text"
                      value={editTitle}
                      onChange={(e) => setEditTitle(e.target.value)}
                      className="w-full h-10 px-3 rounded-xl bg-white border border-[#EFE2D5] text-sm"
                    />
                    <textarea
                      rows={2}
                      value={editComment}
                      onChange={(e) => setEditComment(e.target.value)}
                      className="w-full p-3 rounded-xl bg-white border border-[#EFE2D5] text-sm"
                    />
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => saveEdit(rev.id)}
                        className="px-4 py-1.5 rounded-full bg-[#D2622A] text-white text-xs font-semibold"
                      >
                        Save
                      </button>
                      <button
                        type="button"
                        onClick={() => setEditingId(null)}
                        className="px-4 py-1.5 rounded-full bg-white border border-[#EFE2D5] text-xs font-semibold"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <>
                    <h2 className="font-serif text-lg text-[#1C1C1C]">{rev.title}</h2>
                    <p className="text-xs sm:text-sm text-[#7A4A22] leading-relaxed">
                      {rev.comment}
                    </p>
                  </>
                )}
              </article>
            ))}
          </div>
        )}
      </div>
    </AccountLayout>
  );
}
