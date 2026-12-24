import { Link } from 'react-router-dom';
import { Package, Heart, MapPin, Bell, ArrowRight, LogOut } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useWishlist } from '../../context/WishlistContext';
import { useToast } from '../../context/ToastContext';
import { formatPrice } from '../../utils/formatPrice';
import AccountLayout from '../../components/account/AccountLayout';

export default function AccountDashboardPage() {
  const { user, orders, addresses, unreadNotificationCount, notifications, logout } = useAuth();
  const { wishlistCount } = useWishlist();
  const { showToast } = useToast();

  const stats = [
    {
      label: 'Total Orders',
      value: orders.length,
      to: '/account/orders',
      icon: Package,
    },
    {
      label: 'Wishlist Saved',
      value: wishlistCount,
      to: '/wishlist',
      icon: Heart,
    },
    {
      label: 'Saved Addresses',
      value: addresses.length,
      to: '/account/addresses',
      icon: MapPin,
    },
    {
      label: 'Unread Alerts',
      value: unreadNotificationCount,
      to: '/account/notifications',
      icon: Bell,
    },
  ];

  return (
    <AccountLayout title="Dashboard">
      <div className="bg-white rounded-[22px] sm:rounded-[24px] border border-[#EFE2D5] p-4 sm:p-8 shadow-soft flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <span className="font-script text-2xl text-[#D2622A]">Assalamu Alaikum & Welcome,</span>
          <h1 className="font-serif text-3xl text-[#1C1C1C]">{user?.name}</h1>
          <p className="text-xs sm:text-sm text-[#7A4A22]">
            {user?.email} • +91 {user?.mobile}
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <Link
            to="/account/profile"
            className="px-5 py-2.5 rounded-full bg-[#FDF3EA] border border-[#EFE2D5] text-xs font-semibold text-[#1C1C1C] hover:border-[#D2622A]"
          >
            Edit Profile
          </Link>
          <button
            type="button"
            onClick={() => {
              logout();
              showToast('Signed out', 'info');
            }}
            className="lg:hidden inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-[#EFE2D5] text-xs font-semibold text-[#D64545]"
          >
            <LogOut className="w-3.5 h-3.5" /> Sign Out
          </button>
        </div>
      </div>

      {/* Summary Shortcuts */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
        {stats.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.label}
              to={item.to}
              className="bg-white rounded-[20px] border border-[#EFE2D5] p-4 sm:p-5 shadow-card hover:border-[#D2622A] transition-colors space-y-2"
            >
              <div className="w-10 h-10 rounded-xl bg-[#FDF3EA] flex items-center justify-center text-[#D2622A]">
                <Icon className="w-5 h-5" />
              </div>
              <p className="font-serif text-2xl text-[#1C1C1C]">{item.value}</p>
              <p className="text-xs text-[#7A4A22]">{item.label}</p>
            </Link>
          );
        })}
      </div>

      {/* Recent Orders */}
      <div className="bg-white rounded-[22px] sm:rounded-[24px] border border-[#EFE2D5] p-4 sm:p-6 shadow-soft space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-serif text-xl sm:text-2xl text-[#1C1C1C]">Recent Orders</h2>
          <Link
            to="/account/orders"
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#D2622A] hover:underline"
          >
            View All <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="space-y-3">
          {orders.slice(0, 2).map((order) => (
            <Link
              key={order.id}
              to={`/account/orders/${order.id}`}
              className="flex items-center justify-between gap-3 p-3.5 sm:p-4 rounded-2xl bg-[#FDF3EA]/70 border border-[#EFE2D5] hover:border-[#D2622A] transition-colors"
            >
              <div className="flex items-center gap-3 min-w-0">
                <img
                  src={order.items?.[0]?.image}
                  alt={order.items?.[0]?.name}
                  className="w-12 h-16 rounded-xl object-cover object-top bg-[#F6DCC6] shrink-0"
                />
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[#1C1C1C] truncate">
                    Order #{order.id}
                  </p>
                  <p className="text-xs text-[#7A4A22] truncate">
                    {order.date} • {order.items?.length} item(s)
                  </p>
                </div>
              </div>
              <div className="text-right shrink-0">
                <span className="inline-block px-2.5 py-0.5 rounded-full bg-white border border-[#EFE2D5] text-[11px] font-semibold text-[#D2622A]">
                  {order.status}
                </span>
                <p className="text-sm font-semibold text-[#1C1C1C] mt-1">
                  {formatPrice(order.total)}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Latest Notifications */}
      <div className="bg-white rounded-[24px] border border-[#EFE2D5] p-6 shadow-soft space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="font-serif text-2xl text-[#1C1C1C]">Latest Updates</h2>
          <Link
            to="/account/notifications"
            className="text-xs font-semibold text-[#D2622A] hover:underline"
          >
            All Notifications →
          </Link>
        </div>
        {notifications.slice(0, 2).map((n) => (
          <div
            key={n.id}
            className="p-3.5 rounded-2xl bg-[#FDF3EA]/50 border border-[#EFE2D5] flex items-start justify-between gap-3"
          >
            <div>
              <p className="text-xs font-semibold text-[#1C1C1C]">{n.title}</p>
              <p className="text-xs text-[#7A4A22] mt-0.5">{n.message}</p>
            </div>
            <span className="text-[11px] text-[#7A4A22]/70 shrink-0">{n.timestamp}</span>
          </div>
        ))}
      </div>
    </AccountLayout>
  );
}
