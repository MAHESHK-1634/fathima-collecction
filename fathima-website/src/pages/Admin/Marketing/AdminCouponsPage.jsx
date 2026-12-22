import { useState } from 'react';
import { Plus, Pencil, Trash2, TicketPercent } from 'lucide-react';
import { useAdmin } from '../../../context/AdminContext';
import { useToast } from '../../../context/ToastContext';
import AdminLayout from '../../../components/admin/AdminLayout';
import StatusBadge from '../../../components/admin/StatusBadge';
import Modal from '../../../components/common/Modal';

export default function AdminCouponsPage() {
  const { adminCoupons, setAdminCoupons, logActivity } = useAdmin();
  const { showToast } = useToast();

  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({
    name: '',
    code: '',
    discountType: 'Percentage',
    value: 15,
    minOrder: 1999,
    maxDiscount: 1500,
    startDate: '2026-12-01',
    expiryDate: '2027-03-31',
    usageLimit: 500,
    active: true,
  });

  const openModal = (coupon = null) => {
    setEditing(coupon);
    setForm(
      coupon || {
        name: '',
        code: '',
        discountType: 'Percentage',
        value: 15,
        minOrder: 1999,
        maxDiscount: 1500,
        startDate: '2026-12-01',
        expiryDate: '2027-03-31',
        usageLimit: 500,
        active: true,
      }
    );
    setModalOpen(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!form.code.trim() || !form.name.trim()) {
      return showToast('Coupon name and code are required.', 'error');
    }
    const cleanCode = form.code.trim().toUpperCase();
    if (editing) {
      setAdminCoupons((prev) =>
        prev.map((c) => (c.id === editing.id ? { ...c, ...form, code: cleanCode } : c))
      );
      logActivity('Updated coupon', 'Coupons', cleanCode);
      showToast(`Coupon ${cleanCode} updated`, 'success');
    } else {
      setAdminCoupons((prev) => [
        { ...form, id: `CPN-${Date.now().toString().slice(-4)}`, code: cleanCode, usedCount: 0 },
        ...prev,
      ]);
      logActivity('Created coupon', 'Coupons', cleanCode);
      showToast(`Coupon ${cleanCode} created`, 'success');
    }
    setModalOpen(false);
  };

  return (
    <AdminLayout breadcrumb="Coupons & Promotions">
      <div className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-[#1C1C1C]">
              Coupons & Promotions ({adminCoupons.length})
            </h1>
            <p className="text-xs sm:text-sm text-[#7A4A22]">
              Create festive codes, flat discounts, and minimum-order promotional campaigns.
            </p>
          </div>
          <button
            type="button"
            onClick={() => openModal(null)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#D2622A] text-white text-xs sm:text-sm font-semibold min-h-[42px]"
          >
            <Plus className="w-4 h-4" /> Create Coupon
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {adminCoupons.map((cpn) => (
            <div
              key={cpn.id}
              className="bg-white rounded-2xl border border-[#EAEAEA] p-5 space-y-3"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-[#FDF3EA] text-[#D2622A] flex items-center justify-center shrink-0">
                    <TicketPercent className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-mono text-sm font-bold text-[#1C1C1C]">{cpn.code}</p>
                    <p className="text-[11px] text-[#7A4A22]">{cpn.discountType}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setAdminCoupons((prev) =>
                      prev.map((c) => (c.id === cpn.id ? { ...c, active: !c.active } : c))
                    )
                  }
                >
                  <StatusBadge status={cpn.active ? 'Active' : 'Pending'} />
                </button>
              </div>

              <p className="text-xs font-medium text-[#1C1C1C]">{cpn.name}</p>
              <div className="text-[11px] text-[#7A4A22] space-y-0.5">
                <p>
                  Value: {cpn.discountType === 'Percentage' ? `${cpn.value}%` : `₹${cpn.value}`} •
                  Min Order: ₹{cpn.minOrder}
                </p>
                <p>
                  Used: {cpn.usedCount || 0} / {cpn.usageLimit} • Expires {cpn.expiryDate}
                </p>
              </div>

              <div className="flex justify-end gap-1.5 pt-2 border-t border-[#EAEAEA]">
                <button
                  type="button"
                  onClick={() => openModal(cpn)}
                  className="p-2 rounded-lg hover:bg-[#FDF3EA] text-[#D2622A]"
                  aria-label="Edit coupon"
                >
                  <Pencil className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setAdminCoupons((prev) => prev.filter((c) => c.id !== cpn.id));
                    showToast(`Removed coupon ${cpn.code}`, 'info');
                  }}
                  className="p-2 rounded-lg hover:bg-[#D64545]/10 text-[#D64545]"
                  aria-label="Delete coupon"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editing ? `Edit ${editing.code}` : 'Create Coupon'}
      >
        <form onSubmit={handleSave} className="space-y-3.5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-medium text-[#7A4A22] block mb-1">Code *</label>
              <input
                type="text"
                value={form.code}
                onChange={(e) => setForm({ ...form, code: e.target.value.toUpperCase() })}
                placeholder="FESTIVE25"
                className="w-full h-10 px-3 rounded-xl bg-white border border-[#EFE2D5] text-sm font-mono"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-[#7A4A22] block mb-1">Type</label>
              <select
                value={form.discountType}
                onChange={(e) => setForm({ ...form, discountType: e.target.value })}
                className="w-full h-10 px-3 rounded-xl bg-white border border-[#EFE2D5] text-sm"
              >
                <option>Percentage</option>
                <option>Fixed Amount</option>
                <option>Free Shipping</option>
              </select>
            </div>
            <div className="sm:col-span-2">
              <label className="text-xs font-medium text-[#7A4A22] block mb-1">
                Campaign Name *
              </label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="15% OFF on festive orders above ₹2,999"
                className="w-full h-10 px-3 rounded-xl bg-white border border-[#EFE2D5] text-sm"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-[#7A4A22] block mb-1">Value</label>
              <input
                type="number"
                value={form.value}
                onChange={(e) => setForm({ ...form, value: Number(e.target.value) })}
                className="w-full h-10 px-3 rounded-xl bg-white border border-[#EFE2D5] text-sm"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-[#7A4A22] block mb-1">
                Min Order (₹)
              </label>
              <input
                type="number"
                value={form.minOrder}
                onChange={(e) => setForm({ ...form, minOrder: Number(e.target.value) })}
                className="w-full h-10 px-3 rounded-xl bg-white border border-[#EFE2D5] text-sm"
              />
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="px-4 py-2 rounded-xl border border-[#EFE2D5] bg-white text-xs font-semibold"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-[#D2622A] text-white text-xs font-semibold"
            >
              Save Coupon
            </button>
          </div>
        </form>
      </Modal>
    </AdminLayout>
  );
}
