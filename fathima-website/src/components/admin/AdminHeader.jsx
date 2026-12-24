import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Menu,
  PanelLeftClose,
  PanelLeftOpen,
  Search,
  Bell,
  ChevronRight,
  LogOut,
  ExternalLink,
  Shield,
  Clock,
} from 'lucide-react';
import { useAdmin } from '../../context/AdminContext';
import { useToast } from '../../context/ToastContext';
import { ADMIN_ROLES } from '../../data/adminData';
import AdminSelect from './AdminSelect';

export default function AdminHeader({
  breadcrumb = 'Dashboard',
  collapsed,
  onToggleCollapse,
  onOpenMobileSidebar,
}) {
  const navigate = useNavigate();
  const {
    adminUser,
    logoutAdmin,
    switchDemoRole,
    notifications,
    unreadCount,
    markNotificationRead,
    markAllNotificationsRead,
  } = useAdmin();
  const { showToast } = useToast();

  const [searchQuery, setSearchQuery] = useState('');
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const handleGlobalSearch = (e) => {
    e.preventDefault();
    const q = searchQuery.trim().toLowerCase();
    if (!q) return;
    if (q.includes('order') || q.includes('flc-2026')) navigate('/admin/orders');
    else if (q.includes('return') || q.includes('ret-')) navigate('/admin/returns');
    else if (q.includes('stock') || q.includes('inv')) navigate('/admin/inventory');
    else if (q.includes('cust')) navigate('/admin/customers');
    else if (q.includes('coupon') || q.includes('promo')) navigate('/admin/coupons');
    else if (q.includes('rev') || q.includes('rat')) navigate('/admin/reviews');
    else if (q.includes('invoice')) navigate('/admin/invoices');
    else if (q.includes('ship')) navigate('/admin/shipping');
    else if (q.includes('report') || q.includes('sale')) navigate('/admin/reports/sales');
    else if (q.includes('set')) navigate('/admin/settings');
    else navigate('/admin/products');
    showToast(`Navigated to matching admin section for "${searchQuery}"`, 'info');
    setSearchQuery('');
  };

  return (
    <header className="sticky top-0 z-30 h-16 bg-[#FDF3EA] border-b border-[#EFE2D5] px-4 sm:px-6 flex items-center justify-between gap-3">
      {/* Left: Toggles & Breadcrumb */}
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={onOpenMobileSidebar}
          aria-label="Open admin menu"
          className="lg:hidden w-10 h-10 rounded-xl bg-white border border-[#EFE2D5] flex items-center justify-center text-[#1C1C1C] hover:border-[#D2622A]"
        >
          <Menu className="w-5 h-5" />
        </button>

        <button
          type="button"
          onClick={onToggleCollapse}
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          className="hidden lg:flex w-9 h-9 rounded-xl bg-white border border-[#EFE2D5] items-center justify-center text-[#7A4A22] hover:border-[#D2622A] hover:text-[#1C1C1C]"
        >
          {collapsed ? (
            <PanelLeftOpen className="w-4 h-4" />
          ) : (
            <PanelLeftClose className="w-4 h-4" />
          )}
        </button>

        <nav aria-label="Admin breadcrumb" className="flex items-center gap-1.5 text-xs min-w-0">
          <Link to="/admin/dashboard" className="text-[#7A4A22] hover:text-[#D2622A]">
            Admin
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-[#7A4A22]/45 shrink-0" />
          <span className="font-semibold text-[#1C1C1C] truncate">{breadcrumb}</span>
        </nav>
      </div>

      {/* Center/Right: Search, Notifications, Profile */}
      <div className="flex items-center gap-2 sm:gap-3">
        <form onSubmit={handleGlobalSearch} className="hidden md:block relative w-64">
          <Search className="w-4 h-4 text-[#7A4A22]/70 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Jump to orders, products, SKU..."
            aria-label="Global admin search"
            className="w-full h-9 pl-9 pr-3 rounded-xl bg-white border border-[#EFE2D5] text-xs focus:outline-none focus:border-[#D2622A]"
          />
        </form>

        {/* Notifications Dropdown */}
        <div className="relative">
          <button
            type="button"
            onClick={() => {
              setNotifOpen((v) => !v);
              setProfileOpen(false);
            }}
            aria-label="Admin notifications"
            className="relative w-10 h-10 rounded-xl bg-white border border-[#EFE2D5] hover:border-[#D2622A] flex items-center justify-center text-[#1C1C1C]"
          >
            <Bell className="w-4 h-4" />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-[#D2622A] text-white text-[10px] font-bold flex items-center justify-center">
                {unreadCount}
              </span>
            )}
          </button>

          {notifOpen && (
            <div className="absolute -right-12 sm:right-0 mt-2 w-[min(20rem,calc(100vw-1.5rem))] bg-white rounded-2xl border border-[#EAEAEA] shadow-elevated p-3 space-y-2 z-50">
              <div className="flex items-center justify-between px-1 pb-2 border-b border-[#EAEAEA]">
                <span className="text-xs font-semibold text-[#1C1C1C]">
                  Notifications ({unreadCount} unread)
                </span>
                {unreadCount > 0 && (
                  <button
                    type="button"
                    onClick={markAllNotificationsRead}
                    className="text-[11px] font-medium text-[#D2622A] hover:underline"
                  >
                    Mark all read
                  </button>
                )}
              </div>

              <div className="max-h-64 overflow-y-auto space-y-1.5">
                {notifications.map((n) => (
                  <Link
                    key={n.id}
                    to={n.to || '/admin/dashboard'}
                    onClick={() => {
                      markNotificationRead(n.id);
                      setNotifOpen(false);
                    }}
                    className={`block p-2.5 rounded-xl text-xs transition-colors ${
                      n.read ? 'hover:bg-[#F7F7F7]' : 'bg-[#FDF3EA] hover:bg-[#F6DCC6]/50'
                    }`}
                  >
                    <p className="font-semibold text-[#1C1C1C]">{n.title}</p>
                    <p className="text-[11px] text-[#7A4A22] mt-0.5 line-clamp-2">{n.detail}</p>
                    <p className="text-[10px] text-[#7A4A22]/70 mt-1">{n.timestamp}</p>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Admin Profile Menu */}
        <div className="relative">
          <button
            type="button"
            onClick={() => {
              setProfileOpen((v) => !v);
              setNotifOpen(false);
            }}
            className="flex items-center gap-2.5 pl-1.5 pr-2.5 py-1 rounded-xl bg-white border border-[#EFE2D5] hover:border-[#D2622A] transition-colors"
          >
            <img
              src={adminUser?.avatar || '/images/prod-cream-top.jpg'}
              alt={adminUser?.name}
              className="w-7 h-7 rounded-lg object-cover object-top"
            />
            <div className="hidden sm:block text-left leading-tight">
              <p className="text-xs font-semibold text-[#1C1C1C]">{adminUser?.name}</p>
              <p className="text-[10px] font-medium text-[#D2622A]">{adminUser?.roleLabel}</p>
            </div>
          </button>

          {profileOpen && (
            <div className="absolute right-0 mt-2 w-64 bg-white rounded-2xl border border-[#EAEAEA] shadow-elevated p-3 space-y-2.5 z-50">
              <div className="px-2 pb-2 border-b border-[#EAEAEA]">
                <p className="text-xs font-semibold text-[#1C1C1C]">{adminUser?.name}</p>
                <p className="text-[11px] text-[#7A4A22] truncate">{adminUser?.email}</p>
              </div>

              <div className="px-2 space-y-1">
                <label className="text-[10px] font-semibold uppercase tracking-wider text-[#7A4A22] flex items-center gap-1">
                  <Shield className="w-3 h-3 text-[#D2622A]" /> Preview Role
                </label>
                <AdminSelect
                  size="sm"
                  value={adminUser?.roleId || 'super_admin'}
                  onChange={(val) => {
                    switchDemoRole(val);
                    showToast('Switched admin role preview', 'info');
                  }}
                  options={ADMIN_ROLES.map((r) => ({ value: r.id, label: r.name }))}
                  ariaLabel="Preview Role"
                />
              </div>

              <div className="pt-1 border-t border-[#EAEAEA] space-y-1 text-xs">
                <Link
                  to="/"
                  className="flex items-center gap-2 px-2.5 py-2 rounded-lg text-[#1C1C1C] hover:bg-[#F7F7F7]"
                >
                  <ExternalLink className="w-3.5 h-3.5 text-[#7A4A22]" />
                  <span>Open Customer Storefront</span>
                </Link>

                <button
                  type="button"
                  onClick={() => {
                    setProfileOpen(false);
                    logoutAdmin(true);
                    navigate('/admin/login');
                  }}
                  className="w-full flex items-center gap-2 px-2.5 py-2 rounded-lg text-[#7A4A22] hover:bg-[#FDF3EA]"
                >
                  <Clock className="w-3.5 h-3.5" />
                  <span>Simulate Session Timeout</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setProfileOpen(false);
                    logoutAdmin(false);
                    showToast('Signed out from Admin Portal', 'info');
                    navigate('/admin/login');
                  }}
                  className="w-full flex items-center gap-2 px-2.5 py-2 rounded-lg text-[#D64545] hover:bg-[#D64545]/10 font-medium"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Logout</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
