import { Link, useLocation } from 'react-router-dom';
import { ShieldX, ArrowLeft, Sparkles } from 'lucide-react';
import AdminLayout from '../../../components/admin/AdminLayout';

export function AdminUnauthorizedPage() {
  return (
    <AdminLayout breadcrumb="Access Denied">
      <div className="max-w-lg mx-auto my-10 bg-white rounded-2xl border border-[#EAEAEA] p-8 text-center space-y-4">
        <div className="w-14 h-14 rounded-2xl bg-[#D64545]/10 text-[#D64545] flex items-center justify-center mx-auto">
          <ShieldX className="w-7 h-7" />
        </div>
        <span className="text-xs font-semibold uppercase tracking-widest text-[#D64545] block">
          403 • Access Restricted
        </span>
        <h1 className="text-2xl font-semibold text-[#1C1C1C]">Unauthorized Module</h1>
        <p className="text-sm text-[#7A4A22]">
          Your current preview role does not have permission to open this admin module. Switch to
          Super Admin in the header profile menu or return to the dashboard.
        </p>
        <div className="pt-2">
          <Link
            to="/admin/dashboard"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#D2622A] text-white text-xs font-semibold"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Dashboard
          </Link>
        </div>
      </div>
    </AdminLayout>
  );
}

export function AdminNotFoundPage() {
  return (
    <AdminLayout breadcrumb="404 Not Found">
      <div className="max-w-lg mx-auto my-10 bg-white rounded-2xl border border-[#EAEAEA] p-8 text-center space-y-4">
        <span className="text-5xl font-bold text-[#D2622A] block">404</span>
        <h1 className="text-2xl font-semibold text-[#1C1C1C]">Admin Page Not Found</h1>
        <p className="text-sm text-[#7A4A22]">
          The requested admin route does not exist.
        </p>
        <Link
          to="/admin/dashboard"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#1C1C1C] text-white text-xs font-semibold"
        >
          <ArrowLeft className="w-4 h-4" /> Return to Dashboard
        </Link>
      </div>
    </AdminLayout>
  );
}

export function AdminPhasePendingPage({ title, phase }) {
  const { pathname } = useLocation();
  return (
    <AdminLayout breadcrumb={title}>
      <div className="max-w-xl mx-auto my-8 bg-white rounded-2xl border border-[#EAEAEA] p-8 text-center space-y-4 shadow-xs">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FDF3EA] border border-[#F6DCC6] text-xs font-semibold text-[#D2622A]">
          <Sparkles className="w-3.5 h-3.5" /> Scheduled for {phase}
        </span>
        <h1 className="text-2xl font-semibold text-[#1C1C1C]">{title}</h1>
        <p className="text-xs sm:text-sm text-[#7A4A22] leading-relaxed">
          Admin route <code className="px-2 py-0.5 rounded bg-[#F7F7F7]">{pathname}</code> is
          protected and wired in the sidebar. Full module UI will be implemented upon your approval
          to proceed to {phase}.
        </p>
        <Link
          to="/admin/dashboard"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#D2622A] text-white text-xs font-semibold"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Dashboard
        </Link>
      </div>
    </AdminLayout>
  );
}
