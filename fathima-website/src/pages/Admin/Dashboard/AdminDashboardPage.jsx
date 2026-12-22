import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  IndianRupee,
  ClipboardList,
  Users,
  ShoppingBag,
  Clock,
  CheckCircle2,
  RefreshCw,
  AlertTriangle,
  Calendar,
  Star,
  ArrowRight,
  History,
} from 'lucide-react';
import { DASHBOARD_DATE_FILTERS } from '../../../data/adminData';
import { adminService } from '../../../services/adminService';
import { useAdmin } from '../../../context/AdminContext';
import { formatPrice } from '../../../utils/formatPrice';
import AdminLayout from '../../../components/admin/AdminLayout';
import DashboardStatCard from '../../../components/admin/DashboardStatCard';
import ChartCard from '../../../components/admin/ChartCard';
import DataTable from '../../../components/admin/DataTable';
import StatusBadge from '../../../components/admin/StatusBadge';

export default function AdminDashboardPage() {
  const { activityLogs } = useAdmin();
  const [dateFilterId, setDateFilterId] = useState('30d');
  const [customStart, setCustomStart] = useState('2026-12-01');
  const [customEnd, setCustomEnd] = useState('2026-12-15');

  const activeFilter =
    DASHBOARD_DATE_FILTERS.find((f) => f.id === dateFilterId) || DASHBOARD_DATE_FILTERS[3];

  const snapshot = useMemo(
    () => adminService.getDashboardSnapshot(activeFilter.factor),
    [activeFilter.factor]
  );

  const { kpis } = snapshot;

  const statCards = [
    {
      title: 'Total Revenue',
      value: formatPrice(kpis.totalRevenue),
      change: '+14.2%',
      positive: true,
      comparison: activeFilter.comparison,
      icon: IndianRupee,
      accentClass: 'bg-[#FDF3EA] text-[#D2622A]',
    },
    {
      title: 'Total Orders',
      value: kpis.totalOrders,
      change: '+9.8%',
      positive: true,
      comparison: activeFilter.comparison,
      icon: ClipboardList,
      accentClass: 'bg-[#F6DCC6]/70 text-[#7A4A22]',
    },
    {
      title: 'Total Customers',
      value: kpis.totalCustomers,
      change: '+11.4%',
      positive: true,
      comparison: activeFilter.comparison,
      icon: Users,
      accentClass: 'bg-[#2E9E5B]/10 text-[#2E9E5B]',
    },
    {
      title: 'Total Products',
      value: kpis.totalProducts,
      change: '+4',
      positive: true,
      comparison: 'active SKUs',
      icon: ShoppingBag,
      accentClass: 'bg-[#FDF3EA] text-[#D2622A]',
    },
    {
      title: 'Pending Orders',
      value: kpis.pendingOrders,
      change: '-2',
      positive: true,
      comparison: 'needs fulfilment',
      icon: Clock,
      accentClass: 'bg-[#E8A317]/15 text-[#9A6600]',
    },
    {
      title: 'Completed Orders',
      value: kpis.completedOrders,
      change: '+12.1%',
      positive: true,
      comparison: activeFilter.comparison,
      icon: CheckCircle2,
      accentClass: 'bg-[#2E9E5B]/10 text-[#2E9E5B]',
    },
    {
      title: 'Return Requests',
      value: kpis.returnRequests,
      change: '+1',
      positive: false,
      comparison: 'pending review',
      icon: RefreshCw,
      accentClass: 'bg-[#F6DCC6] text-[#D2622A]',
    },
    {
      title: 'Low Stock Products',
      value: kpis.lowStockCount,
      change: `${kpis.lowStockCount} alerts`,
      positive: false,
      comparison: 'below threshold',
      icon: AlertTriangle,
      accentClass: 'bg-[#D64545]/10 text-[#D64545]',
    },
  ];

  const orderColumns = [
    {
      key: 'id',
      label: 'Order ID',
      render: (row) => (
        <Link
          to={`/admin/orders/${row.id}`}
          className="font-semibold text-[#D2622A] hover:underline"
        >
          #{row.id}
        </Link>
      ),
    },
    {
      key: 'customer',
      label: 'Customer',
      render: (row) => (
        <span className="font-medium text-[#1C1C1C]">
          {row.address?.fullName || 'Guest Customer'}
        </span>
      ),
    },
    { key: 'date', label: 'Date' },
    {
      key: 'items',
      label: 'Items',
      render: (row) => <span>{row.items?.length || 1}</span>,
    },
    {
      key: 'total',
      label: 'Amount',
      render: (row) => <span className="font-semibold">{formatPrice(row.total)}</span>,
    },
    {
      key: 'paymentMethod',
      label: 'Payment',
      render: (row) => <span className="text-xs text-[#7A4A22]">{row.paymentMethod}</span>,
    },
    {
      key: 'status',
      label: 'Status',
      render: (row) => <StatusBadge status={row.status} />,
    },
  ];

  return (
    <AdminLayout breadcrumb="Dashboard">
      <div className="space-y-6">
        {/* Header & Date Filter Controls */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-[#1C1C1C]">
              Business Overview
            </h1>
            <p className="text-xs sm:text-sm text-[#7A4A22] mt-0.5">
              Fathima Ladis Collection store metrics & operational summary (Demo Snapshot)
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="inline-flex items-center gap-2 bg-white border border-[#EAEAEA] rounded-xl px-3 py-2">
              <Calendar className="w-4 h-4 text-[#D2622A] shrink-0" />
              <select
                value={dateFilterId}
                onChange={(e) => setDateFilterId(e.target.value)}
                aria-label="Dashboard date range"
                className="bg-transparent text-xs sm:text-sm font-medium text-[#1C1C1C] focus:outline-none cursor-pointer"
              >
                {DASHBOARD_DATE_FILTERS.map((f) => (
                  <option key={f.id} value={f.id}>
                    {f.label}
                  </option>
                ))}
              </select>
            </div>

            {dateFilterId === 'custom' && (
              <div className="flex flex-wrap items-center gap-2 bg-white border border-[#EAEAEA] rounded-xl px-3 py-1.5 text-xs">
                <input
                  type="date"
                  value={customStart}
                  onChange={(e) => setCustomStart(e.target.value)}
                  className="bg-transparent focus:outline-none"
                  aria-label="Start date"
                />
                <span className="text-[#7A4A22]">to</span>
                <input
                  type="date"
                  value={customEnd}
                  onChange={(e) => setCustomEnd(e.target.value)}
                  className="bg-transparent focus:outline-none"
                  aria-label="End date"
                />
              </div>
            )}
          </div>
        </div>

        {/* 8 KPI Stat Cards */}
        <section
          aria-label="Key business statistics"
          className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {statCards.map((card) => (
            <DashboardStatCard key={card.title} {...card} />
          ))}
        </section>

        {/* Sales Chart + Revenue & Order Statistics */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
          <div className="xl:col-span-8">
            <ChartCard salesSeries={snapshot.salesSeries} dateFactor={activeFilter.factor} />
          </div>

          <div className="xl:col-span-4 space-y-5">
            {/* Revenue Overview */}
            <div className="bg-white rounded-2xl border border-[#EAEAEA] p-5 space-y-4">
              <h2 className="text-base font-semibold text-[#1C1C1C]">Revenue Overview</h2>
              <div className="space-y-2.5 text-xs sm:text-sm">
                <div className="flex justify-between">
                  <span className="text-[#7A4A22]">Gross Sales</span>
                  <span className="font-semibold text-[#1C1C1C]">
                    {formatPrice(Math.round(kpis.totalRevenue * 1.12))}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#7A4A22]">Coupon Discounts</span>
                  <span className="font-medium text-[#D64545]">
                    − {formatPrice(Math.round(kpis.totalRevenue * 0.12))}
                  </span>
                </div>
                <div className="flex justify-between pt-2 border-t border-[#EAEAEA]">
                  <span className="font-semibold text-[#1C1C1C]">Net Revenue</span>
                  <span className="font-bold text-[#2E9E5B]">
                    {formatPrice(kpis.totalRevenue)}
                  </span>
                </div>
              </div>
            </div>

            {/* Order Statistics */}
            <div className="bg-white rounded-2xl border border-[#EAEAEA] p-5 space-y-4">
              <h2 className="text-base font-semibold text-[#1C1C1C]">Order Statistics</h2>
              <div className="space-y-3">
                {[
                  { label: 'Delivered', pct: 74, color: 'bg-[#2E9E5B]' },
                  { label: 'In Transit / Shipped', pct: 16, color: 'bg-[#D2622A]' },
                  { label: 'Processing', pct: 7, color: 'bg-[#E8A317]' },
                  { label: 'Returns / Cancelled', pct: 3, color: 'bg-[#D64545]' },
                ].map((row) => (
                  <div key={row.label} className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span className="text-[#7A4A22]">{row.label}</span>
                      <span className="font-semibold text-[#1C1C1C]">{row.pct}%</span>
                    </div>
                    <div className="h-2 rounded-full bg-[#F7F7F7] overflow-hidden">
                      <div
                        className={`h-full rounded-full ${row.color}`}
                        style={{ width: `${row.pct}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Top-Selling Products + Best-Selling Categories */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <section className="lg:col-span-7 bg-white rounded-2xl border border-[#EAEAEA] p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-semibold text-[#1C1C1C]">Top-Selling Products</h2>
              <Link
                to="/admin/products"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#D2622A] hover:underline"
              >
                Manage Products <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
            <div className="divide-y divide-[#EAEAEA]">
              {snapshot.topSellingProducts.map((prod) => (
                <div key={prod.id} className="py-3 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <img
                      src={prod.images[0]}
                      alt={prod.name}
                      className="w-11 h-14 rounded-lg object-cover object-top bg-[#FDF3EA] shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="text-xs sm:text-sm font-medium text-[#1C1C1C] truncate">
                        {prod.name}
                      </p>
                      <p className="text-[11px] text-[#7A4A22]">
                        {prod.category} • SKU: {prod.sku}
                      </p>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-xs sm:text-sm font-semibold text-[#1C1C1C]">
                      {formatPrice(prod.price)}
                    </p>
                    <p className="text-[11px] text-[#7A4A22]">{prod.reviewCount} orders/reviews</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="lg:col-span-5 bg-white rounded-2xl border border-[#EAEAEA] p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-semibold text-[#1C1C1C]">Best-Selling Categories</h2>
              <Link
                to="/admin/categories"
                className="text-xs font-semibold text-[#D2622A] hover:underline"
              >
                View All →
              </Link>
            </div>
            <div className="space-y-3.5">
              {snapshot.bestSellingCategories.map((cat) => (
                <div key={cat.id} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-[#1C1C1C]">{cat.name}</span>
                    <span className="font-semibold text-[#7A4A22]">
                      {formatPrice(cat.revenue)} ({cat.ordersShare}%)
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-[#F7F7F7] overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[#D2622A]"
                      style={{ width: `${cat.ordersShare * 3}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Recent Orders Table */}
        <section className="bg-white rounded-2xl border border-[#EAEAEA] p-4 sm:p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold text-[#1C1C1C]">Recent Orders</h2>
            <Link
              to="/admin/orders"
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#D2622A] hover:underline"
            >
              All Orders <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <DataTable columns={orderColumns} data={snapshot.recentOrders} />
        </section>

        {/* Bottom Operational Grid: Low Stock Alerts, Pending Returns, Recent Customers, Latest Reviews, Admin Activity */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {/* Low Stock Alerts */}
          <section className="bg-white rounded-2xl border border-[#EAEAEA] p-5 space-y-3.5">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-semibold text-[#1C1C1C]">Low Stock Alerts</h2>
              <Link to="/admin/inventory" className="text-xs font-semibold text-[#D2622A]">
                Inventory →
              </Link>
            </div>
            <div className="space-y-2.5">
              {snapshot.lowStockProducts.map((p) => (
                <div
                  key={p.id}
                  className="p-3 rounded-xl bg-[#F7F7F7] flex items-center justify-between gap-2"
                >
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-[#1C1C1C] truncate">{p.name}</p>
                    <p className="text-[11px] text-[#7A4A22]">{p.sku}</p>
                  </div>
                  <StatusBadge status={p.stockCount === 0 ? 'Out of Stock' : 'Low Stock'} />
                </div>
              ))}
            </div>
          </section>

          {/* Pending Return Requests + Recent Customers */}
          <section className="bg-white rounded-2xl border border-[#EAEAEA] p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-semibold text-[#1C1C1C]">Return & Exchange Queue</h2>
              <Link to="/admin/returns" className="text-xs font-semibold text-[#D2622A]">
                Manage →
              </Link>
            </div>
            <div className="space-y-2.5">
              {snapshot.pendingReturns.map((r) => (
                <div
                  key={r.id}
                  className="p-3 rounded-xl bg-[#FDF3EA] border border-[#F6DCC6] flex items-start justify-between gap-2"
                >
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-[#1C1C1C] truncate">
                      {r.id} • {r.type}
                    </p>
                    <p className="text-[11px] text-[#7A4A22] truncate">{r.productName}</p>
                  </div>
                  <StatusBadge status={r.status} />
                </div>
              ))}
            </div>

            <div className="pt-2 border-t border-[#EAEAEA] space-y-2">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[#7A4A22]">
                  Recent Customers
                </h3>
                <Link to="/admin/customers" className="text-[11px] text-[#D2622A] font-semibold">
                  View All
                </Link>
              </div>
              {snapshot.recentCustomers.slice(0, 3).map((c) => (
                <div key={c.id} className="flex items-center justify-between text-xs py-1">
                  <span className="font-medium text-[#1C1C1C] truncate">{c.name}</span>
                  <span className="text-[#7A4A22] shrink-0">{formatPrice(c.totalSpent)}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Latest Reviews & Recent Admin Activity */}
          <section className="bg-white rounded-2xl border border-[#EAEAEA] p-5 space-y-4 md:col-span-2 xl:col-span-1">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-semibold text-[#1C1C1C]">Latest Reviews</h2>
              <Link to="/admin/reviews" className="text-xs font-semibold text-[#D2622A]">
                Moderate →
              </Link>
            </div>
            <div className="space-y-2.5">
              {snapshot.latestReviews.slice(0, 2).map((rev) => (
                <div key={rev.id} className="p-3 rounded-xl bg-[#F7F7F7] space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-[#1C1C1C]">{rev.customerName}</span>
                    <span className="inline-flex items-center gap-0.5 text-[#E8A317] font-semibold">
                      <Star className="w-3 h-3 fill-[#E8A317]" /> {rev.rating}
                    </span>
                  </div>
                  <p className="text-[11px] text-[#7A4A22] line-clamp-2">{rev.comment}</p>
                </div>
              ))}
            </div>

            <div className="pt-2 border-t border-[#EAEAEA] space-y-2">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[#7A4A22] flex items-center gap-1">
                  <History className="w-3.5 h-3.5 text-[#D2622A]" /> Recent Activity
                </h3>
                <Link
                  to="/admin/activity-logs"
                  className="text-[11px] text-[#D2622A] font-semibold"
                >
                  Logs
                </Link>
              </div>
              {activityLogs.slice(0, 3).map((log) => (
                <div key={log.id} className="text-[11px] py-1 border-b border-[#EAEAEA]/60 last:border-0">
                  <p className="font-medium text-[#1C1C1C]">{log.action}</p>
                  <p className="text-[#7A4A22]/80">
                    {log.module} • {log.record} • {log.timestamp}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </AdminLayout>
  );
}
