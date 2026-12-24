import { Link } from 'react-router-dom';
import { Camera } from 'lucide-react';
import { REVIEWS } from '../../data/reviews';

export default function CustomerPhotoGallery() {
  return (
    <section aria-label="Customer photo gallery" className="py-6 sm:py-14">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 sm:gap-3 mb-4 sm:mb-7">
          <div>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D2622A] mb-1.5">
              <Camera className="w-3.5 h-3.5" /> Real Customer Looks
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-normal text-[#1C1C1C]">
              Customer Photo Gallery
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#7A4A22]/85 max-w-sm">
            See how our community styles Fathima drapes and ensembles for weddings & festivities.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-5">
          {REVIEWS.map((item) => (
            <Link
              key={item.id}
              to={`/product/${item.productSlug}`}
              className="group relative rounded-[20px] overflow-hidden aspect-[4/5] bg-[#F6DCC6] border border-[#EFE2D5] shadow-card"
            >
              <img
                src={item.photo}
                alt={`${item.customerName} wearing ${item.productName}`}
                loading="lazy"
                className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1C1C1C]/85 via-[#1C1C1C]/35 to-transparent p-4">
                <p className="text-xs font-semibold text-white truncate">{item.customerName}</p>
                <p className="text-[11px] text-[#F6DCC6] truncate">{item.city}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
