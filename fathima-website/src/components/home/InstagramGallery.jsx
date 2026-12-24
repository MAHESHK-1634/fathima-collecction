import { Link } from 'react-router-dom';
import { Instagram, Heart } from 'lucide-react';
import { INSTAGRAM_GALLERY } from '../../data/reviews';

export default function InstagramGallery() {
  return (
    <section
      id="instagram-gallery"
      aria-label="Instagram lookbook gallery"
      className="py-6 sm:py-14 bg-white border-y border-[#EFE2D5]"
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 sm:gap-3 mb-4 sm:mb-7">
          <div>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D2622A] mb-1.5">
              <Instagram className="w-3.5 h-3.5" /> @fathimaladis
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-normal text-[#1C1C1C]">
              Styled on Instagram
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#7A4A22]/85">
            Tap any look to shop the featured outfit directly.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5 sm:gap-4">
          {INSTAGRAM_GALLERY.map((post) => (
            <Link
              key={post.id}
              to={post.link}
              className="group relative rounded-[18px] overflow-hidden aspect-square bg-[#F6DCC6]"
            >
              <img
                src={post.image}
                alt={post.caption}
                loading="lazy"
                className={`w-full h-full object-cover ${
                  post.imagePosition || 'object-top'
                } group-hover:scale-110 transition-transform duration-500`}
              />
              <div className="absolute inset-0 bg-[#1C1C1C]/45 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center p-3 text-center text-white">
                <span className="inline-flex items-center gap-1 text-xs font-semibold mb-1">
                  <Heart className="w-3.5 h-3.5 fill-white" /> {post.likes}
                </span>
                <p className="text-[11px] leading-snug line-clamp-2">{post.caption}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
