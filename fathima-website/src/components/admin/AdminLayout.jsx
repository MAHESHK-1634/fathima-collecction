import { useMemo, useState } from 'react';
import AdminSidebar from './AdminSidebar';
import AdminHeader from './AdminHeader';
import ToastContainer from '../feedback/Toast';
import { useAdmin } from '../../context/AdminContext';
import { isCompletedOrder } from '../../utils/orderStatus';

export default function AdminLayout({ breadcrumb = 'Dashboard', children }) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { unreadCount, adminOrders, adminReturns } = useAdmin();

  const badges = useMemo(() => {
    const pendingOrders = adminOrders.filter(
      (o) => !isCompletedOrder(o) && o.status !== 'Cancelled' && o.status !== 'Returned'
    ).length;
    const completedOrders = adminOrders.filter(isCompletedOrder).length;
    const pendingReturns = adminReturns.filter(
      (r) => r.status === 'Pending' || r.status === 'Requested'
    ).length;
    return {
      pendingOrders,
      completedOrders,
      pendingReturns,
      unreadAlerts: unreadCount,
    };
  }, [adminOrders, adminReturns, unreadCount]);

  return (
    <div className="min-h-screen bg-[#F7F7F7] text-[#1C1C1C] flex overflow-x-clip">
      <AdminSidebar
        collapsed={collapsed}
        mobileOpen={mobileOpen}
        onCloseMobile={() => setMobileOpen(false)}
        badges={badges}
      />

      <div className="flex-1 min-w-0 flex flex-col">
        <AdminHeader
          breadcrumb={breadcrumb}
          collapsed={collapsed}
          onToggleCollapse={() => setCollapsed((v) => !v)}
          onOpenMobileSidebar={() => setMobileOpen(true)}
        />

        <main className="flex-1 min-w-0 p-3.5 sm:p-6 lg:p-7 max-w-[1440px] w-full mx-auto">
          {children}
        </main>
      </div>

      <ToastContainer />
    </div>
  );
}
