import { ShieldCheck } from 'lucide-react';
import { useAdmin } from '../../../context/AdminContext';
import { useToast } from '../../../context/ToastContext';
import AdminLayout from '../../../components/admin/AdminLayout';

const PERMISSION_MODULES = [
  'dashboard',
  'products',
  'categories',
  'inventory',
  'sku',
  'orders',
  'delivery',
  'returns',
  'customers',
  'coupons',
  'content',
  'reviews',
  'payments',
  'cod',
  'shipping',
  'reports',
  'staff',
  'settings',
];

export default function AdminRolesPage() {
  const { rolesList, setRolesList, logActivity } = useAdmin();
  const { showToast } = useToast();

  const togglePerm = (roleId, mod) => {
    if (roleId === 'super_admin') {
      return showToast('Super Admin retains full access.', 'info');
    }
    setRolesList((prev) =>
      prev.map((r) => {
        if (r.id !== roleId) return r;
        const has = r.permissions.includes(mod);
        return {
          ...r,
          permissions: has
            ? r.permissions.filter((p) => p !== mod)
            : [...r.permissions, mod],
        };
      })
    );
    logActivity('Updated role permission matrix', 'Roles', `${roleId}: ${mod}`);
    showToast('Permission matrix updated (demo)', 'success');
  };

  return (
    <AdminLayout breadcrumb="Roles & Permissions">
      <div className="space-y-5">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-[#1C1C1C]">
            Role-Based Access Control (RBAC)
          </h1>
          <p className="text-xs sm:text-sm text-[#7A4A22]">
            Frontend demonstration permission matrix. Server-side enforcement required in production.
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-[#EAEAEA] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[700px] text-left text-xs">
              <thead className="bg-[#F7F7F7] border-b border-[#EAEAEA] text-[#7A4A22] uppercase">
                <tr>
                  <th className="py-3 px-4">Module</th>
                  {rolesList.map((role) => (
                    <th key={role.id} className="py-3 px-3 text-center">
                      <span className="inline-flex items-center gap-1">
                        <ShieldCheck className="w-3.5 h-3.5 text-[#D2622A]" />
                        {role.name}
                      </span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EAEAEA]">
                {PERMISSION_MODULES.map((mod) => (
                  <tr key={mod} className="hover:bg-[#FDF3EA]/40">
                    <td className="py-2.5 px-4 font-semibold capitalize text-[#1C1C1C]">{mod}</td>
                    {rolesList.map((role) => {
                      const checked =
                        role.permissions.includes('*') || role.permissions.includes(mod);
                      return (
                        <td key={role.id} className="py-2.5 px-3 text-center">
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => togglePerm(role.id, mod)}
                            aria-label={`${role.name} access to ${mod}`}
                            className="w-4 h-4 rounded text-[#D2622A] cursor-pointer"
                          />
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
