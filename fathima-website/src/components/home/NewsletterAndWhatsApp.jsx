import { useState } from 'react';
import { ArrowRight, MessageCircle, Sparkles } from 'lucide-react';
import { BRAND_CONFIG } from '../../styles/designTokens';
import { useToast } from '../../context/ToastContext';
import { isValidEmail } from '../../utils/validators';

export default function NewsletterAndWhatsApp() {
  const [email, setEmail] = useState('');
  const { showToast } = useToast();

  const whatsappUrl = `https://wa.me/${BRAND_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    'Hello Fathima Ladis Collection, I would like personal styling and sizing guidance.'
  )}`;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isValidEmail(email)) {
      showToast('Please enter a valid email address.', 'error');
      return;
    }
    showToast('Welcome to the Fathima Inner Circle! You will hear first about new drops.', 'success');
    setEmail('');
  };

  return (
    <section aria-label="WhatsApp concierge and newsletter" className="py-6 sm:py-14">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6">
        {/* WhatsApp Support Banner */}
        <div className="lg:col-span-6 rounded-2xl sm:rounded-[24px] bg-[#4D2C12] text-[#FDF3EA] p-5 sm:p-8 flex flex-col justify-between gap-5 sm:gap-6 shadow-elevated relative overflow-hidden">
          <div
            aria-hidden="true"
            className="absolute -right-12 -bottom-12 w-48 h-48 rounded-full bg-[#25D366]/15 blur-2xl pointer-events-none"
          />
          <div className="space-y-3 relative z-10">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#25D366]/20 text-[#9CF3B9] text-[11px] font-semibold tracking-wider uppercase">
              <MessageCircle className="w-3.5 h-3.5" /> Personal Stylist Concierge
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-normal text-white leading-snug">
              Need Sizing Help or Custom Styling Advice?
            </h2>
            <p className="text-xs sm:text-sm text-[#FDF3EA]/80 leading-relaxed max-w-md">
              Chat directly with our stylists on WhatsApp for fabric details, blouse measurements,
              and quick festive order assistance ({BRAND_CONFIG.supportHours}).
            </p>
          </div>

          <div className="relative z-10">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-[#25D366] hover:bg-[#1FB858] text-white text-xs sm:text-sm font-semibold shadow-sm transition-colors min-h-[44px]"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>

        {/* Newsletter Subscription Card */}
        <div className="lg:col-span-6 rounded-[24px] bg-[#F6DCC6] border border-[#EFE2D5] p-6 sm:p-8 flex flex-col justify-between gap-6 shadow-soft">
          <div className="space-y-3">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D2622A]">
              <Sparkles className="w-3.5 h-3.5 text-[#E8A317]" /> The Fathima Inner Circle
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-normal text-[#1C1C1C] leading-snug">
              Get Early Access to New Drops &amp; Festive Looks
            </h2>
            <p className="text-xs sm:text-sm text-[#7A4A22] leading-relaxed max-w-md">
              Join our list for new saree drops, festive lookbooks, and private seasonal offers.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
            <label htmlFor="home-newsletter-email" className="sr-only">
              Email address
            </label>
            <input
              id="home-newsletter-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              className="flex-1 h-12 px-4 rounded-full bg-white border border-[#EFE2D5] text-sm text-[#1C1C1C] placeholder:text-[#7A4A22]/55 focus:outline-none focus:border-[#D2622A]"
            />
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 px-6 h-12 rounded-full bg-[#D2622A] hover:bg-[#B64F1D] text-white text-xs sm:text-sm font-medium transition-colors shadow-sm shrink-0"
            >
              <span>Subscribe</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
