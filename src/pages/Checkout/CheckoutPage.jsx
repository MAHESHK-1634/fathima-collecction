import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  MapPin,
  Truck,
  CreditCard,
  CheckCircle2,
  Plus,
  ShoppingBag,
  ArrowRight,
  ArrowLeft,
  ChevronDown,
} from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { formatPrice } from '../../utils/formatPrice';
import Breadcrumbs from '../../components/common/Breadcrumbs';
import AddressCard from '../../components/account/AddressCard';
import AddressForm from '../../components/account/AddressForm';
import PriceSummary from '../../components/cart/PriceSummary';
import EmptyState from '../../components/common/EmptyState';

const STEPS = [
  { id: 1, label: 'Address', icon: MapPin },
  { id: 2, label: 'Delivery', icon: Truck },
  { id: 3, label: 'Payment', icon: CreditCard },
  { id: 4, label: 'Review', icon: CheckCircle2 },
];

export default function CheckoutPage() {
  const navigate = useNavigate();
  const {
    items,
    itemCount,
    subtotal,
    discount,
    shippingCharge,
    finalTotal,
    appliedCoupon,
    clearCart,
    setLastOrder,
  } = useCart();
  const { addresses, saveAddress, deleteAddress, setDefaultAddress, createOrder } = useAuth();
  const { showToast } = useToast();

  const [step, setStep] = useState(1);
  const [selectedAddressId, setSelectedAddressId] = useState(
    () => addresses.find((a) => a.isDefault)?.id || addresses[0]?.id || ''
  );
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [editingAddress, setEditingAddress] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState('Cash on Delivery');
  const [mobileSummaryOpen, setMobileSummaryOpen] = useState(false);

  if (items.length === 0) {
    return (
      <div className="py-16 px-4">
        <EmptyState
          icon={ShoppingBag}
          title="Your Bag is Empty"
          description="Add your favourite Fathima styles to your bag before proceeding to checkout."
          actionLabel="Explore Collections"
          actionTo="/products"
        />
      </div>
    );
  }

  const selectedAddress =
    addresses.find((a) => a.id === selectedAddressId) || addresses[0] || null;

  const handleSaveAddress = (form) => {
    saveAddress(form);
    setShowAddressForm(false);
    setEditingAddress(null);
    showToast('Delivery address saved', 'success');
  };

  const handlePlaceOrder = () => {
    if (!selectedAddress) {
      showToast('Please select or add a delivery address.', 'error');
      setStep(1);
      return;
    }

    const order = createOrder({
      items,
      address: selectedAddress,
      paymentMethod,
      subtotal,
      discount,
      shippingCharge,
      total: finalTotal,
      couponCode: appliedCoupon?.code || null,
    });
    setLastOrder(order);
    clearCart();
    navigate('/checkout/success');
  };

  return (
    <div className="py-6 sm:py-10 pb-24 lg:pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5 sm:space-y-6">
        <Breadcrumbs items={[{ label: 'Shopping Bag', to: '/cart' }, { label: 'Checkout' }]} />

        <div>
          <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D2622A]">
            Express Checkout (Demo)
          </span>
          <h1 className="font-serif text-2xl sm:text-4xl text-[#1C1C1C] mt-1">
            Complete Your Order
          </h1>
        </div>

        {/* Collapsible Mobile Order Summary */}
        <div className="lg:hidden bg-white rounded-[20px] border border-[#EFE2D5] shadow-xs overflow-hidden">
          <button
            type="button"
            onClick={() => setMobileSummaryOpen((o) => !o)}
            className="w-full px-4 py-3.5 flex items-center justify-between gap-3 text-left"
          >
            <div className="flex items-center gap-2 text-xs font-medium text-[#7A4A22]">
              <ShoppingBag className="w-4 h-4 text-[#D2622A]" />
              <span>
                {mobileSummaryOpen ? 'Hide' : 'Show'} Order Summary ({itemCount} item
                {itemCount === 1 ? '' : 's'})
              </span>
              <ChevronDown
                className={`w-4 h-4 transition-transform ${
                  mobileSummaryOpen ? 'rotate-180' : ''
                }`}
              />
            </div>
            <span className="font-serif text-lg font-semibold text-[#1C1C1C]">
              {formatPrice(finalTotal)}
            </span>
          </button>
          {mobileSummaryOpen && (
            <div className="px-3 pb-3 border-t border-[#EFE2D5]">
              <PriceSummary />
            </div>
          )}
        </div>

        {/* Stepper */}
        <div className="bg-white rounded-[20px] border border-[#EFE2D5] p-2 sm:p-4 shadow-xs">
          <div className="grid grid-cols-4 gap-1.5 sm:gap-2">
            {STEPS.map((s) => {
              const Icon = s.icon;
              const active = step === s.id;
              const done = step > s.id;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => {
                    if (s.id <= step || selectedAddress) setStep(s.id);
                  }}
                  className={`flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-1.5 py-2 px-1 sm:px-2 rounded-2xl text-[11px] sm:text-xs font-medium transition-colors min-h-[48px] ${
                    active
                      ? 'bg-[#D2622A] text-white'
                      : done
                      ? 'bg-[#2E9E5B]/10 text-[#2E9E5B]'
                      : 'text-[#7A4A22]'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span className="leading-tight text-center">
                    <span className="hidden sm:inline">{s.id}. </span>
                    {s.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          <div className="lg:col-span-8 space-y-5">
            {/* STEP 1 – DELIVERY ADDRESS */}
            {step === 1 && (
              <section className="bg-white rounded-[22px] sm:rounded-[24px] border border-[#EFE2D5] p-4 sm:p-7 shadow-soft space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h2 className="font-serif text-xl sm:text-2xl text-[#1C1C1C]">
                    1. Select Delivery Address
                  </h2>
                  <button
                    type="button"
                    onClick={() => {
                      setEditingAddress(null);
                      setShowAddressForm((v) => !v);
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#FDF3EA] border border-[#EFE2D5] text-xs font-semibold text-[#D2622A] hover:bg-[#F6DCC6] min-h-[40px]"
                  >
                    <Plus className="w-4 h-4" /> Add New Address
                  </button>
                </div>

                {showAddressForm ? (
                  <div className="p-4 sm:p-5 rounded-2xl bg-[#FDF3EA] border border-[#EFE2D5]">
                    <AddressForm
                      initialData={editingAddress}
                      onSave={handleSaveAddress}
                      onCancel={() => {
                        setShowAddressForm(false);
                        setEditingAddress(null);
                      }}
                    />
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {addresses.map((addr) => (
                      <AddressCard
                        key={addr.id}
                        address={addr}
                        selected={selectedAddress?.id === addr.id}
                        onSelect={(a) => setSelectedAddressId(a.id)}
                        onEdit={(a) => {
                          setEditingAddress(a);
                          setShowAddressForm(true);
                        }}
                        onDelete={(id) => {
                          deleteAddress(id);
                          showToast('Address deleted', 'info');
                        }}
                        onSetDefault={setDefaultAddress}
                      />
                    ))}
                  </div>
                )}

                {!showAddressForm && (
                  <div className="flex justify-end pt-2">
                    <button
                      type="button"
                      disabled={!selectedAddress}
                      onClick={() => setStep(2)}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full bg-[#D2622A] hover:bg-[#B64F1D] disabled:opacity-45 text-white text-sm font-medium min-h-[46px]"
                    >
                      <span>Continue to Delivery Info</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </section>
            )}

            {/* STEP 2 – DELIVERY INFORMATION */}
            {step === 2 && (
              <section className="bg-white rounded-[22px] sm:rounded-[24px] border border-[#EFE2D5] p-4 sm:p-7 shadow-soft space-y-5">
                <h2 className="font-serif text-xl sm:text-2xl text-[#1C1C1C]">
                  2. Delivery Information
                </h2>

                {selectedAddress && (
                  <div className="p-4 rounded-2xl bg-[#FDF3EA] border border-[#EFE2D5] space-y-1.5 text-sm">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#D2622A]">
                      Delivering To ({selectedAddress.label})
                    </p>
                    <p className="font-semibold text-[#1C1C1C]">{selectedAddress.fullName}</p>
                    <p className="text-xs text-[#7A4A22] leading-relaxed">
                      {selectedAddress.house}, {selectedAddress.street}, {selectedAddress.area},{' '}
                      {selectedAddress.city}, {selectedAddress.state} — {selectedAddress.pinCode}
                    </p>
                    <p className="text-xs font-medium text-[#1C1C1C]">
                      Contact: +91 {selectedAddress.mobile}
                    </p>
                  </div>
                )}

                <div className="p-4 rounded-2xl border border-[#EFE2D5] flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-full bg-[#F6DCC6] flex items-center justify-center text-[#D2622A] shrink-0">
                      <Truck className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#1C1C1C]">
                        Standard Pan-India Express Delivery
                      </p>
                      <p className="text-xs text-[#7A4A22]">
                        Estimated delivery within 3–5 business days
                      </p>
                    </div>
                  </div>
                  <span className="text-sm font-semibold text-[#2E9E5B] shrink-0">
                    {shippingCharge === 0 ? 'FREE' : formatPrice(shippingCharge)}
                  </span>
                </div>

                <div className="flex flex-col-reverse sm:flex-row justify-between gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full border border-[#EFE2D5] text-sm font-medium text-[#1C1C1C] min-h-[46px]"
                  >
                    <ArrowLeft className="w-4 h-4" /> Back
                  </button>
                  <button
                    type="button"
                    onClick={() => setStep(3)}
                    className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full bg-[#D2622A] hover:bg-[#B64F1D] text-white text-sm font-medium min-h-[46px]"
                  >
                    <span>Continue to Payment</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </section>
            )}

            {/* STEP 3 – PAYMENT */}
            {step === 3 && (
              <section className="bg-white rounded-[22px] sm:rounded-[24px] border border-[#EFE2D5] p-4 sm:p-7 shadow-soft space-y-5">
                <div>
                  <h2 className="font-serif text-xl sm:text-2xl text-[#1C1C1C]">
                    3. Payment Method
                  </h2>
                  <p className="text-xs text-[#7A4A22] mt-1">
                    Demonstration checkout only — no real payment gateway charge is processed.
                  </p>
                </div>

                <div className="space-y-3">
                  {[
                    {
                      id: 'Cash on Delivery',
                      title: 'Cash on Delivery (COD)',
                      desc: 'Pay in cash or UPI upon delivery at your doorstep.',
                    },
                    {
                      id: 'Online Payment (Demo)',
                      title: 'UPI / Cards / NetBanking (UI Demo Placeholder)',
                      desc: 'Simulated online payment preview — no external gateway transaction.',
                    },
                  ].map((opt) => (
                    <label
                      key={opt.id}
                      className={`flex items-start gap-3.5 p-4 rounded-2xl border cursor-pointer transition-colors ${
                        paymentMethod === opt.id
                          ? 'bg-[#FDF3EA] border-[#D2622A]'
                          : 'bg-white border-[#EFE2D5] hover:border-[#7A4A22]/40'
                      }`}
                    >
                      <input
                        type="radio"
                        name="payment-method"
                        checked={paymentMethod === opt.id}
                        onChange={() => setPaymentMethod(opt.id)}
                        className="mt-1 w-4 h-4 text-[#D2622A] focus:ring-[#D2622A]"
                      />
                      <div>
                        <p className="text-sm font-semibold text-[#1C1C1C]">{opt.title}</p>
                        <p className="text-xs text-[#7A4A22] mt-0.5">{opt.desc}</p>
                      </div>
                    </label>
                  ))}
                </div>

                <div className="flex flex-col-reverse sm:flex-row justify-between gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full border border-[#EFE2D5] text-sm font-medium text-[#1C1C1C] min-h-[46px]"
                  >
                    <ArrowLeft className="w-4 h-4" /> Back
                  </button>
                  <button
                    type="button"
                    onClick={() => setStep(4)}
                    className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full bg-[#D2622A] hover:bg-[#B64F1D] text-white text-sm font-medium min-h-[46px]"
                  >
                    <span>Review Order</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </section>
            )}

            {/* STEP 4 – ORDER REVIEW */}
            {step === 4 && (
              <section className="bg-white rounded-[22px] sm:rounded-[24px] border border-[#EFE2D5] p-4 sm:p-7 shadow-soft space-y-5">
                <h2 className="font-serif text-xl sm:text-2xl text-[#1C1C1C]">4. Order Review</h2>

                <div className="space-y-3">
                  {items.map((item) => (
                    <div
                      key={`${item.id}-${item.selectedSize}-${item.selectedColor}`}
                      className="flex items-start gap-3 p-3 rounded-2xl bg-[#FDF3EA]/60 border border-[#EFE2D5]"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-14 h-[72px] rounded-xl object-cover object-top bg-[#F6DCC6] shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                          <p className="text-sm font-medium text-[#1C1C1C] line-clamp-2 sm:truncate">
                            {item.name}
                          </p>
                          <p className="text-sm font-semibold text-[#1C1C1C] shrink-0">
                            {formatPrice(item.price * item.quantity)}
                          </p>
                        </div>
                        <p className="text-xs text-[#7A4A22] mt-1">
                          Size: {item.selectedSize} • {item.selectedColor} • Qty: {item.quantity}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs pt-2">
                  <div className="p-4 rounded-2xl bg-[#FDF3EA] border border-[#EFE2D5] space-y-1">
                    <p className="font-semibold uppercase tracking-wider text-[#D2622A]">
                      Shipping To
                    </p>
                    <p className="font-semibold text-[#1C1C1C]">{selectedAddress?.fullName}</p>
                    <p className="text-[#7A4A22] leading-relaxed">
                      {selectedAddress?.house}, {selectedAddress?.street}, {selectedAddress?.city}{' '}
                      — {selectedAddress?.pinCode}
                    </p>
                  </div>
                  <div className="p-4 rounded-2xl bg-[#FDF3EA] border border-[#EFE2D5] space-y-1">
                    <p className="font-semibold uppercase tracking-wider text-[#D2622A]">
                      Payment Selection
                    </p>
                    <p className="font-semibold text-[#1C1C1C]">{paymentMethod}</p>
                    <p className="text-[#7A4A22]">Simulated frontend order placement</p>
                  </div>
                </div>

                <div className="flex flex-col-reverse sm:flex-row justify-between gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setStep(3)}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full border border-[#EFE2D5] text-sm font-medium text-[#1C1C1C] min-h-[46px]"
                  >
                    <ArrowLeft className="w-4 h-4" /> Back
                  </button>
                  <button
                    type="button"
                    onClick={handlePlaceOrder}
                    className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-[#D2622A] hover:bg-[#B64F1D] text-white text-sm font-semibold shadow-elevated min-h-[48px]"
                  >
                    <span>Place Order ({formatPrice(finalTotal)})</span>
                    <CheckCircle2 className="w-4 h-4" />
                  </button>
                </div>
              </section>
            )}
          </div>

          <div className="hidden lg:block lg:col-span-4 lg:sticky lg:top-24">
            <PriceSummary />
          </div>
        </div>
      </div>
    </div>
  );
}
