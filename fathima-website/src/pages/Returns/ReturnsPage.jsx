import { useState } from 'react';
import { Camera, RefreshCw } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import AccountLayout from '../../components/account/AccountLayout';

const RETURN_REASONS = [
  'Size does not fit properly',
  'Colour differs slightly from expectation',
  'Received wrong item or size',
  'Fabric or stitching defect',
];

export default function ReturnsPage() {
  const { orders, returns, submitReturnRequest } = useAuth();
  const { showToast } = useToast();

  const [selectedOrderId, setSelectedOrderId] = useState(orders[0]?.id || '');
  const selectedOrder = orders.find((o) => o.id === selectedOrderId) || orders[0];

  const [selectedProduct, setSelectedProduct] = useState(
    selectedOrder?.items?.[0]?.name || ''
  );
  const [requestType, setRequestType] = useState('Exchange');
  const [replacementSize, setReplacementSize] = useState('M');
  const [reason, setReason] = useState(RETURN_REASONS[0]);
  const [description, setDescription] = useState('');
  const [photoPreview, setPhotoPreview] = useState('');

  const handleOrderChange = (orderId) => {
    setSelectedOrderId(orderId);
    const ord = orders.find((o) => o.id === orderId);
    setSelectedProduct(ord?.items?.[0]?.name || '');
  };

  const handlePhoto = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setPhotoPreview(String(reader.result || ''));
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!selectedOrder || !selectedProduct) {
      return showToast('Please select an eligible order and product.', 'error');
    }
    submitReturnRequest({
      orderId: selectedOrder.id,
      productName: selectedProduct,
      type: requestType,
      replacementSize: requestType === 'Exchange' ? replacementSize : null,
      reason: description.trim() ? `${reason} — ${description.trim()}` : reason,
      photo: photoPreview,
    });
    setDescription('');
    setPhotoPreview('');
    showToast(`${requestType} request submitted (demo)`, 'success');
  };

  return (
    <AccountLayout title="Return & Exchange">
      <div className="bg-transparent sm:bg-white rounded-none sm:rounded-[24px] border-0 sm:border sm:border-[#EFE2D5] p-0 sm:p-8 shadow-none sm:shadow-soft space-y-4 sm:space-y-6">
        <div>
          <h1 className="font-serif text-2xl sm:text-3xl text-[#1C1C1C]">
            Return & Exchange Requests
          </h1>
          <p className="text-xs text-[#7A4A22] mt-1">
            Submit a return or size exchange request within 7 days of delivery (simulated demo).
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="p-4 sm:p-6 rounded-2xl bg-white sm:bg-[#FDF3EA] border border-[#EFE2D5] shadow-card sm:shadow-none space-y-4"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-medium text-[#7A4A22] block mb-1">
                Select Order
              </label>
              <select
                value={selectedOrderId}
                onChange={(e) => handleOrderChange(e.target.value)}
                className="w-full h-11 px-3.5 rounded-xl bg-white border border-[#EFE2D5] text-sm focus:outline-none focus:border-[#D2622A]"
              >
                {orders.map((ord) => (
                  <option key={ord.id} value={ord.id}>
                    #{ord.id} ({ord.date}) — {ord.status}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-xs font-medium text-[#7A4A22] block mb-1">
                Select Product
              </label>
              <select
                value={selectedProduct}
                onChange={(e) => setSelectedProduct(e.target.value)}
                className="w-full h-11 px-3.5 rounded-xl bg-white border border-[#EFE2D5] text-sm focus:outline-none focus:border-[#D2622A]"
              >
                {selectedOrder?.items?.map((item, idx) => (
                  <option key={idx} value={item.name}>
                    {item.name} ({item.selectedSize})
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="space-y-3">
            <div className="grid grid-cols-2 sm:flex gap-2.5">
              {['Exchange', 'Refund'].map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => setRequestType(type)}
                  className={`px-5 py-2.5 rounded-full text-xs font-semibold border transition-colors min-h-[42px] ${
                    requestType === type
                      ? 'bg-[#D2622A] text-white border-[#D2622A]'
                      : 'bg-white text-[#7A4A22] border-[#EFE2D5]'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>

            {requestType === 'Exchange' && (
              <div>
                <label className="text-xs font-medium text-[#7A4A22] block mb-1">
                  Replacement Size
                </label>
                <select
                  value={replacementSize}
                  onChange={(e) => setReplacementSize(e.target.value)}
                  className="w-full sm:w-56 h-11 px-3.5 rounded-xl bg-white border border-[#EFE2D5] text-sm font-medium text-[#1C1C1C] focus:outline-none focus:border-[#D2622A]"
                >
                  {['XS', 'S', 'M', 'L', 'XL', 'XXL'].map((sz) => (
                    <option key={sz} value={sz}>
                      Size {sz}
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>

          <div>
            <label className="text-xs font-medium text-[#7A4A22] block mb-1">Reason</label>
            <select
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              className="w-full h-11 px-3.5 rounded-xl bg-white border border-[#EFE2D5] text-sm focus:outline-none focus:border-[#D2622A]"
            >
              {RETURN_REASONS.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-xs font-medium text-[#7A4A22] block mb-1">
              Additional Details (Optional)
            </label>
            <textarea
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Any specific feedback about fit or condition..."
              className="w-full p-3.5 rounded-xl bg-white border border-[#EFE2D5] text-sm focus:outline-none focus:border-[#D2622A]"
            />
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
            <div className="flex items-center gap-3">
              <label className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-white border border-[#EFE2D5] text-xs font-medium text-[#7A4A22] cursor-pointer min-h-[42px]">
                <Camera className="w-4 h-4 text-[#D2622A]" />
                <span>Upload Photo</span>
                <input type="file" accept="image/*" onChange={handlePhoto} className="sr-only" />
              </label>

              {photoPreview && (
                <img
                  src={photoPreview}
                  alt="Return upload preview"
                  className="w-11 h-11 rounded-xl object-cover border border-[#EFE2D5]"
                />
              )}
            </div>

            <button
              type="submit"
              className="w-full sm:w-auto px-6 py-3 rounded-full bg-[#D2622A] hover:bg-[#B64F1D] text-white text-xs sm:text-sm font-medium min-h-[44px]"
            >
              Submit Request
            </button>
          </div>
        </form>

        {/* Track Existing Requests */}
        <div className="space-y-3">
          <h2 className="font-serif text-xl text-[#1C1C1C]">Recent Requests ({returns.length})</h2>
          {returns.map((req) => (
            <div
              key={req.id}
              className="p-4 rounded-2xl bg-white border border-[#EFE2D5] flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div className="flex items-start gap-3 min-w-0">
                <div className="w-9 h-9 rounded-full bg-[#F6DCC6] flex items-center justify-center text-[#D2622A] shrink-0">
                  <RefreshCw className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[#1C1C1C] break-words">
                    {req.id} • {req.type} ({req.productName})
                  </p>
                  <p className="text-xs text-[#7A4A22] mt-0.5 leading-relaxed">
                    Order #{req.orderId} • {req.reason}
                  </p>
                </div>
              </div>
              <span className="self-start sm:self-center shrink-0 px-3 py-1 rounded-full bg-[#2E9E5B]/15 text-[#2E9E5B] text-xs font-semibold">
                {req.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </AccountLayout>
  );
}
