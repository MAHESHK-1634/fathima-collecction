import { useState } from 'react';
import { Truck, Save } from 'lucide-react';
import { useAdmin } from '../../../context/AdminContext';
import { useToast } from '../../../context/ToastContext';
import AdminLayout from '../../../components/admin/AdminLayout';
import StatusBadge from '../../../components/admin/StatusBadge';

export default function AdminDeliveryPage() {
  const { adminOrders, updateOrder } = useAdmin();
  const { showToast } = useToast();
  const [editingId, setEditingId] = useState(null);
  const [courier, setCourier] = useState('');
  const [trackingId, setTrackingId] = useState('');
  const [status, setStatus] = useState('Shipped');

  const startEdit = (ord) => {
    setEditingId(ord.id);
    setCourier(ord.courier || 'BlueDart Express (Demo)');
    setTrackingId(ord.trackingId || '');
    setStatus(ord.status);
  };

  const saveDelivery = (id) => {
    updateOrder(id, { courier, trackingId, status });
    setEditingId(null);
    showToast(`Updated shipment for #${id}`, 'success');
  };

  return (
    <AdminLayout breadcrumb="Delivery Management">
      <div className="space-y-5">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-[#1C1C1C]">
            Delivery & Shipment Tracking
          </h1>
          <p className="text-xs sm:text-sm text-[#7A4A22]">
            Assign simulated couriers, tracking references, and update delivery milestones.
          </p>
        </div>

        <div className="space-y-3">
          {adminOrders.map((ord) => (
            <div
              key={ord.id}
              className="bg-white rounded-2xl border border-[#EAEAEA] p-4 sm:p-5 space-y-3"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#FDF3EA] text-[#D2622A] flex items-center justify-center shrink-0">
                    <Truck className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[#1C1C1C]">
                      Order #{ord.id} — {ord.address?.fullName}
                    </p>
                    <p className="text-xs text-[#7A4A22]">
                      {ord.address?.city}, {ord.address?.state} ({ord.address?.pinCode}) • ETA:{' '}
                      {ord.expectedDelivery}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <StatusBadge status={ord.status} />
                  <button
                    type="button"
                    onClick={() => startEdit(ord)}
                    className="px-3.5 py-1.5 rounded-lg bg-[#FDF3EA] text-[#D2622A] text-xs font-semibold"
                  >
                    Update Dispatch
                  </button>
                </div>
              </div>

              <div className="text-xs text-[#7A4A22] flex flex-wrap gap-4 pt-1">
                <span>
                  <strong>Courier:</strong> {ord.courier}
                </span>
                <span>
                  <strong>Tracking ID:</strong> {ord.trackingId}
                </span>
              </div>

              {editingId === ord.id && (
                <div className="p-4 rounded-xl bg-[#F7F7F7] grid grid-cols-1 sm:grid-cols-4 gap-3 items-end">
                  <div>
                    <label className="text-[11px] font-medium block mb-1">Courier</label>
                    <input
                      type="text"
                      value={courier}
                      onChange={(e) => setCourier(e.target.value)}
                      className="w-full h-9 px-3 rounded-lg bg-white border border-[#EAEAEA] text-xs"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-medium block mb-1">Tracking ID</label>
                    <input
                      type="text"
                      value={trackingId}
                      onChange={(e) => setTrackingId(e.target.value)}
                      className="w-full h-9 px-3 rounded-lg bg-white border border-[#EAEAEA] text-xs font-mono"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-medium block mb-1">Status</label>
                    <select
                      value={status}
                      onChange={(e) => setStatus(e.target.value)}
                      className="w-full h-9 px-2.5 rounded-lg bg-white border border-[#EAEAEA] text-xs"
                    >
                      <option value="Processing">Ready for Shipment</option>
                      <option value="Shipped">Shipped</option>
                      <option value="Out for Delivery">Out for Delivery</option>
                      <option value="Delivered">Delivered</option>
                      <option value="Failed">Failed Delivery</option>
                    </select>
                  </div>
                  <button
                    type="button"
                    onClick={() => saveDelivery(ord.id)}
                    className="h-9 px-4 rounded-lg bg-[#D2622A] text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5"
                  >
                    <Save className="w-3.5 h-3.5" /> Save
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </AdminLayout>
  );
}
