import { useMemo, useState } from 'react';
import { Star, CheckCircle2, Camera, Plus } from 'lucide-react';
import { REVIEWS } from '../../data/reviews';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';

export default function ProductReviewsBlock({ product }) {
  const { user, userReviews, addUserReview } = useAuth();
  const { showToast } = useToast();

  const [showForm, setShowForm] = useState(false);
  const [rating, setRating] = useState(5);
  const [title, setTitle] = useState('');
  const [comment, setComment] = useState('');
  const [reviewerName, setReviewerName] = useState(user?.name || '');
  const [photoPreview, setPhotoPreview] = useState('');

  const allProductReviews = useMemo(() => {
    const custom = userReviews.filter(
      (r) => !r.productSlug || r.productSlug === product.slug
    );
    const matchingSeed = REVIEWS.filter((r) => r.productSlug === product.slug);
    const base = matchingSeed.length > 0 ? matchingSeed : REVIEWS.slice(0, 2);
    const seenIds = new Set();
    const merged = [];
    for (const rev of [...custom, ...base]) {
      if (!rev?.id || seenIds.has(rev.id)) continue;
      seenIds.add(rev.id);
      merged.push(rev);
    }
    return merged.slice(0, 6);
  }, [product.slug, userReviews]);

  const distribution = [
    { stars: 5, pct: 76 },
    { stars: 4, pct: 18 },
    { stars: 3, pct: 4 },
    { stars: 2, pct: 1 },
    { stars: 1, pct: 1 },
  ];

  const handlePhotoUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setPhotoPreview(String(reader.result || ''));
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !comment.trim()) {
      showToast('Please enter both a review headline and your feedback.', 'error');
      return;
    }
    addUserReview({
      customerName: reviewerName.trim() || 'Guest Shopper',
      city: 'India',
      rating,
      productName: product.name,
      productSlug: product.slug,
      title: title.trim(),
      comment: comment.trim(),
      avatar: photoPreview || product.images[0],
      photo: photoPreview || '',
    });
    showToast('Thank you! Your review has been posted.', 'success');
    setTitle('');
    setComment('');
    setPhotoPreview('');
    setShowForm(false);
  };

  return (
    <section className="bg-transparent sm:bg-white rounded-none sm:rounded-[24px] border-0 sm:border sm:border-[#EFE2D5] p-0 sm:p-8 shadow-none sm:shadow-soft space-y-4 sm:space-y-7">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 sm:gap-4 border-b border-[#EFE2D5] pb-4 sm:pb-6">
        <div>
          <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D2622A]">
            Verified Impressions
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl text-[#1C1C1C] mt-1">
            Customer Reviews ({product.reviewCount})
          </h2>
        </div>

        <button
          type="button"
          onClick={() => setShowForm((v) => !v)}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#1C1C1C] hover:bg-[#D2622A] text-white text-xs sm:text-sm font-medium transition-colors self-start md:self-auto min-h-[44px]"
        >
          <Plus className="w-4 h-4" />
          <span>{showForm ? 'Close Review Form' : 'Write a Review'}</span>
        </button>
      </div>

      {/* Overall Rating + Distribution */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-6 items-center bg-white sm:bg-[#FDF3EA] rounded-2xl p-4 sm:p-5 border border-[#EFE2D5] shadow-card sm:shadow-none">
        <div className="md:col-span-4 text-center md:border-r border-[#EFE2D5] md:pr-6 space-y-1">
          <p className="font-serif text-4xl sm:text-5xl text-[#1C1C1C]">{product.rating.toFixed(1)}</p>
          <div className="flex items-center justify-center gap-1">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-[#E8A317] text-[#E8A317]" />
            ))}
          </div>
          <p className="text-xs text-[#7A4A22]">Based on {product.reviewCount} verified reviews</p>
        </div>

        <div className="md:col-span-8 space-y-2">
          {distribution.map((row) => (
            <div key={row.stars} className="flex items-center gap-3 text-xs">
              <span className="w-10 font-medium text-[#7A4A22]">{row.stars} ★</span>
              <div className="flex-1 h-2 rounded-full bg-[#FDF3EA] sm:bg-white overflow-hidden border border-[#EFE2D5]">
                <div
                  className="h-full bg-[#E8A317] rounded-full"
                  style={{ width: `${row.pct}%` }}
                />
              </div>
              <span className="w-10 text-right text-[#7A4A22]/80">{row.pct}%</span>
            </div>
          ))}
        </div>
      </div>

      {/* Write a Review Form */}
      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="bg-white sm:bg-[#FDF3EA] rounded-2xl border border-[#EFE2D5] p-4 sm:p-6 shadow-card sm:shadow-none space-y-4 animate-fade-slide-up"
        >
          <h3 className="font-serif text-xl text-[#1C1C1C]">Share Your Experience</h3>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold uppercase tracking-wider text-[#7A4A22] block">
              Your Rating
            </label>
            <div className="flex items-center gap-1.5">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  aria-label={`Rate ${star} stars`}
                  className="p-1"
                >
                  <Star
                    className={`w-6 h-6 transition-colors ${
                      star <= rating ? 'fill-[#E8A317] text-[#E8A317]' : 'text-[#7A4A22]/30'
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-medium text-[#7A4A22] block mb-1">Your Name</label>
              <input
                type="text"
                value={reviewerName}
                onChange={(e) => setReviewerName(e.target.value)}
                placeholder="e.g., Meera Nair"
                className="w-full h-11 px-3.5 rounded-xl bg-white border border-[#EFE2D5] text-sm focus:outline-none focus:border-[#D2622A]"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-[#7A4A22] block mb-1">
                Review Headline *
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., Gorgeous embroidery & comfortable fit"
                className="w-full h-11 px-3.5 rounded-xl bg-white border border-[#EFE2D5] text-sm focus:outline-none focus:border-[#D2622A]"
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-medium text-[#7A4A22] block mb-1">
              Review Details *
            </label>
            <textarea
              rows={3}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Tell fellow shoppers about the fabric, drape, and sizing..."
              className="w-full p-3.5 rounded-xl bg-white border border-[#EFE2D5] text-sm focus:outline-none focus:border-[#D2622A]"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4">
            <label className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-[#EFE2D5] text-xs font-medium text-[#7A4A22] cursor-pointer hover:border-[#D2622A]">
              <Camera className="w-4 h-4 text-[#D2622A]" />
              <span>Upload Photo (Optional)</span>
              <input
                type="file"
                accept="image/*"
                onChange={handlePhotoUpload}
                className="sr-only"
              />
            </label>

            {photoPreview && (
              <img
                src={photoPreview}
                alt="Uploaded review preview"
                className="w-12 h-12 rounded-xl object-cover border border-[#EFE2D5]"
              />
            )}

            <button
              type="submit"
              className="ml-auto px-6 py-2.5 rounded-full bg-[#D2622A] hover:bg-[#B64F1D] text-white text-sm font-medium min-h-[44px]"
            >
              Submit Review
            </button>
          </div>
        </form>
      )}

      {/* Review List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-4">
        {allProductReviews.map((rev) => (
          <article
            key={rev.id}
            className="rounded-2xl border border-[#EFE2D5] p-4 sm:p-5 bg-white sm:bg-[#FDF3EA]/40 shadow-card sm:shadow-none space-y-2.5 sm:space-y-3"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`w-3.5 h-3.5 ${
                      i < rev.rating ? 'fill-[#E8A317] text-[#E8A317]' : 'text-[#EFE2D5]'
                    }`}
                  />
                ))}
              </div>
              <span className="text-[11px] text-[#7A4A22]/70">{rev.date}</span>
            </div>

            <h3 className="font-serif text-base text-[#1C1C1C]">{rev.title}</h3>
            <p className="text-xs text-[#7A4A22] leading-relaxed">{rev.comment}</p>

            {rev.photo && (
              <img
                src={rev.photo}
                alt={`Review by ${rev.customerName}`}
                className="w-16 h-20 rounded-xl object-cover object-top border border-[#EFE2D5]"
              />
            )}

            <div className="flex items-center justify-between pt-2 border-t border-[#EFE2D5]/70 text-xs">
              <span className="font-semibold text-[#1C1C1C]">
                {rev.customerName}
                {rev.city ? ` • ${rev.city}` : ''}
              </span>
              {rev.verified && (
                <span className="inline-flex items-center gap-1 text-[11px] text-[#2E9E5B] font-medium">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Verified Buyer
                </span>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
