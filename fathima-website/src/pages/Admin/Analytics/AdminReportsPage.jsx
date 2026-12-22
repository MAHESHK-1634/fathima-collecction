import { useMemo, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Download, BarChart3, IndianRupee, ShoppingBag, Users } from 'lucide-react';
import { useAdmin } from '../../../context/AdminContext';
import { useToast } from '../../../context/ToastContext';
import { formatPrice } from '../../../utils/formatPrice';
import { SALES_SERIES } from '../../../data/adminData';
import AdminLayout from '../../../components/admin/AdminLayout';
import DashboardStatCard from '../../../components/admin/DashboardStatCard';
import ChartCard from '../../../components/admin/ChartCard';

export default function AdminReportsPage() {
  const { pathname } = useLocation();
  const { adminProducts, adminOrders, adminCustomers } = useAdmin();
  const { showToast } = useToast();
  const [range, setRange] = useState('This Month');

  const section = pathname.split('/').pop() || 'sales';
  const titles = {
    sales: 'Sales Reports',
    products: 'Product Performance Reports',
    inventory: 'Inventory Valuation Reports',
    customers: 'Customer Insights Reports',
    revenue: 'Revenue & Tax Summary Reports',
  };

  const grossSales = useMemo(
    () => adminOrders.reduce((s, o) => s + (o.subtotal || o.total || 0), 0) + 298000,
    [adminOrders]
  );
  const discounts = Math.round(grossSales * 0.11);
  const netRevenue = grossSales - discounts;

  const exportReportCsv = () => {
    const csv = [
      'Metric,Value',
      `Report Type,${titles[section] || 'Sales Report'}`,
      `Date Range,${range}`,
      `Gross Sales,${grossSales}`,
      `Discounts,${discounts}`,
      `Net Revenue,${netRevenue}`,
      `Total Products,${adminProducts.length}`,
      `Total Customers,${adminCustomers.length}`,
    ].join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `fathima-${section}-report.csv`;
    a.click();
    URL.revokeObjectURL(url);
    showToast(`Exported ${section} report CSV`, 'success');
  };

  return (
    <AdminLayout breadcrumb={titles[section] || 'Reports'}>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-[#1C1C1C]">
              {titles[section] || 'Analytics & Reports'}
            </h1>
            <p className="text-xs sm:text-sm text-[#7A4A22]">
              Demonstration analytics & CSV export across {range}.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <select
              value={range}
              onChange={(e) => setRange(e.target.value)}
              className="h-10 px-3 rounded-xl bg-white border border-[#EAEAEA] text-xs font-medium"
            >
              {['Today', 'Last 7 Days', 'Last 30 Days', 'This Month', 'This Year'].map((r) => (
                <option key={r}>{r}</option>
              ))}
            </select>
            <button
              type="button"
              onClick={exportReportCsv}
              className="inline-flex items-center gap-1.5 px-4 h-10 rounded-xl bg-[#D2622A] text-white text-xs font-semibold"
            >
              <Download className="w-4 h-4" /> Export CSV
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <DashboardStatCard
            title="Gross Sales"
            value={formatPrice(grossSales)}
            change="+14.2%"
            icon={IndianRupee}
          />
          <DashboardStatCard
            title="Net Revenue"
            value={formatPrice(netRevenue)}
            change="After discounts"
            icon={BarChart3}
            accentClass="bg-[#2E9E5B]/10 text-[#2E9E5B]"
          />
          <DashboardStatCard
            title="Active Products"
            value={adminProducts.length}
            change="Catalog items"
            icon={ShoppingBag}
          />
          <DashboardStatCard
            title="Customers"
            value={adminCustomers.length}
            change="Returning + New"
            icon={Users}
          />
        </div>

        <ChartCard salesSeries={SALES_SERIES} dateFactor={1} />

        <div className="bg-white rounded-2xl border border-[#EAEAEA] p-5 space-y-3">
          <h2 className="text-base font-semibold text-[#1C1C1C]">
            Top Performing Catalog Items ({range})
          </h2>
          <div className="divide-y divide-[#EAEAEA]">
            {adminProducts.slice(0, 6).map((p) => (
              <div key={p.id} className="py-3 flex items-center justify-between gap-3 text-xs sm:text-sm">
                <div className="flex items-center gap-3 min-w-0">
                  <img
                    src={p.images[0]}
                    alt={p.name}
                    className="w-10 h-12 rounded-lg object-cover object-top shrink-0"
                  />
                  <div className="min-w-0">
                    <p className="font-medium text-[#1C1C1C] truncate">{p.name}</p>
                    <p className="text-[11px] text-[#7A4A22]">{p.category} • Stock: {p.stockCount}</p>
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <p className="font-semibold">{formatPrice(p.price * 8)}</p>
                  <p className="text-[11px] text-[#2E9E5B]">{p.reviewCount} engagements</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
