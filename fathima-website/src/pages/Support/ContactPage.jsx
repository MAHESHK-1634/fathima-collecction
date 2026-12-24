import { useState } from 'react';
import { Phone, Mail, MapPin, MessageCircle, Send, CheckCircle2 } from 'lucide-react';
import { BRAND_CONFIG } from '../../styles/designTokens';
import { useToast } from '../../context/ToastContext';
import { isValidEmail, isValidIndianMobile } from '../../utils/validators';
import Breadcrumbs from '../../components/common/Breadcrumbs';

export default function ContactPage() {
  const { showToast } = useToast();
  const [form, setForm] = useState({
    name: '',
    email: '',
    mobile: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const next = {};
    if (!form.name.trim()) next.name = 'Name is required';
    if (!isValidEmail(form.email)) next.email = 'Enter a valid email address';
    if (!isValidIndianMobile(form.mobile)) next.mobile = 'Enter a valid 10-digit Indian mobile';
    if (!form.subject.trim()) next.subject = 'Subject is required';
    if (form.message.trim().length < 10) next.message = 'Please enter at least 10 characters';
    setErrors(next);
    if (Object.keys(next).length > 0) {
      showToast('Please correct the highlighted fields.', 'error');
      return;
    }
    setSubmitted(true);
    setForm({ name: '', email: '', mobile: '', subject: '', message: '' });
    showToast('Enquiry submitted! (Frontend demo preview)', 'success');
  };

  return (
    <div className="py-3.5 sm:py-10">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 space-y-4 sm:space-y-8">
        <Breadcrumbs items={[{ label: 'Contact Us' }]} />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-8 items-start">
          {/* Contact Information Placeholders */}
          <div className="lg:col-span-5 bg-white rounded-[22px] sm:rounded-[24px] border border-[#EFE2D5] p-4 sm:p-8 shadow-soft space-y-6">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D2622A]">
                Customer Concierge
              </span>
              <h1 className="font-serif text-3xl sm:text-4xl text-[#1C1C1C] mt-1">Contact Us</h1>
              <p className="text-xs sm:text-sm text-[#7A4A22] mt-2 leading-relaxed">
                Questions about sizing, saree draping, or an existing order? Reach out to our team
                using the placeholder details below.
              </p>
            </div>

            <div className="space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-[#D2622A] mt-1 shrink-0" />
                <div>
                  <p className="font-semibold text-[#1C1C1C]">Phone (Placeholder)</p>
                  <p className="text-xs text-[#7A4A22]">+91 00000 00000 ({BRAND_CONFIG.supportHours})</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-[#D2622A] mt-1 shrink-0" />
                <div>
                  <p className="font-semibold text-[#1C1C1C]">Email (Placeholder)</p>
                  <p className="text-xs text-[#7A4A22]">{BRAND_CONFIG.supportEmail}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#D2622A] mt-1 shrink-0" />
                <div>
                  <p className="font-semibold text-[#1C1C1C]">Boutique Address (Placeholder)</p>
                  <p className="text-xs text-[#7A4A22]">
                    123 Fashion Promenade, Heritage Square, Sample City, India — 682001
                  </p>
                </div>
              </div>
            </div>

            <a
              href={`https://wa.me/${BRAND_CONFIG.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-full bg-[#25D366] hover:bg-[#1FB858] text-white text-xs sm:text-sm font-semibold min-h-[44px]"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>

          {/* Customer Enquiry Form */}
          <div className="lg:col-span-7 bg-white rounded-[22px] sm:rounded-[24px] border border-[#EFE2D5] p-4 sm:p-8 shadow-soft space-y-5">
            <h2 className="font-serif text-2xl text-[#1C1C1C]">Send an Enquiry</h2>

            {submitted && (
              <div className="p-4 rounded-2xl bg-[#2E9E5B]/10 border border-[#2E9E5B]/30 flex items-center gap-2.5 text-xs sm:text-sm text-[#2E9E5B]">
                <CheckCircle2 className="w-5 h-5 shrink-0" />
                <span>
                  Thank you! Your enquiry has been recorded in this frontend preview.
                </span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-medium text-[#7A4A22] block mb-1">Name *</label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Your full name"
                    className="w-full h-11 px-4 rounded-xl bg-[#FDF3EA] border border-[#EFE2D5] text-sm focus:outline-none focus:border-[#D2622A]"
                  />
                  {errors.name && <p className="text-[11px] text-[#D64545] mt-1">{errors.name}</p>}
                </div>

                <div>
                  <label className="text-xs font-medium text-[#7A4A22] block mb-1">
                    Mobile Number *
                  </label>
                  <input
                    type="tel"
                    maxLength={10}
                    value={form.mobile}
                    onChange={(e) =>
                      setForm({ ...form, mobile: e.target.value.replace(/\D/g, '') })
                    }
                    placeholder="10-digit Indian mobile"
                    className="w-full h-11 px-4 rounded-xl bg-[#FDF3EA] border border-[#EFE2D5] text-sm focus:outline-none focus:border-[#D2622A]"
                  />
                  {errors.mobile && (
                    <p className="text-[11px] text-[#D64545] mt-1">{errors.mobile}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-medium text-[#7A4A22] block mb-1">Email *</label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@example.com"
                    className="w-full h-11 px-4 rounded-xl bg-[#FDF3EA] border border-[#EFE2D5] text-sm focus:outline-none focus:border-[#D2622A]"
                  />
                  {errors.email && (
                    <p className="text-[11px] text-[#D64545] mt-1">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label className="text-xs font-medium text-[#7A4A22] block mb-1">Subject *</label>
                  <input
                    type="text"
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    placeholder="Sizing / Order / Styling"
                    className="w-full h-11 px-4 rounded-xl bg-[#FDF3EA] border border-[#EFE2D5] text-sm focus:outline-none focus:border-[#D2622A]"
                  />
                  {errors.subject && (
                    <p className="text-[11px] text-[#D64545] mt-1">{errors.subject}</p>
                  )}
                </div>
              </div>

              <div>
                <label className="text-xs font-medium text-[#7A4A22] block mb-1">Message *</label>
                <textarea
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="How can we assist you?"
                  className="w-full p-4 rounded-xl bg-[#FDF3EA] border border-[#EFE2D5] text-sm focus:outline-none focus:border-[#D2622A]"
                />
                {errors.message && (
                  <p className="text-[11px] text-[#D64545] mt-1">{errors.message}</p>
                )}
              </div>

              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full bg-[#D2622A] hover:bg-[#B64F1D] text-white text-sm font-medium min-h-[46px]"
              >
                <Send className="w-4 h-4" />
                <span>Submit Enquiry</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
