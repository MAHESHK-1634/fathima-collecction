import { useState } from 'react';
import { Save, Truck } from 'lucide-react';
import { useAdmin } from '../../../context/AdminContext';
import { useToast } from '../../../context/ToastContext';
import AdminLayout from '../../../components/admin/AdminLayout';

export default function AdminShippingPage() {
  const { shippingConfig, setShippingConfig, logActivity } = useAdmin();
  const { showToast } = useToast();
  const [form, setForm] = useState(shippingConfig);

  const handleSave = (e) => {
    e.preventDefault();
    setShippingConfig(form);
    logActivity('Updated shipping charges & thresholds', 'Shipping', `Free ₹${form.freeShippingThreshold}+`);
    showToast('Shipping settings saved', 'success');
  };

  return (
    <AdminLayout breadcrumb="Shipping Charges">
      <form onSubmit={handleSave} className="space-y-6 max-w-4xl">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-[#1C1C1C]">
            Shipping Charge & Zone Configuration
          </h1>
          <p className="text-xs sm:text-sm text-[#7A4A22]">
            Configure base shipping rates, free shipping thresholds, and Indian regional zones.
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-[#EAEAEA] p-5 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-medium text-[#7A4A22] block mb-1">
                Base Shipping Charge (₹)
              </label>
              <input
                type="number"
                value={form.baseCharge}
                onChange={(e) => setForm({ ...form, baseCharge: Number(e.target.value) })}
                className="w-full h-10 px-3 rounded-xl bg-[#F7F7F7] border border-[#EAEAEA] text-sm"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-[#7A4A22] block mb-1">
                Free Shipping Threshold (₹)
              </label>
              <input
                type="number"
                value={form.freeShippingThreshold}
                onChange={(e) =>
                  setForm({ ...form, freeShippingThreshold: Number(e.target.value) })
                }
                className="w-full h-10 px-3 rounded-xl bg-[#F7F7F7] border border-[#EAEAEA] text-sm"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-[#7A4A22] block mb-1">
                COD Fee Placeholder (₹)
              </label>
              <input
                type="number"
                value={form.codFee}
                onChange={(e) => setForm({ ...form, codFee: Number(e.target.value) })}
                className="w-full h-10 px-3 rounded-xl bg-[#F7F7F7] border border-[#EAEAEA] text-sm"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-[#7A4A22] block mb-1">
                Delivery Estimate Text
              </label>
              <input
                type="text"
                value={form.estimatedDays}
                onChange={(e) => setForm({ ...form, estimatedDays: e.target.value })}
                className="w-full h-10 px-3 rounded-xl bg-[#F7F7F7] border border-[#EAEAEA] text-sm"
              />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-[#EAEAEA] p-5 space-y-3">
          <h2 className="text-base font-semibold text-[#1C1C1C] flex items-center gap-2">
            <Truck className="w-4 h-4 text-[#D2622A]" /> Indian Shipping Zones
          </h2>
          {form.zones.map((z, idx) => (
            <div
              key={z.id}
              className="p-3.5 rounded-xl bg-[#F7F7F7] grid grid-cols-1 sm:grid-cols-3 gap-3 items-center"
            >
              <span className="text-xs font-semibold text-[#1C1C1C]">{z.name}</span>
              <input
                type="number"
                value={z.fee}
                onChange={(e) => {
                  const next = [...form.zones];
                  next[idx] = { ...z, fee: Number(e.target.value) };
                  setForm({ ...form, zones: next });
                }}
                className="h-9 px-3 rounded-lg bg-white border border-[#EAEAEA] text-xs"
              />
              <span className="text-xs text-[#7A4A22]">Est: {z.days}</span>
            </div>
          ))}
        </div>

        <button
          type="submit"
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#D2622A] text-white text-xs sm:text-sm font-semibold"
        >
          <Save className="w-4 h-4" /> Save Shipping Settings
        </button>
      </form>
    </AdminLayout>
  );
}
