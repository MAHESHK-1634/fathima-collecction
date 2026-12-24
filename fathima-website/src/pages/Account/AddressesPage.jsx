import { useState } from 'react';
import { Plus, MapPin } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import AccountLayout from '../../components/account/AccountLayout';
import AddressCard from '../../components/account/AddressCard';
import AddressForm from '../../components/account/AddressForm';
import EmptyState from '../../components/common/EmptyState';

export default function AddressesPage() {
  const { addresses, saveAddress, deleteAddress, setDefaultAddress } = useAuth();
  const { showToast } = useToast();

  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);

  const handleSave = (form) => {
    saveAddress(form);
    setShowForm(false);
    setEditing(null);
    showToast('Address saved successfully', 'success');
  };

  return (
    <AccountLayout title="Saved Addresses">
      <div className="bg-transparent sm:bg-white rounded-none sm:rounded-[24px] border-0 sm:border sm:border-[#EFE2D5] p-0 sm:p-8 shadow-none sm:shadow-soft space-y-4 sm:space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-serif text-2xl sm:text-3xl text-[#1C1C1C]">Saved Addresses</h1>
            <p className="text-xs text-[#7A4A22] mt-1">
              Manage your Home, Work, and festive gifting delivery addresses.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setEditing(null);
              setShowForm((v) => !v);
            }}
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#D2622A] hover:bg-[#B64F1D] text-white text-xs sm:text-sm font-medium min-h-[42px]"
          >
            <Plus className="w-4 h-4" /> Add Address
          </button>
        </div>

        {showForm && (
          <div className="p-5 rounded-2xl bg-[#FDF3EA] border border-[#EFE2D5]">
            <AddressForm
              initialData={editing}
              onSave={handleSave}
              onCancel={() => {
                setShowForm(false);
                setEditing(null);
              }}
            />
          </div>
        )}

        {addresses.length === 0 ? (
          <EmptyState
            icon={MapPin}
            title="No Saved Addresses"
            description="Add an Indian delivery address for faster checkout."
          />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {addresses.map((addr) => (
              <AddressCard
                key={addr.id}
                address={addr}
                onEdit={(a) => {
                  setEditing(a);
                  setShowForm(true);
                }}
                onDelete={(id) => {
                  deleteAddress(id);
                  showToast('Address removed', 'info');
                }}
                onSetDefault={(id) => {
                  setDefaultAddress(id);
                  showToast('Default delivery address updated', 'success');
                }}
              />
            ))}
          </div>
        )}
      </div>
    </AccountLayout>
  );
}
