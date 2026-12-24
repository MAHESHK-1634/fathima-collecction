import { useMemo, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Download,
  BarChart3,
  IndianRupee,
  ShoppingBag,
  Users,
  Boxes,
  AlertTriangle,
} from 'lucide-react';
import { useAdmin } from '../../../context/AdminContext';
import { useToast } from '../../../context/ToastContext';
import { formatPrice } from '../../../utils/formatPrice';
import { SALES_SERIES } from '../../../data/adminData';
import AdminLayout from '../../../components/admin/AdminLayout';
import DashboardStatCard from '../../../components/admin/DashboardStatCard';
import ChartCard from '../../../components/admin/ChartCard';
import StatusBadge from '../../../components/admin/StatusBadge';
import AdminSelect from '../../../components/admin/AdminSelect';

const REPORT_TABS = [
  { id: 'sales', label: 'Sales', to: '/admin/reports/sales' },
  { id: 'products', label: 'Products', to: '/admin/reports/products' },
  { id: 'inventory', label: 'Inventory', to: '/admin/reports/inventory' },
  { id: 'customers', label: 'Customers', to: '/admin/reports/customers' },
  { id: 'revenue', label: 'Revenue', to: '/admin/reports/revenue' },
];

const TITLES = {
  sales: 'Sales Reports',
  products: 'Product Performance Reports',
  inventory: 'Inventory Valuation Reports',
  customers: 'Customer Insights Reports',
  revenue: 'Revenue & Tax Summary Reports',
};

