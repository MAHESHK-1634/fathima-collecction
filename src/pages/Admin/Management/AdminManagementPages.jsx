import { Link } from 'react-router-dom';
import { Bell, CheckCheck, History } from 'lucide-react';
import { useAdmin } from '../../../context/AdminContext';
import AdminLayout from '../../../components/admin/AdminLayout';

export function AdminNotificationsPage() {
  const { notifications, unreadCount, markNotificationRead, markAllNotificationsRead } = useAdmin();

  return (
    <AdminLayout breadcrumb="Notifications">
      <div className="space-y-5 max-w-4xl">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-[#1C1C1C]">
              Admin Notification Centre ({unreadCount} unread)
            </h1>
            <p className="text-xs sm:text-sm text-[#7A4A22]">
              New orders, low stock warnings, return requests, and customer reviews.
            </p>
          </div>
          {unreadCount > 0 && (
            <button
              type="button"
              onClick={markAllNotificationsRead}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#FDF3EA] border border-[#F6DCC6] text-xs font-semibold text-[#D2622A]"
            >
              <CheckCheck className="w-4 h-4" /> Mark All Read
            </button>
          )}
        </div>

        <div className="space-y-3">
          {notifications.map((n) => (
            <Link
              key={n.id}
              to={n.to || '/admin/dashboard'}
              onClick={() => markNotificationRead(n.id)}
              className={`block p-4 rounded-2xl border transition-colors ${
                n.read
                  ? 'bg-white border-[#EAEAEA]'
                  : 'bg-[#FDF3EA] border-[#D2622A]/40'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <Bell className="w-4 h-4 text-[#D2622A] mt-0.5 shrink-0" />
                  <div>
                    <p className="text-sm font-semibold text-[#1C1C1C]">{n.title}</p>
                    <p className="text-xs text-[#7A4A22] mt-0.5">{n.detail}</p>
                  </div>
                </div>
                <span className="text-[11px] text-[#7A4A22]/75 shrink-0">{n.timestamp}</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </AdminLayout>
  );
}

export function AdminActivityLogsPage() {
  const { activityLogs } = useAdmin();

  return (
    <AdminLayout breadcrumb="Activity Logs">
      <div className="space-y-5">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-[#1C1C1C]">
            Admin Activity Logs ({activityLogs.length})
          </h1>
          <p className="text-xs sm:text-sm text-[#7A4A22]">
            Audit trail of demonstration admin changes (server-enforced audit logs required in production).
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-[#EAEAEA] divide-y divide-[#EAEAEA]">
          {activityLogs.map((log) => (
            <div
              key={log.id}
              className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs sm:text-sm"
            >
              <div className="flex items-start gap-3">
                <History className="w-4 h-4 text-[#D2622A] mt-0.5 shrink-0" />
                <div>
                  <p className="font-semibold text-[#1C1C1C]">
                    {log.adminName} — <span className="font-normal">{log.action}</span>
                  </p>
                  <p className="text-xs text-[#7A4A22]">
                    Module: {log.module} • Record: {log.record}
                  </p>
                </div>
              </div>
              <span className="text-[11px] text-[#7A4A22]/75 shrink-0">{log.timestamp}</span>
            </div>
          ))}
        </div>
      </div>
    </AdminLayout>
  );
}
