import { useMemo, useState } from 'react';
import AdminSidebar from './AdminSidebar';
import AdminHeader from './AdminHeader';
import ToastContainer from '../feedback/Toast';
import { useAdmin } from '../../context/AdminContext';
import { adminService } from '../../services/adminService';

export default function AdminLayout({ breadcrumb = 'Dashboard', children }) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { unreadCount } = useAdmin();

  const badges = useMemo(() => {
    const snap = adminService.getDashboardSnapshot(1);
    return {
      pendingOrders: snap.kpis.pendingOrders,
      pendingReturns: snap.kpis.returnRequests,
      unreadAlerts: unreadCount,
    };
  }, [unreadCount]);

  return (
    <div className="min-h-screen bg-[#F7F7F7] text-[#1C1C1C] flex">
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

        <main className="flex-1 p-4 sm:p-6 lg:p-7 max-w-[1440px] w-full mx-auto">
          {children}
        </main>
      </div>

      <ToastContainer />
    </div>
  );
}
