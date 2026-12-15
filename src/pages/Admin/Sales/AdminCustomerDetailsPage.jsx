import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useAdmin } from '../../../context/AdminContext';
import { useToast } from '../../../context/ToastContext';
import { formatPrice } from '../../../utils/formatPrice';
import AdminLayout from '../../../components/admin/AdminLayout';
import StatusBadge from '../../../components/admin/StatusBadge';

export default function AdminCustomerDetailsPage() {
  const { id } = useParams();
  const { adminCustomers, setAdminCustomers, adminOrders } = useAdmin();
  const { showToast } = useToast();

  const customer = adminCustomers.find((c) => c.id === id) || adminCustomers[0];
  if (!customer) return null;

  const toggleStatus = () => {
    const next = customer.status === 'Active' ? 'Inactive' : 'Active';
    setAdminCustomers((prev) =>
      prev.map((c) => (c.id === customer.id ? { ...c, status: next } : c))
    );
    showToast(`Account set to ${next}`, 'info');
  };

  return (
    <AdminLayout breadcrumb={customer.name}>
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link
              to="/admin/customers"
              className="w-10 h-10 rounded-xl bg-white border border-[#EAEAEA] flex items-center justify-center"
            >
              <ArrowLeft className="w-4 h-4" />
            </Link>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-bold text-[#1C1C1C]">
                  {customer.name}
                </h1>
                <StatusBadge status={customer.status} />
              </div>
              <p className="text-xs text-[#7A4A22]">
                {customer.id} • Joined {customer.joinedAt}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={toggleStatus}
            className="px-4 py-2 rounded-xl bg-white border border-[#EAEAEA] text-xs font-semibold text-[#1C1C1C] hover:border-[#D2622A]"
          >
            {customer.status === 'Active' ? 'Deactivate Account' : 'Activate Account'}
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-white rounded-2xl border border-[#EAEAEA] p-4">
            <p className="text-xs text-[#7A4A22]">Total Orders</p>
            <p className="text-2xl font-bold text-[#1C1C1C] mt-1">{customer.ordersCount}</p>
          </div>
          <div className="bg-white rounded-2xl border border-[#EAEAEA] p-4">
            <p className="text-xs text-[#7A4A22]">Total Revenue</p>
            <p className="text-2xl font-bold text-[#1C1C1C] mt-1">
              {formatPrice(customer.totalSpent)}
            </p>
          </div>
          <div className="bg-white rounded-2xl border border-[#EAEAEA] p-4">
            <p className="text-xs text-[#7A4A22]">Avg Order Value</p>
            <p className="text-2xl font-bold text-[#D2622A] mt-1">
              {formatPrice(Math.round(customer.totalSpent / Math.max(1, customer.ordersCount)))}
            </p>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-[#EAEAEA] p-5 space-y-3">
          <h2 className="text-base font-semibold text-[#1C1C1C]">Contact & Recent Orders</h2>
          <p className="text-xs text-[#7A4A22]">
            {customer.email} • +91 {customer.mobile} • {customer.city}
          </p>
          <div className="divide-y divide-[#EAEAEA] pt-2">
            {adminOrders.slice(0, 3).map((ord) => (
              <div key={ord.id} className="py-2.5 flex items-center justify-between text-xs">
                <Link to={`/admin/orders/${ord.id}`} className="font-semibold text-[#D2622A]">
                  #{ord.id}
                </Link>
                <span>{ord.date}</span>
                <span className="font-semibold">{formatPrice(ord.total)}</span>
                <StatusBadge status={ord.status} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
