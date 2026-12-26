import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Clock, Instagram, MapPin, Phone, Truck, X } from 'lucide-react';
import { ANNOUNCEMENTS } from '../../data/banners';
import { BRAND_CONFIG } from '../../styles/designTokens';

const ICON_MAP = {
  map: MapPin,
  instagram: Instagram,
  truck: Truck,
  clock: Clock,
};

export default function AnnouncementBar() {
  const [index, setIndex] = useState(0);
  const [dismissed, setDismissed] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % ANNOUNCEMENTS.length);
    }, 4200);
    return () => clearInterval(timer);
  }, []);

  if (dismissed) return null;

  const current = ANNOUNCEMENTS[index];
  const MobileIcon = ICON_MAP[current.icon] || MapPin;

  const handleInstagramClick = (e) => {
    e.preventDefault();
    const scrollToGallery = () => {
      const el = document.getElementById('instagram-gallery');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    if (location.pathname === '/') {
      scrollToGallery();
    } else {
      navigate('/');
      setTimeout(scrollToGallery, 180);
    }
  };

  return (
    <div className="bg-[#4D2C12] text-[#FDF3EA] text-xs py-2 px-4 relative z-40 border-b border-[#7A4A22]/40">
      <div className="max-w-7xl mx-auto pr-7">
        {/* Desktop Utility Strip: Boutique Address | Rotating Highlight | Instagram & Support */}
        <div className="hidden lg:flex items-center justify-between gap-6">
          <Link
            to="/contact"
            className="inline-flex items-center gap-1.5 text-[#FDF3EA]/90 hover:text-[#F4C762] transition-colors shrink-0"
          >
            <MapPin className="w-3.5 h-3.5 text-[#E8A317] shrink-0" />
            <span className="tracking-wide">{BRAND_CONFIG.shortAddress}</span>
          </Link>

          <p className="font-normal tracking-wide text-center text-[#FDF3EA] truncate">
            {current.text}
          </p>

          <div className="flex items-center gap-4 shrink-0">
            <a
              href="#instagram-gallery"
              onClick={handleInstagramClick}
              className="inline-flex items-center gap-1.5 text-[#FDF3EA]/90 hover:text-[#F4C762] transition-colors"
            >
              <Instagram className="w-3.5 h-3.5 text-[#E8A317]" />
              <span>{BRAND_CONFIG.instagramHandle}</span>
            </a>

            <span className="h-3 w-[1px] bg-[#FDF3EA]/20" aria-hidden="true" />

            <a
              href={`https://wa.me/${BRAND_CONFIG.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[#FDF3EA]/90 hover:text-[#F4C762] transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#E8A317]" />
              <span>{BRAND_CONFIG.displayPhone}</span>
            </a>
          </div>
        </div>

        {/* Mobile / Tablet Compact Strip */}
        <div className="flex lg:hidden items-center justify-center gap-2 text-center">
          <MobileIcon className="w-3.5 h-3.5 text-[#E8A317] shrink-0" />
          {current.action === 'instagram' ? (
            <a
              href="#instagram-gallery"
              onClick={handleInstagramClick}
              className="font-normal tracking-wide truncate hover:text-[#F4C762] transition-colors"
            >
              {current.text}
            </a>
          ) : current.href ? (
            <a
              href={current.href}
              target="_blank"
              rel="noopener noreferrer"
              className="font-normal tracking-wide truncate hover:text-[#F4C762] transition-colors"
            >
              {current.text}
            </a>
          ) : (
            <Link
              to={current.to || '/contact'}
              className="font-normal tracking-wide truncate hover:text-[#F4C762] transition-colors"
            >
              {current.text}
            </Link>
          )}
        </div>

        <button
          type="button"
          onClick={() => setDismissed(true)}
          aria-label="Close announcement bar"
          className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-[#FDF3EA]/70 hover:text-white transition-colors"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
