import { useMemo, useState } from 'react';
import {
  Save,
  Truck,
  IndianRupee,
  Gift,
  MapPinned,
  Banknote,
  Plus,
  Trash2,
  Calculator,
  CheckCircle2,
} from 'lucide-react';
import { useAdmin } from '../../../context/AdminContext';
import { useToast } from '../../../context/ToastContext';
import { formatPrice } from '../../../utils/formatPrice';
import AdminLayout from '../../../components/admin/AdminLayout';
import DashboardStatCard from '../../../components/admin/DashboardStatCard';
import AdminSelect from '../../../components/admin/AdminSelect';

export default function AdminShippingPage() {
  const { shippingConfig, setShippingConfig, logActivity } = useAdmin();
  const { showToast } = useToast();

  const [form, setForm] = useState(() => ({
    ...shippingConfig,
    codEnabled: shippingConfig?.codEnabled !== false,
    zones: shippingConfig?.zones || [],
  }));
  const [previewCart, setPreviewCart] = useState(750);
  const [previewZoneId, setPreviewZoneId] = useState(
    shippingConfig?.zones?.[0]?.id || ''
  );

  const activeZone = useMemo(
    () =>
      (form.zones || []).find((z) => z.id === previewZoneId) ||
      form.zones?.[0] || {
        name: 'Standard Domestic',
        fee: form.baseCharge,
        days: form.estimatedDays,
      },
    [form.zones, previewZoneId, form.baseCharge, form.estimatedDays]
  );

  const isFreeShipping =
    Number(form.freeShippingThreshold) > 0 &&
    Number(previewCart) >= Number(form.freeShippingThreshold);
  const computedShipping = isFreeShipping
    ? 0
    : Number(activeZone?.fee ?? form.baseCharge ?? 0);
  const remainingForFree = Math.max(
    0,
    Number(form.freeShippingThreshold || 0) - Number(previewCart || 0)
  );

  const handleZoneChange = (idx, field, value) => {
    setForm((prev) => {
      const next = [...(prev.zones || [])];
      next[idx] = { ...next[idx], [field]: value };
      return { ...prev, zones: next };
    });
  };

  const handleAddZone = () => {
    const newId = `z-${Date.now().toString().slice(-4)}`;
    setForm((prev) => ({
      ...prev,
      zones: [
        ...(prev.zones || []),
        {
          id: newId,
          name: 'New Regional Zone',
          fee: Number(prev.baseCharge || 79),
          days: prev.estimatedDays || '3–5 days',
        },
      ],
    }));
    setPreviewZoneId(newId);
  };

  const handleRemoveZone = (idx) => {
    if ((form.zones || []).length <= 1) {
      return showToast('Keep at least one shipping zone.', 'error');
    }
    setForm((prev) => ({
      ...prev,
      zones: prev.zones.filter((_, i) => i !== idx),
    }));
  };

  const handleSave = (e) => {
    e.preventDefault();
    setShippingConfig(form);
    logActivity(
      'Updated shipping charges & zones',
      'Shipping',
      `Free ${formatPrice(form.freeShippingThreshold)}+`
    );
    showToast('Shipping settings saved successfully.', 'success');
  };

  return (
    <AdminLayout breadcrumb="Shipping Charges">
      <form onSubmit={handleSave} className="space-y-6">
        {/* Header Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-[#1C1C1C]">
              Shipping Charges &amp; Delivery Zones
            </h1>
            <p className="text-xs sm:text-sm text-[#7A4A22]">
              Configure flat shipping fees, free delivery thresholds, COD surcharges, and regional transit windows.
            </p>
          </div>
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#D2622A] hover:bg-[#B64F1D] text-white text-xs sm:text-sm font-semibold min-h-[42px] transition-colors shrink-0 self-start sm:self-auto"
          >
            <Save className="w-4 h-4" /> Save Shipping Settings
          </button>
        </div>

        {/* KPI Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <DashboardStatCard
            title="Base Shipping Rate"
            value={formatPrice(form.baseCharge || 0)}
            subtitle="Default domestic charge"
            icon={IndianRupee}
            accentClass="bg-[#FDF3EA] text-[#D2622A]"
          />
          <DashboardStatCard
            title="Free Shipping Above"
            value={formatPrice(form.freeShippingThreshold || 0)}
            subtitle="Order subtotal threshold"
            icon={Gift}
            accentClass="bg-emerald-50 text-[#2E9E5B]"
          />
          <DashboardStatCard
            title="Delivery Zones"
            value={(form.zones || []).length}
            subtitle="Active Indian shipping tiers"
            icon={MapPinned}
            accentClass="bg-indigo-50 text-indigo-700"
          />
          <DashboardStatCard
            title="Cash on Delivery"
            value={
              form.codEnabled
                ? Number(form.codFee) > 0
                  ? `+${formatPrice(form.codFee)}`
                  : 'Free COD'
                : 'Disabled'
            }
            subtitle={form.codEnabled ? 'Available at checkout' : 'Prepaid orders only'}
            icon={Banknote}
            accentClass="bg-amber-50 text-amber-700"
          />
        </div>

        {/* Main 12-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Configuration Column */}
          <div className="lg:col-span-8 space-y-6">
            {/* Storewide Rates */}
            <section className="bg-white rounded-2xl border border-[#EAEAEA] p-5 space-y-4">
              <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#F0EAE4]">
                <h2 className="text-base font-semibold text-[#1C1C1C]">
                  A. Storewide Rate &amp; Free Shipping Rules
                </h2>
                <span className="text-[11px] font-medium text-[#7A4A22]">
                  Applied across checkout
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-medium text-[#7A4A22] block mb-1">
                    Base Shipping Charge (₹)
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={form.baseCharge}
                    onChange={(e) => setForm({ ...form, baseCharge: Number(e.target.value) })}
                    className="w-full h-10 px-3.5 rounded-xl bg-[#F7F7F7] border border-[#EAEAEA] text-sm font-medium focus:outline-none focus:bg-white focus:border-[#D2622A]"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-[#7A4A22] block mb-1">
                    Free Shipping Threshold (₹)
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={form.freeShippingThreshold}
                    onChange={(e) =>
                      setForm({ ...form, freeShippingThreshold: Number(e.target.value) })
                    }
                    className="w-full h-10 px-3.5 rounded-xl bg-[#F7F7F7] border border-[#EAEAEA] text-sm font-medium focus:outline-none focus:bg-white focus:border-[#D2622A]"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-[#7A4A22] block mb-1">
                    Cash on Delivery Handling Fee (₹)
                  </label>
                  <input
                    type="number"
                    min="0"
                    disabled={!form.codEnabled}
                    value={form.codFee}
                    onChange={(e) => setForm({ ...form, codFee: Number(e.target.value) })}
                    className="w-full h-10 px-3.5 rounded-xl bg-[#F7F7F7] border border-[#EAEAEA] text-sm disabled:opacity-50 focus:outline-none focus:bg-white focus:border-[#D2622A]"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-[#7A4A22] block mb-1">
                    Standard Delivery Estimate
                  </label>
                  <input
                    type="text"
                    value={form.estimatedDays}
                    onChange={(e) => setForm({ ...form, estimatedDays: e.target.value })}
                    placeholder="3–5 business days"
                    className="w-full h-10 px-3.5 rounded-xl bg-[#F7F7F7] border border-[#EAEAEA] text-sm focus:outline-none focus:bg-white focus:border-[#D2622A]"
                  />
                </div>
              </div>

              <label className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-[#FDF3EA]/60 border border-[#EFE2D5] cursor-pointer">
                <div>
                  <p className="text-xs font-semibold text-[#1C1C1C]">
                    Enable Cash on Delivery (COD) Option
                  </p>
                  <p className="text-[11px] text-[#7A4A22]">
                    Allow shoppers to pay cash when the parcel arrives.
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={Boolean(form.codEnabled)}
                  onChange={(e) => setForm({ ...form, codEnabled: e.target.checked })}
                  className="w-4 h-4 accent-[#D2622A]"
                />
              </label>
            </section>

            {/* Regional Shipping Zones */}
            <section className="bg-white rounded-2xl border border-[#EAEAEA] p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#F0EAE4]">
                <h2 className="text-base font-semibold text-[#1C1C1C] flex items-center gap-2">
                  <Truck className="w-4 h-4 text-[#D2622A]" /> B. Indian Shipping Zones ({(form.zones || []).length})
                </h2>
                <button
                  type="button"
                  onClick={handleAddZone}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#FDF3EA] border border-[#D2622A]/25 text-[#D2622A] hover:bg-[#D2622A] hover:text-white text-xs font-semibold transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" /> Add Zone
                </button>
              </div>

              <div className="space-y-3">
                {(form.zones || []).map((z, idx) => (
                  <div
                    key={z.id}
                    className="p-4 rounded-xl bg-[#F7F7F7] border border-[#EAEAEA] grid grid-cols-1 sm:grid-cols-12 gap-3 items-end"
                  >
                    <div className="sm:col-span-6">
                      <label className="text-[11px] font-medium text-[#7A4A22] block mb-1">
                        Zone / Covered States
                      </label>
                      <input
                        type="text"
                        value={z.name}
                        onChange={(e) => handleZoneChange(idx, 'name', e.target.value)}
                        className="w-full h-9 px-3 rounded-lg bg-white border border-[#EAEAEA] text-xs font-medium text-[#1C1C1C]"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="text-[11px] font-medium text-[#7A4A22] block mb-1">
                        Fee (₹)
                      </label>
                      <input
                        type="number"
                        min="0"
                        value={z.fee}
                        onChange={(e) => handleZoneChange(idx, 'fee', Number(e.target.value))}
                        className="w-full h-9 px-3 rounded-lg bg-white border border-[#EAEAEA] text-xs font-semibold text-[#1C1C1C]"
                      />
                    </div>
                    <div className="sm:col-span-3">
                      <label className="text-[11px] font-medium text-[#7A4A22] block mb-1">
                        Transit Window
                      </label>
                      <input
                        type="text"
                        value={z.days}
                        onChange={(e) => handleZoneChange(idx, 'days', e.target.value)}
                        className="w-full h-9 px-3 rounded-lg bg-white border border-[#EAEAEA] text-xs text-[#7A4A22]"
                      />
                    </div>
                    <div className="sm:col-span-1 flex justify-end">
                      <button
                        type="button"
                        onClick={() => handleRemoveZone(idx)}
                        title="Remove shipping zone"
                        aria-label={`Remove ${z.name}`}
                        className="w-9 h-9 rounded-lg hover:bg-[#D64545]/10 text-[#D64545] flex items-center justify-center transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Right Live Checkout Preview Column */}
          <div className="lg:col-span-4 space-y-6">
            <section className="bg-white rounded-2xl border border-[#EAEAEA] p-5 space-y-4">
              <div className="flex items-center gap-2 pb-3 border-b border-[#F0EAE4]">
                <Calculator className="w-4 h-4 text-[#D2622A]" />
                <h2 className="text-base font-semibold text-[#1C1C1C]">
                  Checkout Fee Simulator
                </h2>
              </div>

              <div className="space-y-3">
                <div>
                  <label className="text-xs font-medium text-[#7A4A22] block mb-1">
                    Sample Customer Order Value (₹)
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={previewCart}
                    onChange={(e) => setPreviewCart(Math.max(0, Number(e.target.value) || 0))}
                    className="w-full h-10 px-3.5 rounded-xl bg-[#F7F7F7] border border-[#EAEAEA] text-sm font-semibold text-[#1C1C1C]"
                  />
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {[699, 999, 2499].map((amt) => (
                      <button
                        key={amt}
                        type="button"
                        onClick={() => setPreviewCart(amt)}
                        className={`px-2.5 py-1 rounded-full text-[11px] font-semibold border transition-colors ${
                          previewCart === amt
                            ? 'bg-[#D2622A] text-white border-[#D2622A]'
                            : 'bg-[#FDF3EA] text-[#7A4A22] border-[#EFE2D5] hover:border-[#D2622A]'
                        }`}
                      >
                        {formatPrice(amt)}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-xs font-medium text-[#7A4A22] block mb-1">
                    Customer Region / Zone
                  </label>
                  <AdminSelect
                    value={activeZone?.id || ''}
                    onChange={setPreviewZoneId}
                    options={(form.zones || []).map((z) => ({ value: z.id, label: z.name }))}
                    ariaLabel="Preview shipping zone"
                  />
                </div>
              </div>

              <div className="rounded-xl bg-[#FDF3EA]/70 border border-[#EFE2D5] p-4 space-y-2 text-xs">
                <div className="flex justify-between text-[#7A4A22]">
                  <span>Sample Cart Subtotal</span>
                  <span className="font-semibold text-[#1C1C1C]">{formatPrice(previewCart)}</span>
                </div>
                <div className="flex justify-between text-[#7A4A22]">
                  <span>Shipping Fee</span>
                  <span
                    className={`font-semibold ${
                      isFreeShipping ? 'text-[#2E9E5B]' : 'text-[#1C1C1C]'
                    }`}
                  >
                    {isFreeShipping ? 'FREE' : formatPrice(computedShipping)}
                  </span>
                </div>
                <div className="flex justify-between text-[#7A4A22]">
                  <span>Est. Delivery Window</span>
                  <span className="font-medium text-[#1C1C1C]">
                    {activeZone?.days || form.estimatedDays}
                  </span>
                </div>
                <div className="flex justify-between font-bold text-sm text-[#1C1C1C] pt-2 border-t border-[#EFE2D5]">
                  <span>Checkout Total (Prepaid)</span>
                  <span>{formatPrice(previewCart + computedShipping)}</span>
                </div>
              </div>

              <div
                className={`rounded-xl p-3 text-xs flex items-start gap-2 border ${
                  isFreeShipping
                    ? 'bg-emerald-50 border-emerald-200 text-[#2E9E5B]'
                    : 'bg-[#F7F7F7] border-[#EAEAEA] text-[#7A4A22]'
                }`}
              >
                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                <span>
                  {isFreeShipping
                    ? `Qualifies for complimentary shipping (above ${formatPrice(form.freeShippingThreshold)}).`
                    : `Shopper sees: Add ${formatPrice(remainingForFree)} more to unlock free shipping.`}
                </span>
              </div>
            </section>
          </div>
        </div>
      </form>
    </AdminLayout>
  );
}
