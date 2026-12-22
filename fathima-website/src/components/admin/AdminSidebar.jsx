import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  ShoppingBag,
  FolderTree,
  Boxes,
  Barcode,
  ClipboardList,
  Truck,
  RefreshCw,
  Users,
  TicketPercent,
  Sparkles,
  Image,
  MessageSquareHeart,
  CreditCard,
  Banknote,
  MapPinned,
  FileSpreadsheet,
  BarChart3,
  PackageSearch,
  Warehouse,
  UserCheck,
  PieChart,
  UserCog,
  ShieldCheck,
  Bell,
  History,
  Settings,
  ChevronDown,
  X,
} from 'lucide-react';
import { useAdmin } from '../../context/AdminContext';

const MENU_GROUPS = [
  {
    group: 'MAIN',
    items: [
      { label: 'Dashboard', to: '/admin/dashboard', icon: LayoutDashboard, perm: 'dashboard' },
    ],
  },
  {
    group: 'CATALOG',
    items: [
      { label: 'Products', to: '/admin/products', icon: ShoppingBag, perm: 'products' },
      { label: 'Categories', to: '/admin/categories', icon: FolderTree, perm: 'categories' },
      { label: 'Inventory', to: '/admin/inventory', icon: Boxes, perm: 'inventory' },
      { label: 'SKU Management', to: '/admin/sku', icon: Barcode, perm: 'sku' },
    ],
  },
  {
    group: 'SALES',
    items: [
      { label: 'Orders', to: '/admin/orders', icon: ClipboardList, perm: 'orders', badgeKey: 'pendingOrders' },
      { label: 'Delivery', to: '/admin/delivery', icon: Truck, perm: 'delivery' },
      { label: 'Returns & Exchanges', to: '/admin/returns', icon: RefreshCw, perm: 'returns', badgeKey: 'pendingReturns' },
      { label: 'Customers', to: '/admin/customers', icon: Users, perm: 'customers' },
    ],
  },
  {
    group: 'MARKETING',
    items: [
      { label: 'Coupons', to: '/admin/coupons', icon: TicketPercent, perm: 'coupons' },
      { label: 'Promotions', to: '/admin/promotions', icon: Sparkles, perm: 'coupons' },
      { label: 'Homepage Content', to: '/admin/content', icon: Image, perm: 'content' },
      { label: 'Reviews & Ratings', to: '/admin/reviews', icon: MessageSquareHeart, perm: 'reviews' },
    ],
  },
  {
    group: 'FINANCE',
    items: [
      { label: 'Payments', to: '/admin/payments', icon: CreditCard, perm: 'payments' },
      { label: 'COD Management', to: '/admin/cod', icon: Banknote, perm: 'cod' },
      { label: 'Shipping Charges', to: '/admin/shipping', icon: MapPinned, perm: 'shipping' },
      { label: 'Invoices', to: '/admin/invoices', icon: FileSpreadsheet, perm: 'invoices' },
    ],
  },
  {
    group: 'ANALYTICS',
    items: [
      { label: 'Sales Reports', to: '/admin/reports/sales', icon: BarChart3, perm: 'reports' },
      { label: 'Product Reports', to: '/admin/reports/products', icon: PackageSearch, perm: 'reports' },
      { label: 'Inventory Reports', to: '/admin/reports/inventory', icon: Warehouse, perm: 'reports' },
      { label: 'Customer Reports', to: '/admin/reports/customers', icon: UserCheck, perm: 'reports' },
      { label: 'Revenue Reports', to: '/admin/reports/revenue', icon: PieChart, perm: 'reports' },
    ],
  },
  {
    group: 'MANAGEMENT',
    items: [
      { label: 'Staff Accounts', to: '/admin/staff', icon: UserCog, perm: 'staff' },
      { label: 'Roles & Permissions', to: '/admin/roles', icon: ShieldCheck, perm: 'roles' },
      { label: 'Notifications', to: '/admin/notifications', icon: Bell, perm: 'notifications', badgeKey: 'unreadAlerts' },
      { label: 'Activity Logs', to: '/admin/activity-logs', icon: History, perm: 'staff' },
    ],
  },
  {
    group: 'CONFIGURATION',
    items: [
      { label: 'Website Settings', to: '/admin/settings', icon: Settings, perm: 'settings' },
    ],
  },
];

