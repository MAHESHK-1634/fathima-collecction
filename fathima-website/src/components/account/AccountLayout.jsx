import { Link, Navigate, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  User,
  MapPin,
  Package,
  RefreshCw,
  Bell,
  Star,
  LogOut,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import Breadcrumbs from '../common/Breadcrumbs';

const ACCOUNT_NAV = [
  { label: 'Dashboard', to: '/account', icon: LayoutDashboard, exact: true },
  { label: 'My Profile', to: '/account/profile', icon: User },
  { label: 'Addresses', to: '/account/addresses', icon: MapPin },
  { label: 'My Orders', to: '/account/orders', icon: Package },
  { label: 'Returns & Exchange', to: '/account/returns', icon: RefreshCw },
  { label: 'Notifications', to: '/account/notifications', icon: Bell },
  { label: 'My Reviews', to: '/account/reviews', icon: Star },
];

export default function AccountLayout({ title, children }) {
  const location = useLocation();
  const { user, isAuthenticated, logout, unreadNotificationCount } = useAuth();
  const { showToast } = useToast();

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location.pathname }} replace />;
  }

  return (
    <div className="py-3 sm:py-10">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 space-y-3 sm:space-y-6">
        <Breadcrumbs items={[{ label: 'My Account', to: '/account' }, { label: title }]} />

        {/* Mobile Horizontal Tabs */}
        <div className="lg:hidden flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 -mx-3 px-3">
          {ACCOUNT_NAV.map((item) => {
            const Icon = item.icon;
            const active = item.exact
              ? location.pathname === item.to
              : location.pathname.startsWith(item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-medium border transition-colors min-h-[38px] ${
                  active
                    ? 'bg-[#D2622A] text-white border-[#D2622A]'
                    : 'bg-white text-[#7A4A22] border-[#EFE2D5]'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{item.label}</span>
                {item.to === '/account/notifications' && unreadNotificationCount > 0 && (
                  <span
                    className={`px-1.5 py-0.5 rounded-full text-[10px] font-semibold ${
                      active ? 'bg-white text-[#D2622A]' : 'bg-[#D2622A] text-white'
                    }`}
                  >
                    {unreadNotificationCount}
                  </span>
                )}
              </Link>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-7 items-start">
          {/* Desktop Sidebar */}
          <aside className="hidden lg:block lg:col-span-3 bg-white rounded-[24px] border border-[#EFE2D5] p-5 shadow-card sticky top-24 space-y-5">
            <div className="flex items-center gap-3 pb-4 border-b border-[#EFE2D5]">
              <img
                src={user.photo || '/images/prod-cream-top.jpg'}
                alt={user.name}
                className="w-12 h-12 rounded-full object-cover object-top border border-[#EFE2D5]"
              />
              <div className="min-w-0">
                <p className="text-sm font-semibold text-[#1C1C1C] truncate">{user.name}</p>
                <p className="text-xs text-[#7A4A22] truncate">{user.email}</p>
              </div>
            </div>

            <nav className="space-y-1">
              {ACCOUNT_NAV.map((item) => {
                const Icon = item.icon;
                const active = item.exact
                  ? location.pathname === item.to
                  : location.pathname.startsWith(item.to);
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                      active
                        ? 'bg-[#FDF3EA] text-[#D2622A]'
                        : 'text-[#1C1C1C] hover:bg-[#FDF3EA]/60'
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <Icon className="w-4 h-4" />
                      <span>{item.label}</span>
                    </span>
                    {item.to === '/account/notifications' && unreadNotificationCount > 0 && (
                      <span className="px-2 py-0.5 rounded-full bg-[#D2622A] text-white text-[10px] font-semibold">
                        {unreadNotificationCount}
                      </span>
                    )}
                  </Link>
                );
              })}
            </nav>

            <button
              type="button"
              onClick={() => {
                logout();
                showToast('Signed out successfully', 'info');
              }}
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-full border border-[#EFE2D5] text-xs font-semibold text-[#D64545] hover:bg-[#D64545]/10 transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out</span>
            </button>
          </aside>

          {/* Main Content */}
          <div className="lg:col-span-9 space-y-4 sm:space-y-6">{children}</div>
        </div>
      </div>
    </div>
  );
}
