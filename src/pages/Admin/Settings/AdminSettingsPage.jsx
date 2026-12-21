import { useState } from 'react';
import { Save } from 'lucide-react';
import { useAdmin } from '../../../context/AdminContext';
import { useToast } from '../../../context/ToastContext';
import AdminLayout from '../../../components/admin/AdminLayout';

export default function AdminSettingsPage() {
  const { websiteSettings, setWebsiteSettings, logActivity } = useAdmin();
  const { showToast } = useToast();
  const [form, setForm] = useState(websiteSettings);

  const handleSave = (e) => {
    e.preventDefault();
    setWebsiteSettings(form);
    logActivity('Updated website & business settings', 'Settings', form.businessName);
    showToast('Website settings saved', 'success');
  };

  return (
    <AdminLayout breadcrumb="Website Settings">
      <form onSubmit={handleSave} className="space-y-6 max-w-4xl">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-[#1C1C1C]">
            Website & Business Settings
          </h1>
          <p className="text-xs sm:text-sm text-[#7A4A22]">
            Manage store identity, WhatsApp concierge number, announcement bar, and SEO defaults.
          </p>
        </div>

        <section className="bg-white rounded-2xl border border-[#EAEAEA] p-5 space-y-4">
          <h2 className="text-base font-semibold text-[#1C1C1C]">General & Business Information</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-medium text-[#7A4A22] block mb-1">Business Name</label>
              <input
                type="text"
                value={form.businessName}
                onChange={(e) => setForm({ ...form, businessName: e.target.value })}
                className="w-full h-10 px-3 rounded-xl bg-[#F7F7F7] border border-[#EAEAEA] text-sm"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-[#7A4A22] block mb-1">Currency & Timezone</label>
              <input
                type="text"
                value={`${form.currency} • ${form.timezone}`}
                readOnly
                className="w-full h-10 px-3 rounded-xl bg-[#F7F7F7] border border-[#EAEAEA] text-sm text-[#7A4A22]"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-[#7A4A22] block mb-1">Business Email</label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full h-10 px-3 rounded-xl bg-[#F7F7F7] border border-[#EAEAEA] text-sm"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-[#7A4A22] block mb-1">
                Admin WhatsApp Number (for order alerts)
              </label>
              <input
                type="text"
                value={form.whatsapp}
                onChange={(e) => setForm({ ...form, whatsapp: e.target.value })}
                className="w-full h-10 px-3 rounded-xl bg-[#F7F7F7] border border-[#EAEAEA] text-sm"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="text-xs font-medium text-[#7A4A22] block mb-1">
                Business Address
              </label>
              <input
                type="text"
                value={form.address}
                onChange={(e) => setForm({ ...form, address: e.target.value })}
                className="w-full h-10 px-3 rounded-xl bg-[#F7F7F7] border border-[#EAEAEA] text-sm"
              />
            </div>
          </div>
        </section>

        <section className="bg-white rounded-2xl border border-[#EAEAEA] p-5 space-y-4">
          <h2 className="text-base font-semibold text-[#1C1C1C]">Storefront & SEO Settings</h2>
          <div>
            <label className="text-xs font-medium text-[#7A4A22] block mb-1">
              Announcement Bar Copy
            </label>
            <input
              type="text"
              value={form.announcementText}
              onChange={(e) => setForm({ ...form, announcementText: e.target.value })}
              className="w-full h-10 px-3 rounded-xl bg-[#F7F7F7] border border-[#EAEAEA] text-sm"
            />
          </div>
          <div>
            <label className="text-xs font-medium text-[#7A4A22] block mb-1">Default SEO Title</label>
            <input
              type="text"
              value={form.seoTitle}
              onChange={(e) => setForm({ ...form, seoTitle: e.target.value })}
              className="w-full h-10 px-3 rounded-xl bg-[#F7F7F7] border border-[#EAEAEA] text-sm"
            />
          </div>
          <div className="flex flex-wrap gap-4 pt-1">
            {[
              { key: 'codEnabled', label: 'Enable Cash on Delivery (COD)' },
              { key: 'onlinePayEnabled', label: 'Enable Online Payment Placeholder' },
              { key: 'notifyNewOrders', label: 'WhatsApp / Admin Alert on New Orders' },
              { key: 'notifyLowStock', label: 'Low Stock Alerts' },
            ].map((toggle) => (
              <label key={toggle.key} className="flex items-center gap-2 text-xs font-medium cursor-pointer">
                <input
                  type="checkbox"
                  checked={Boolean(form[toggle.key])}
                  onChange={(e) => setForm({ ...form, [toggle.key]: e.target.checked })}
                  className="w-4 h-4 text-[#D2622A]"
                />
                <span>{toggle.label}</span>
              </label>
            ))}
          </div>
        </section>

        <button
          type="submit"
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#D2622A] text-white text-xs sm:text-sm font-semibold"
        >
          <Save className="w-4 h-4" /> Save Settings
        </button>
      </form>
    </AdminLayout>
  );
}
