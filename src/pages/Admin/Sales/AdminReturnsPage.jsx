import { Check, X, RefreshCw } from 'lucide-react';
import { useAdmin } from '../../../context/AdminContext';
import { useToast } from '../../../context/ToastContext';
import AdminLayout from '../../../components/admin/AdminLayout';
import StatusBadge from '../../../components/admin/StatusBadge';

export default function AdminReturnsPage() {
  const { adminReturns, updateReturn } = useAdmin();
  const { showToast } = useToast();

  const handleAction = (req, status) => {
    updateReturn(req.id, { status });
    showToast(`Marked ${req.id} as ${status} (demo)`, 'info');
  };

  return (
    <AdminLayout breadcrumb="Returns & Exchanges">
      <div className="space-y-5">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-[#1C1C1C]">
            Return & Exchange Management ({adminReturns.length})
          </h1>
          <p className="text-xs sm:text-sm text-[#7A4A22]">
            Review requests, approve size exchanges, and synchronize simulated statuses with customer accounts.
          </p>
        </div>

        <div className="space-y-4">
          {adminReturns.map((req) => (
            <article
              key={req.id}
              className="bg-white rounded-2xl border border-[#EAEAEA] p-5 space-y-4"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#FDF3EA] text-[#D2622A] flex items-center justify-center shrink-0">
                    <RefreshCw className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="text-sm sm:text-base font-semibold text-[#1C1C1C]">
                        {req.id} • {req.type}
                      </h2>
                      <StatusBadge status={req.status} />
                    </div>
                    <p className="text-xs text-[#7A4A22] mt-0.5">
                      Order #{req.orderId} • {req.productName} • Requested {req.createdAt}
                    </p>
                    <p className="text-xs text-[#1C1C1C] mt-1.5">
                      <strong>Reason:</strong> {req.reason}
                    </p>
                    {req.replacementSize && (
                      <p className="text-xs text-[#D2622A] mt-0.5 font-medium">
                        Requested Replacement Size: {req.replacementSize}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 pt-2 border-t border-[#EAEAEA]">
                <button
                  type="button"
                  onClick={() => handleAction(req, 'Approved')}
                  className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl bg-[#2E9E5B] text-white text-xs font-semibold"
                >
                  <Check className="w-3.5 h-3.5" /> Approve
                </button>
                <button
                  type="button"
                  onClick={() => handleAction(req, 'Completed')}
                  className="px-3.5 py-2 rounded-xl bg-[#1C1C1C] text-white text-xs font-semibold"
                >
                  Mark Completed / Dispatched
                </button>
                <button
                  type="button"
                  onClick={() => handleAction(req, 'Rejected')}
                  className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl bg-[#D64545]/10 text-[#D64545] text-xs font-semibold"
                >
                  <X className="w-3.5 h-3.5" /> Reject
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </AdminLayout>
  );
}
