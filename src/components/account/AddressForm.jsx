import { useState } from 'react';
import { isValidIndianMobile, isValidIndianPin } from '../../utils/validators';

const INITIAL_FORM = {
  label: 'Home',
  fullName: '',
  mobile: '',
  pinCode: '',
  house: '',
  street: '',
  area: '',
  landmark: '',
  city: '',
  state: '',
  isDefault: false,
};

export default function AddressForm({ initialData = null, onSave, onCancel }) {
  const [form, setForm] = useState(initialData ? { ...INITIAL_FORM, ...initialData } : INITIAL_FORM);
  const [errors, setErrors] = useState({});

  const updateField = (key, val) => {
    setForm((prev) => ({ ...prev, [key]: val }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: '' }));
  };

  const validate = () => {
    const next = {};
    if (!form.fullName.trim()) next.fullName = 'Full name is required';
    if (!isValidIndianMobile(form.mobile)) next.mobile = 'Enter a valid 10-digit Indian mobile';
    if (!isValidIndianPin(form.pinCode)) next.pinCode = 'Enter a valid 6-digit PIN code';
    if (!form.house.trim()) next.house = 'House / Building is required';
    if (!form.street.trim()) next.street = 'Street is required';
    if (!form.area.trim()) next.area = 'Area / Locality is required';
    if (!form.city.trim()) next.city = 'City is required';
    if (!form.state.trim()) next.state = 'State is required';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    onSave(form);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {['Home', 'Work', 'Other'].map((lbl) => (
          <button
            key={lbl}
            type="button"
            onClick={() => updateField('label', lbl)}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
              form.label === lbl
                ? 'bg-[#1C1C1C] text-white border-[#1C1C1C]'
                : 'bg-white text-[#7A4A22] border-[#EFE2D5]'
            }`}
          >
            {lbl}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <div>
          <label className="text-xs font-medium text-[#7A4A22] block mb-1">Full Name *</label>
          <input
            type="text"
            value={form.fullName}
            onChange={(e) => updateField('fullName', e.target.value)}
            placeholder="e.g., Amina Fathima"
            className="w-full h-11 px-3.5 rounded-xl bg-white border border-[#EFE2D5] text-sm focus:outline-none focus:border-[#D2622A]"
          />
          {errors.fullName && <p className="text-[11px] text-[#D64545] mt-1">{errors.fullName}</p>}
        </div>

        <div>
          <label className="text-xs font-medium text-[#7A4A22] block mb-1">Mobile Number *</label>
          <input
            type="tel"
            maxLength={10}
            value={form.mobile}
            onChange={(e) => updateField('mobile', e.target.value.replace(/\D/g, ''))}
            placeholder="10-digit mobile"
            className="w-full h-11 px-3.5 rounded-xl bg-white border border-[#EFE2D5] text-sm focus:outline-none focus:border-[#D2622A]"
          />
          {errors.mobile && <p className="text-[11px] text-[#D64545] mt-1">{errors.mobile}</p>}
        </div>

        <div>
          <label className="text-xs font-medium text-[#7A4A22] block mb-1">PIN Code *</label>
          <input
            type="text"
            maxLength={6}
            value={form.pinCode}
            onChange={(e) => updateField('pinCode', e.target.value.replace(/\D/g, ''))}
            placeholder="6-digit PIN"
            className="w-full h-11 px-3.5 rounded-xl bg-white border border-[#EFE2D5] text-sm focus:outline-none focus:border-[#D2622A]"
          />
          {errors.pinCode && <p className="text-[11px] text-[#D64545] mt-1">{errors.pinCode}</p>}
        </div>

        <div>
          <label className="text-xs font-medium text-[#7A4A22] block mb-1">
            House / Building *
          </label>
          <input
            type="text"
            value={form.house}
            onChange={(e) => updateField('house', e.target.value)}
            placeholder="Flat / House no."
            className="w-full h-11 px-3.5 rounded-xl bg-white border border-[#EFE2D5] text-sm focus:outline-none focus:border-[#D2622A]"
          />
          {errors.house && <p className="text-[11px] text-[#D64545] mt-1">{errors.house}</p>}
        </div>

        <div>
          <label className="text-xs font-medium text-[#7A4A22] block mb-1">Street *</label>
          <input
            type="text"
            value={form.street}
            onChange={(e) => updateField('street', e.target.value)}
            placeholder="Road / Street name"
            className="w-full h-11 px-3.5 rounded-xl bg-white border border-[#EFE2D5] text-sm focus:outline-none focus:border-[#D2622A]"
          />
          {errors.street && <p className="text-[11px] text-[#D64545] mt-1">{errors.street}</p>}
        </div>

        <div>
          <label className="text-xs font-medium text-[#7A4A22] block mb-1">Area / Locality *</label>
          <input
            type="text"
            value={form.area}
            onChange={(e) => updateField('area', e.target.value)}
            placeholder="Locality"
            className="w-full h-11 px-3.5 rounded-xl bg-white border border-[#EFE2D5] text-sm focus:outline-none focus:border-[#D2622A]"
          />
          {errors.area && <p className="text-[11px] text-[#D64545] mt-1">{errors.area}</p>}
        </div>

        <div>
          <label className="text-xs font-medium text-[#7A4A22] block mb-1">
            Landmark (Optional)
          </label>
          <input
            type="text"
            value={form.landmark}
            onChange={(e) => updateField('landmark', e.target.value)}
            placeholder="Nearby landmark"
            className="w-full h-11 px-3.5 rounded-xl bg-white border border-[#EFE2D5] text-sm focus:outline-none focus:border-[#D2622A]"
          />
        </div>

        <div>
          <label className="text-xs font-medium text-[#7A4A22] block mb-1">City *</label>
          <input
            type="text"
            value={form.city}
            onChange={(e) => updateField('city', e.target.value)}
            placeholder="e.g., Kochi"
            className="w-full h-11 px-3.5 rounded-xl bg-white border border-[#EFE2D5] text-sm focus:outline-none focus:border-[#D2622A]"
          />
          {errors.city && <p className="text-[11px] text-[#D64545] mt-1">{errors.city}</p>}
        </div>

        <div className="sm:col-span-2">
          <label className="text-xs font-medium text-[#7A4A22] block mb-1">State *</label>
          <input
            type="text"
            value={form.state}
            onChange={(e) => updateField('state', e.target.value)}
            placeholder="e.g., Kerala"
            className="w-full h-11 px-3.5 rounded-xl bg-white border border-[#EFE2D5] text-sm focus:outline-none focus:border-[#D2622A]"
          />
          {errors.state && <p className="text-[11px] text-[#D64545] mt-1">{errors.state}</p>}
        </div>
      </div>

      <label className="flex items-center gap-2 text-xs font-medium text-[#1C1C1C] cursor-pointer">
        <input
          type="checkbox"
          checked={form.isDefault}
          onChange={(e) => updateField('isDefault', e.target.checked)}
          className="w-4 h-4 rounded border-[#EFE2D5] text-[#D2622A] focus:ring-[#D2622A]"
        />
        <span>Make this my default delivery address</span>
      </label>

      <div className="flex items-center justify-end gap-3 pt-2">
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="px-5 py-2.5 rounded-full border border-[#EFE2D5] bg-white text-xs sm:text-sm font-medium text-[#1C1C1C]"
          >
            Cancel
          </button>
        )}
        <button
          type="submit"
          className="px-6 py-2.5 rounded-full bg-[#D2622A] hover:bg-[#B64F1D] text-white text-xs sm:text-sm font-medium min-h-[44px]"
        >
          Save Address
        </button>
      </div>
    </form>
  );
}
