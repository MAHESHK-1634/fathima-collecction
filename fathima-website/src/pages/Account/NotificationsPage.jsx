import { Bell, CheckCheck } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import AccountLayout from '../../components/account/AccountLayout';
import EmptyState from '../../components/common/EmptyState';

export default function NotificationsPage() {
  const { notifications, markNotificationRead, markAllNotificationsRead } = useAuth();

  return (
    <AccountLayout title="Notifications">
      <div className="bg-transparent sm:bg-white rounded-none sm:rounded-[24px] border-0 sm:border sm:border-[#EFE2D5] p-0 sm:p-8 shadow-none sm:shadow-soft space-y-4 sm:space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-serif text-2xl sm:text-3xl text-[#1C1C1C]">Notifications</h1>
            <p className="text-xs text-[#7A4A22] mt-1">
              Order updates, delivery alerts, return statuses, and festive offers.
            </p>
          </div>
          {notifications.some((n) => !n.read) && (
            <button
              type="button"
              onClick={markAllNotificationsRead}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#FDF3EA] border border-[#EFE2D5] text-xs font-semibold text-[#D2622A] min-h-[40px]"
            >
              <CheckCheck className="w-4 h-4" /> Mark all as read
            </button>
          )}
        </div>

        {notifications.length === 0 ? (
          <EmptyState
            icon={Bell}
            title="No Notifications Yet"
            description="Order updates and exclusive festive drops will appear here."
          />
        ) : (
          <div className="space-y-3">
            {notifications.map((notif) => (
              <div
                key={notif.id}
                onClick={() => markNotificationRead(notif.id)}
                className={`p-4 rounded-2xl border transition-colors cursor-pointer flex flex-col sm:flex-row sm:items-start justify-between gap-2 sm:gap-3 ${
                  notif.read
                    ? 'bg-white border-[#EFE2D5]'
                    : 'bg-[#FDF3EA] border-[#D2622A]/45'
                }`}
              >
                <div className="flex items-start gap-3">
                  <span
                    className={`w-2.5 h-2.5 rounded-full mt-1.5 shrink-0 ${
                      notif.read ? 'bg-[#EFE2D5]' : 'bg-[#D2622A]'
                    }`}
                  />
                  <div>
                    <p className="text-sm font-semibold text-[#1C1C1C]">{notif.title}</p>
                    <p className="text-xs text-[#7A4A22] mt-0.5 leading-relaxed">
                      {notif.message}
                    </p>
                  </div>
                </div>
                <span className="text-[11px] text-[#7A4A22]/75 shrink-0 pl-5 sm:pl-0">
                  {notif.timestamp}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </AccountLayout>
  );
}
