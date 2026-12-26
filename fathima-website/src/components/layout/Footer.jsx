import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Instagram, MessageCircle, ShieldCheck } from 'lucide-react';
import { BRAND_CONFIG } from '../../styles/designTokens';
import BrandLogo from '../common/BrandLogo';
import { useToast } from '../../context/ToastContext';
import { isValidEmail } from '../../utils/validators';

export default function Footer() {
  const [email, setEmail] = useState('');
  const { showToast } = useToast();

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!isValidEmail(email)) {
      showToast('Please enter a valid email address.', 'error');
      return;
    }
    showToast('Welcome to Fathima Ladis Collection! Thank you for joining our inner circle.', 'success');
    setEmail('');
  };

  return (
    <footer className="bg-[#1C1C1C] text-[#FDF3EA] pt-14 pb-24 lg:pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" className="inline-block">
              <BrandLogo
                variant="full"
                theme="dark"
                imgClassName="h-24 sm:h-28 w-auto"
              />
            </Link>
            <p className="text-sm text-[#FDF3EA]/70 leading-relaxed max-w-xs">
              Premium Indian women’s fashion crafted for modern celebrations. Elevating your
              everyday and festive wardrobe with timeless grace.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href={`https://wa.me/${BRAND_CONFIG.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp support"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#25D366] text-white flex items-center justify-center transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
              <a
                href="#instagram-gallery"
                aria-label="Fathima Instagram Gallery"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#D2622A] text-white flex items-center justify-center transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Shop Links */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold text-white tracking-wide mb-4">Shop</h3>
            <ul className="space-y-2.5 text-sm text-[#FDF3EA]/70">
              <li>
                <Link to="/products?filter=new" className="hover:text-[#F4C762] transition-colors">
                  New Arrivals
                </Link>
              </li>
              <li>
                <Link to="/category/sarees" className="hover:text-[#F4C762] transition-colors">
                  Silk Sarees
                </Link>
              </li>
              <li>
                <Link to="/category/dresses" className="hover:text-[#F4C762] transition-colors">
                  Festive Dresses
                </Link>
              </li>
              <li>
                <Link to="/category/co-ords" className="hover:text-[#F4C762] transition-colors">
                  Co-ord Sets
                </Link>
              </li>
              <li>
                <Link to="/products?filter=sale" className="hover:text-[#F4C762] transition-colors">
                  Seasonal Sale
                </Link>
              </li>
            </ul>
          </div>

          {/* Company & Support Links */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold text-white tracking-wide mb-4">
              Company & Care
            </h3>
            <ul className="space-y-2.5 text-sm text-[#FDF3EA]/70">
              <li>
                <Link to="/about" className="hover:text-[#F4C762] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/size-guide" className="hover:text-[#F4C762] transition-colors">
                  Size Guide
                </Link>
              </li>
              <li>
                <Link to="/shipping-policy" className="hover:text-[#F4C762] transition-colors">
                  Shipping Policy
                </Link>
              </li>
              <li>
                <Link to="/return-policy" className="hover:text-[#F4C762] transition-colors">
                  Return & Exchange Policy
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#F4C762] transition-colors">
                  Contact & FAQ
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-sm font-semibold text-white tracking-wide">Newsletter</h3>
            <p className="text-sm text-[#FDF3EA]/70 leading-relaxed">
              Subscribe to receive updates, festive previews, and exclusive offers.
            </p>
            <form onSubmit={handleSubscribe} className="flex items-center gap-2 pt-1">
              <label htmlFor="footer-newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="footer-newsletter-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email"
                className="flex-1 min-w-0 h-11 px-4 rounded-xl bg-white/10 border border-white/15 text-sm text-white placeholder:text-white/45 focus:outline-none focus:border-[#D2622A]"
              />
              <button
                type="submit"
                aria-label="Subscribe to newsletter"
                className="w-11 h-11 shrink-0 rounded-xl bg-[#D2622A] hover:bg-[#B64F1D] text-white flex items-center justify-center transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E8A317]"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
            <div className="flex items-center gap-2 text-xs text-[#FDF3EA]/60 pt-1">
              <ShieldCheck className="w-4 h-4 text-[#2E9E5B] shrink-0" />
              <span>COD & UPI Ready • Pan-India Delivery</span>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#FDF3EA]/55">
          <p>© {new Date().getFullYear()} Fathima Ladis Collection. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <Link to="/terms" className="hover:text-white transition-colors">
              Terms of Service
            </Link>
            <Link to="/privacy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <span className="text-[#F4C762]/80">INR (₹) • India</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