export default function AdminSidebar({
  collapsed,
  mobileOpen,
  onCloseMobile,
  badges = {},
}) {
  const { pathname } = useLocation();
  const { hasPermission } = useAdmin();
  const [collapsedGroups, setCollapsedGroups] = useState({});

  const toggleGroup = (group) => {
    setCollapsedGroups((prev) => ({ ...prev, [group]: !prev[group] }));
  };

  const renderContent = (isMobile = false) => (
    <div className="flex flex-col h-full bg-[#241811] text-[#FDF3EA] border-r border-[#3B281C]">
      {/* Brand Header */}
      <div className="h-16 px-4 flex items-center justify-between border-b border-[#3B281C] shrink-0">
        <Link to="/admin/dashboard" className="flex items-center gap-2.5 min-w-0">
          <span className="w-9 h-9 rounded-xl bg-[#D2622A] text-white font-serif text-lg font-semibold flex items-center justify-center shrink-0 shadow-sm">
            F
          </span>
          {(!collapsed || isMobile) && (
            <div className="min-w-0 leading-none">
              <p className="font-serif text-base font-semibold text-white truncate">
                FATHIMA
              </p>
              <p className="text-[9px] font-semibold tracking-[0.2em] uppercase text-[#F4C762] mt-0.5">
                Admin Suite
              </p>
            </div>
          )}
        </Link>

        {isMobile && (
          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Close sidebar"
            className="w-9 h-9 rounded-lg hover:bg-white/10 flex items-center justify-center text-[#FDF3EA]"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Navigation Groups */}
      <nav aria-label="Admin navigation" className="flex-1 overflow-y-auto p-3 space-y-4">
        {MENU_GROUPS.map((grp) => {
          const visibleItems = grp.items.filter((item) => hasPermission(item.perm));
          if (visibleItems.length === 0) return null;
          const isGroupCollapsed = collapsedGroups[grp.group];

          return (
            <div key={grp.group} className="space-y-1">
              {(!collapsed || isMobile) && (
                <button
                  type="button"
                  onClick={() => toggleGroup(grp.group)}
                  className="w-full flex items-center justify-between px-2.5 py-1 text-[10px] font-bold tracking-[0.16em] text-[#F4C762]/80 hover:text-white"
                >
                  <span>{grp.group}</span>
                  <ChevronDown
                    className={`w-3 h-3 transition-transform ${
                      isGroupCollapsed ? '-rotate-90' : ''
                    }`}
                  />
                </button>
              )}

              {!isGroupCollapsed && (
                <div className="space-y-0.5">
                  {visibleItems.map((item) => {
                    const Icon = item.icon;
                    const active = pathname === item.to || pathname.startsWith(`${item.to}/`);
                    const badgeVal = item.badgeKey ? badges[item.badgeKey] : 0;

                    return (
                      <Link
                        key={item.to}
                        to={item.to}
                        onClick={isMobile ? onCloseMobile : undefined}
                        title={collapsed && !isMobile ? item.label : undefined}
                        className={`flex items-center justify-between gap-2.5 px-3 py-2.5 rounded-xl text-[13px] font-medium transition-colors min-h-[40px] ${
                          active
                            ? 'bg-[#D2622A] text-white font-semibold shadow-sm'
                            : 'text-[#FDF3EA]/80 hover:bg-white/10 hover:text-white'
                        }`}
                      >
                        <span className="flex items-center gap-2.5 min-w-0">
                          <Icon className="w-4 h-4 shrink-0" />
                          {(!collapsed || isMobile) && (
                            <span className="truncate">{item.label}</span>
                          )}
                        </span>

                        {(!collapsed || isMobile) && badgeVal > 0 && (
                          <span
                            className={`px-1.5 py-0.5 min-w-[20px] text-center rounded-full text-[10px] font-semibold ${
                              active
                                ? 'bg-white text-[#D2622A]'
                                : 'bg-[#E8A317] text-[#1C1C1C]'
                            }`}
                          >
                            {badgeVal}
                          </span>
                        )}
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </nav>
    </div>
  );

  return (
    <>
      <aside
        className={`hidden lg:block shrink-0 transition-all duration-300 sticky top-0 h-screen ${
          collapsed ? 'w-[74px]' : 'w-64'
        }`}
      >
        {renderContent(false)}
      </aside>

      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden flex"
          role="dialog"
          aria-modal="true"
          aria-label="Admin navigation drawer"
        >
          <div
            className="fixed inset-0 bg-[#1C1C1C]/55 backdrop-blur-xs"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <aside className="relative z-10 w-72 max-w-[85vw] h-full shadow-elevated">
            {renderContent(true)}
          </aside>
        </div>
      )}
    </>
  );
}
