import { useState } from 'react';
import {
  Save,
  Store,
  Globe,
  Sparkles,
  SlidersHorizontal,
  MessageCircle,
  Mail,
  MapPin,
} from 'lucide-react';
import { useAdmin } from '../../../context/AdminContext';
import { useToast } from '../../../context/ToastContext';
import AdminLayout from '../../../components/admin/AdminLayout';
import AdminSelect from '../../../components/admin/AdminSelect';

export default function AdminSettingsPage() {
  const { websiteSettings, setWebsiteSettings, logActivity } = useAdmin();
  const { showToast } = useToast();
  const [form, setForm] = useState(() => ({ ...websiteSettings }));

  const handleSave = (e) => {
    e.preventDefault();
    if (!form.businessName?.trim()) {
      return showToast('Business name is required.', 'error');
    }
    setWebsiteSettings(form);
    logActivity('Updated website & business settings', 'Settings', form.businessName);
    showToast('Website & business settings saved.', 'success');
  };

  return (
    <AdminLayout breadcrumb="Website Settings">
      <form onSubmit={handleSave} className="space-y-6">
        {/* Header Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-[#1C1C1C]">
              Website &amp; Business Settings
            </h1>
            <p className="text-xs sm:text-sm text-[#7A4A22]">
              Manage store identity, WhatsApp concierge number, regional preferences, checkout toggles, and SEO defaults.
            </p>
          </div>
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#D2622A] hover:bg-[#B64F1D] text-white text-xs sm:text-sm font-semibold min-h-[42px] transition-colors shrink-0 self-start sm:self-auto"
          >
            <Save className="w-4 h-4" /> Save Settings
          </button>
        </div>

        {/* 12-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Configuration Column */}
          <div className="lg:col-span-8 space-y-6">
            {/* A. Business Identity */}
            <section className="bg-white rounded-2xl border border-[#EAEAEA] p-5 space-y-4">
              <div className="flex items-center gap-2 pb-3 border-b border-[#F0EAE4]">
                <Store className="w-4 h-4 text-[#D2622A]" />
                <h2 className="text-base font-semibold text-[#1C1C1C]">
                  A. General &amp; Business Information
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-medium text-[#7A4A22] block mb-1">
                    Business Name *
                  </label>
                  <input
                    type="text"
                    value={form.businessName || ''}
                    onChange={(e) => setForm({ ...form, businessName: e.target.value })}
                    className="w-full h-10 px-3.5 rounded-xl bg-[#F7F7F7] border border-[#EAEAEA] text-sm focus:outline-none focus:bg-white focus:border-[#D2622A]"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-[#7A4A22] block mb-1">
                    Storefront Display Name
                  </label>
                  <input
                    type="text"
                    value={form.websiteName || form.businessName || ''}
                    onChange={(e) => setForm({ ...form, websiteName: e.target.value })}
                    className="w-full h-10 px-3.5 rounded-xl bg-[#F7F7F7] border border-[#EAEAEA] text-sm focus:outline-none focus:bg-white focus:border-[#D2622A]"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-[#7A4A22] block mb-1">
                    Support Email
                  </label>
                  <input
                    type="email"
                    value={form.email || ''}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full h-10 px-3.5 rounded-xl bg-[#F7F7F7] border border-[#EAEAEA] text-sm focus:outline-none focus:bg-white focus:border-[#D2622A]"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-[#7A4A22] block mb-1">
                    Customer Care Mobile
                  </label>
                  <input
                    type="text"
                    value={form.mobile || ''}
                    onChange={(e) => setForm({ ...form, mobile: e.target.value })}
                    placeholder="+91 98765 43210"
                    className="w-full h-10 px-3.5 rounded-xl bg-[#F7F7F7] border border-[#EAEAEA] text-sm focus:outline-none focus:bg-white focus:border-[#D2622A]"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-[#7A4A22] block mb-1">
                    Admin WhatsApp Number (Order Alerts)
                  </label>
                  <input
                    type="text"
                    value={form.whatsapp || ''}
                    onChange={(e) => setForm({ ...form, whatsapp: e.target.value })}
                    placeholder="918428479218"
                    className="w-full h-10 px-3.5 rounded-xl bg-[#F7F7F7] border border-[#EAEAEA] text-sm font-mono focus:outline-none focus:bg-white focus:border-[#D2622A]"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-[#7A4A22] block mb-1">
                    Storefront Language
                  </label>
                  <AdminSelect
                    value={form.language || 'English'}
                    onChange={(val) => setForm({ ...form, language: val })}
                    options={[
                      'English',
                      'English (Tamil & Malayalam Ready)',
                      'English & Hindi',
                    ]}
                    ariaLabel="Storefront language"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="text-xs font-medium text-[#7A4A22] block mb-1">
                    Business Address
                  </label>
                  <input
                    type="text"
                    value={form.address || ''}
                    onChange={(e) => setForm({ ...form, address: e.target.value })}
                    className="w-full h-10 px-3.5 rounded-xl bg-[#F7F7F7] border border-[#EAEAEA] text-sm focus:outline-none focus:bg-white focus:border-[#D2622A]"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="text-xs font-medium text-[#7A4A22] block mb-1">
                    Brand Description / Tagline
                  </label>
                  <textarea
                    rows={2}
                    value={form.websiteDescription || ''}
                    onChange={(e) => setForm({ ...form, websiteDescription: e.target.value })}
                    className="w-full p-3 rounded-xl bg-[#F7F7F7] border border-[#EAEAEA] text-sm focus:outline-none focus:bg-white focus:border-[#D2622A]"
                  />
                </div>
              </div>
            </section>

            {/* B. Localization, Announcement & SEO */}
            <section className="bg-white rounded-2xl border border-[#EAEAEA] p-5 space-y-4">
              <div className="flex items-center gap-2 pb-3 border-b border-[#F0EAE4]">
                <Globe className="w-4 h-4 text-[#D2622A]" />
                <h2 className="text-base font-semibold text-[#1C1C1C]">
                  B. Regional Settings &amp; Storefront SEO
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-medium text-[#7A4A22] block mb-1">
                    Store Currency
                  </label>
                  <AdminSelect
                    value={form.currency || 'INR (₹)'}
                    onChange={(val) => setForm({ ...form, currency: val })}
                    options={['INR (₹)', 'USD ($)', 'AED (د.إ)']}
                    ariaLabel="Store currency"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-[#7A4A22] block mb-1">
                    Timezone
                  </label>
                  <AdminSelect
                    value={form.timezone || 'Asia/Kolkata (IST)'}
                    onChange={(val) => setForm({ ...form, timezone: val })}
                    options={['Asia/Kolkata (IST)', 'Asia/Dubai (GST)', 'UTC']}
                    ariaLabel="Timezone"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-medium text-[#7A4A22] block mb-1">
                  Top Announcement Bar Copy
                </label>
                <input
                  type="text"
                  value={form.announcementText || ''}
                  onChange={(e) => setForm({ ...form, announcementText: e.target.value })}
                  className="w-full h-10 px-3.5 rounded-xl bg-[#F7F7F7] border border-[#EAEAEA] text-sm focus:outline-none focus:bg-white focus:border-[#D2622A]"
                />
              </div>

              <div>
                <label className="text-xs font-medium text-[#7A4A22] block mb-1">
                  Default SEO Title
                </label>
                <input
                  type="text"
                  value={form.seoTitle || ''}
                  onChange={(e) => setForm({ ...form, seoTitle: e.target.value })}
                  className="w-full h-10 px-3.5 rounded-xl bg-[#F7F7F7] border border-[#EAEAEA] text-sm focus:outline-none focus:bg-white focus:border-[#D2622A]"
                />
              </div>

              <div>
                <label className="text-xs font-medium text-[#7A4A22] block mb-1">
                  Default Meta Description
                </label>
                <textarea
                  rows={2}
                  value={form.seoDescription || ''}
                  onChange={(e) => setForm({ ...form, seoDescription: e.target.value })}
                  className="w-full p-3 rounded-xl bg-[#F7F7F7] border border-[#EAEAEA] text-sm focus:outline-none focus:bg-white focus:border-[#D2622A]"
                />
              </div>
            </section>
          </div>

          {/* Right Live Preview & Feature Toggles Column */}
          <div className="lg:col-span-4 space-y-6">
            {/* C. Checkout & Notification Toggles */}
            <section className="bg-white rounded-2xl border border-[#EAEAEA] p-5 space-y-3">
              <div className="flex items-center gap-2 pb-2 border-b border-[#F0EAE4]">
                <SlidersHorizontal className="w-4 h-4 text-[#D2622A]" />
                <h2 className="text-base font-semibold text-[#1C1C1C]">
                  C. Checkout &amp; Alerts
                </h2>
              </div>

              {[
                {
                  key: 'codEnabled',
                  label: 'Enable Cash on Delivery (COD)',
                  hint: 'Offer doorstep cash payment at checkout',
                },
                {
                  key: 'onlinePayEnabled',
                  label: 'Enable Online Payments',
                  hint: 'Accept UPI, cards & netbanking orders',
                },
                {
                  key: 'notifyNewOrders',
                  label: 'WhatsApp Alert on New Orders',
                  hint: 'Send customer order summary to admin WhatsApp',
                },
                {
                  key: 'notifyLowStock',
                  label: 'Low Stock Alerts',
                  hint: 'Highlight SKUs below threshold in dashboard',
                },
              ].map((toggle) => (
                <label
                  key={toggle.key}
                  className="flex items-start justify-between gap-3 p-3 rounded-xl bg-[#F7F7F7] hover:bg-[#FDF3EA]/60 border border-[#EAEAEA] cursor-pointer transition-colors"
                >
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-[#1C1C1C]">{toggle.label}</p>
                    <p className="text-[11px] text-[#7A4A22] mt-0.5">{toggle.hint}</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={Boolean(form[toggle.key])}
                    onChange={(e) => setForm({ ...form, [toggle.key]: e.target.checked })}
                    className="w-4 h-4 mt-0.5 accent-[#D2622A] shrink-0"
                  />
                </label>
              ))}
            </section>

            {/* D. Live Storefront Preview */}
            <section className="bg-white rounded-2xl border border-[#EAEAEA] p-5 space-y-4">
              <div className="flex items-center gap-2 pb-2 border-b border-[#F0EAE4]">
                <Sparkles className="w-4 h-4 text-[#D2622A]" />
                <h2 className="text-base font-semibold text-[#1C1C1C]">
                  Storefront Live Preview
                </h2>
              </div>

              <div className="space-y-1.5">
                <p className="text-[11px] font-medium text-[#7A4A22]">Announcement Bar</p>
                <div className="rounded-xl bg-[#241811] text-[#FDF3EA] px-3 py-2 text-[11px] font-medium text-center">
                  {form.announcementText || 'Announcement preview'}
                </div>
              </div>

              <div className="rounded-xl bg-[#FDF3EA]/60 border border-[#EFE2D5] p-3.5 space-y-1">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-[#D2622A]">
                  Search Engine Snippet
                </p>
                <p className="text-xs font-semibold text-[#1a0dab] truncate">
                  {form.seoTitle || form.businessName}
                </p>
                <p className="text-[11px] text-emerald-700 font-mono">
                  fathimaladiscollection.com
                </p>
                <p className="text-[11px] text-[#7A4A22] line-clamp-2 leading-relaxed">
                  {form.seoDescription || form.websiteDescription}
                </p>
              </div>

              <div className="rounded-xl bg-[#F7F7F7] border border-[#EAEAEA] p-3.5 space-y-2 text-[11px] text-[#7A4A22]">
                <div className="flex items-center gap-2">
                  <MessageCircle className="w-3.5 h-3.5 text-[#2E9E5B] shrink-0" />
                  <span className="truncate font-mono text-[#1C1C1C]">+{form.whatsapp}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-[#D2622A] shrink-0" />
                  <span className="truncate">{form.email}</span>
                </div>
                <div className="flex items-start gap-2">
                  <MapPin className="w-3.5 h-3.5 text-[#D2622A] shrink-0 mt-0.5" />
                  <span className="line-clamp-2">{form.address}</span>
                </div>
              </div>
            </section>
          </div>
        </div>
      </form>
    </AdminLayout>
  );
}