export default function AdminReportsPage() {
  const { pathname } = useLocation();
  const { adminProducts, adminOrders, adminCustomers } = useAdmin();
  const { showToast } = useToast();
  const [range, setRange] = useState('This Month');

  const rawSection = pathname.split('/').pop() || 'sales';
  const section = REPORT_TABS.some((t) => t.id === rawSection) ? rawSection : 'sales';

  const metrics = useMemo(() => {
    const grossSales =
      adminOrders.reduce((s, o) => s + (o.subtotal || o.total || 0), 0) + 298000;
    const discounts = Math.round(grossSales * 0.11);
    const shippingRevenue = adminOrders.reduce((s, o) => s + (o.shippingCharge || 0), 0) + 4200;
    const netRevenue = grossSales - discounts;
    const avgOrder = Math.round(
      adminOrders.reduce((s, o) => s + (o.total || 0), 0) / Math.max(1, adminOrders.length)
    );
    const totalStock = adminProducts.reduce((s, p) => s + (p.stockCount || 0), 0);
    const stockValuation = adminProducts.reduce(
      (s, p) => s + (p.stockCount || 0) * (p.price || 0),
      0
    );
    const lowStockCount = adminProducts.filter((p) => (p.stockCount || 0) <= 8).length;
    const totalSpent = adminCustomers.reduce((s, c) => s + (c.totalSpent || 0), 0);
    const avgCustomerSpend = Math.round(totalSpent / Math.max(1, adminCustomers.length));

    return {
      grossSales,
      discounts,
      shippingRevenue,
      netRevenue,
      avgOrder,
      totalStock,
      stockValuation,
      lowStockCount,
      totalSpent,
      avgCustomerSpend,
    };
  }, [adminOrders, adminProducts, adminCustomers]);

  const exportReportCsv = () => {
    let rows = [];
    if (section === 'inventory') {
      rows = [
        'SKU,Product,Category,Stock Count,Unit Price,Valuation',
        ...adminProducts.map(
          (p) =>
            `"${p.sku}","${p.name}","${p.category}",${p.stockCount},${p.price},${
              p.stockCount * p.price
            }`
        ),
      ];
    } else if (section === 'customers') {
      rows = [
        'Customer ID,Name,Email,City,Orders,Total Spent,Status',
        ...adminCustomers.map(
          (c) =>
            `"${c.id}","${c.name}","${c.email}","${c.city}",${c.ordersCount},${c.totalSpent},"${c.status}"`
        ),
      ];
    } else {
      rows = [
        'Metric,Value',
        `Report Type,${TITLES[section]}`,
        `Date Range,${range}`,
        `Gross Sales,${metrics.grossSales}`,
        `Discounts,${metrics.discounts}`,
        `Shipping Revenue,${metrics.shippingRevenue}`,
        `Net Revenue,${metrics.netRevenue}`,
      ];
    }

    const blob = new Blob([rows.join('\n')], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `fathima-${section}-report.csv`;
    a.click();
    URL.revokeObjectURL(url);
    showToast(`Exported ${section} report CSV`, 'success');
  };

  return (
    <AdminLayout breadcrumb={TITLES[section]}>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-[#1C1C1C]">{TITLES[section]}</h1>
            <p className="text-xs sm:text-sm text-[#7A4A22]">
              Demonstration analytics &amp; CSV export across {range}.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <AdminSelect
              variant="white"
              align="right"
              value={range}
              onChange={setRange}
              options={['Today', 'Last 7 Days', 'Last 30 Days', 'This Month', 'This Year']}
              className="min-w-[140px]"
              ariaLabel="Report date range"
            />
            <button
              type="button"
              onClick={exportReportCsv}
              className="inline-flex items-center gap-1.5 px-4 h-10 rounded-xl bg-[#D2622A] text-white text-xs font-semibold shrink-0"
            >
              <Download className="w-4 h-4" /> Export CSV
            </button>
          </div>
        </div>

        {/* Report Section Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
          {REPORT_TABS.map((tab) => (
            <Link
              key={tab.id}
              to={tab.to}
              className={`shrink-0 px-4 py-2 rounded-full text-xs font-semibold border transition-colors ${
                section === tab.id
                  ? 'bg-[#1C1C1C] text-white border-[#1C1C1C]'
                  : 'bg-white text-[#7A4A22] border-[#EAEAEA] hover:border-[#D2622A]'
              }`}
            >
              {tab.label} Reports
            </Link>
          ))}
        </div>

        {/* Dynamic KPI Strip */}
        {section === 'inventory' ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <DashboardStatCard
              title="Total Stock Units"
              value={metrics.totalStock}
              change={`${adminProducts.length} SKUs`}
              icon={Boxes}
            />
            <DashboardStatCard
              title="Retail Valuation"
              value={formatPrice(metrics.stockValuation)}
              change="Current inventory"
              icon={IndianRupee}
              accentClass="bg-[#2E9E5B]/10 text-[#2E9E5B]"
            />
            <DashboardStatCard
              title="Low / Critical Stock"
              value={metrics.lowStockCount}
              change="≤ 8 units left"
              positive={false}
              icon={AlertTriangle}
              accentClass="bg-[#E8A317]/15 text-[#9A6600]"
            />
            <DashboardStatCard
              title="Active Catalog"
              value={adminProducts.length}
              change="Live products"
              icon={ShoppingBag}
            />
          </div>
        ) : section === 'customers' ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <DashboardStatCard
              title="Total Customers"
              value={adminCustomers.length}
              change="Registered demo base"
              icon={Users}
            />
            <DashboardStatCard
              title="Customer Lifetime Value"
              value={formatPrice(metrics.totalSpent)}
              change="Cumulative spend"
              icon={IndianRupee}
              accentClass="bg-[#2E9E5B]/10 text-[#2E9E5B]"
            />
            <DashboardStatCard
              title="Average Spend"
              value={formatPrice(metrics.avgCustomerSpend)}
              change="Per shopper"
              icon={BarChart3}
            />
            <DashboardStatCard
              title="Active Shoppers"
              value={adminCustomers.filter((c) => c.status === 'Active').length}
              change="Verified status"
              icon={Users}
            />
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <DashboardStatCard
              title="Gross Sales"
              value={formatPrice(metrics.grossSales)}
              change="+14.2%"
              icon={IndianRupee}
            />
            <DashboardStatCard
              title="Net Revenue"
              value={formatPrice(metrics.netRevenue)}
              change="After discounts"
              icon={BarChart3}
              accentClass="bg-[#2E9E5B]/10 text-[#2E9E5B]"
            />
            <DashboardStatCard
              title={section === 'revenue' ? 'Shipping Revenue' : 'Avg Order Value'}
              value={formatPrice(
                section === 'revenue' ? metrics.shippingRevenue : metrics.avgOrder
              )}
              change={range}
              icon={ShoppingBag}
            />
            <DashboardStatCard
              title={section === 'revenue' ? 'Discounts Applied' : 'Orders Tracked'}
              value={
                section === 'revenue'
                  ? formatPrice(metrics.discounts)
                  : adminOrders.length
              }
              change={section === 'revenue' ? 'Coupons & offers' : 'Fulfilment queue'}
              icon={Users}
            />
          </div>
        )}

        <ChartCard salesSeries={SALES_SERIES} dateFactor={1} />

        {/* Dynamic Detail Table */}
        <div className="bg-white rounded-2xl border border-[#EAEAEA] p-5 space-y-3">
          <h2 className="text-base font-semibold text-[#1C1C1C]">
            {section === 'customers'
              ? `Top Customers (${range})`
              : section === 'inventory'
              ? `Inventory Valuation Breakdown (${range})`
              : `Top Performing Catalog Items (${range})`}
          </h2>

          {section === 'customers' ? (
            <div className="divide-y divide-[#EAEAEA]">
              {adminCustomers.map((c) => (
                <div
                  key={c.id}
                  className="py-3 flex items-center justify-between gap-3 text-xs sm:text-sm"
                >
                  <div>
                    <p className="font-semibold text-[#1C1C1C]">{c.name}</p>
                    <p className="text-[11px] text-[#7A4A22]">
                      {c.city} • {c.ordersCount} orders
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <StatusBadge status={c.status} />
                    <span className="font-semibold">{formatPrice(c.totalSpent)}</span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="divide-y divide-[#EAEAEA]">
              {adminProducts.slice(0, 8).map((p) => (
                <div
                  key={p.id}
                  className="py-3 flex items-center justify-between gap-3 text-xs sm:text-sm"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <img
                      src={p.images[0]}
                      alt={p.name}
                      className="w-10 h-12 rounded-lg object-cover object-top shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="font-medium text-[#1C1C1C] truncate">{p.name}</p>
                      <p className="text-[11px] text-[#7A4A22]">
                        {p.category} • Stock: {p.stockCount} • SKU: {p.sku}
                      </p>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="font-semibold">
                      {formatPrice(
                        section === 'inventory' ? p.price * (p.stockCount || 0) : p.price * 8
                      )}
                    </p>
                    <p className="text-[11px] text-[#2E9E5B]">
                      {section === 'inventory'
                        ? `${p.stockCount} units`
                        : `${p.reviewCount} engagements`}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </AdminLayout>
  );
}
