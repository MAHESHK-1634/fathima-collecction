import { Link } from 'react-router-dom';
import { Star, CheckCircle2 } from 'lucide-react';
import { REVIEWS } from '../../data/reviews';

export default function CustomerReviewsSection() {
  return (
    <section
      aria-label="Customer reviews"
      className="py-6 sm:py-14 bg-[#F6DCC6]/40 border-y border-[#EFE2D5]"
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="text-center max-w-xl mx-auto mb-5 sm:mb-9">
          <span className="font-script text-2xl text-[#D2622A] block">
            Loved Across India
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#1C1C1C] mt-1">
            Voices of Grace
          </h2>
          <p className="text-xs sm:text-sm text-[#7A4A22] mt-2">
            Rated 4.9 / 5 by 2,500+ women celebrating weddings, festivals, and everyday moments
            in Fathima Ladis Collection.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {REVIEWS.map((review) => (
            <article
              key={review.id}
              className="bg-white rounded-[20px] border border-[#EFE2D5] p-5 shadow-card flex flex-col justify-between gap-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-0.5" aria-label={`${review.rating} out of 5 stars`}>
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`w-3.5 h-3.5 ${
                          i < review.rating
                            ? 'fill-[#E8A317] text-[#E8A317]'
                            : 'text-[#EFE2D5]'
                        }`}
                      />
                    ))}
                  </div>
                  {review.verified && (
                    <span className="inline-flex items-center gap-1 text-[10.5px] font-medium text-[#2E9E5B]">
                      <CheckCircle2 className="w-3 h-3" /> Verified Buyer
                    </span>
                  )}
                </div>

                <h3 className="font-serif text-base font-medium text-[#1C1C1C]">
                  “{review.title}”
                </h3>
                <p className="text-xs text-[#7A4A22]/90 leading-relaxed line-clamp-4">
                  {review.comment}
                </p>
              </div>

              <div className="pt-3 border-t border-[#EFE2D5] flex items-center gap-3">
                <img
                  src={review.avatar}
                  alt={review.customerName}
                  loading="lazy"
                  className="w-10 h-10 rounded-full object-cover object-top border border-[#EFE2D5]"
                />
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-[#1C1C1C] truncate">
                    {review.customerName}
                  </p>
                  <p className="text-[11px] text-[#7A4A22]/75 truncate">{review.city}</p>
                  <Link
                    to={`/product/${review.productSlug}`}
                    className="text-[11px] text-[#D2622A] hover:underline truncate block mt-0.5"
                  >
                    {review.productName}
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
