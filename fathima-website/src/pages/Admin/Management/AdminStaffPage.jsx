import { useState } from 'react';
import { Plus, UserCog } from 'lucide-react';
import { useAdmin } from '../../../context/AdminContext';
import { useToast } from '../../../context/ToastContext';
import AdminLayout from '../../../components/admin/AdminLayout';
import StatusBadge from '../../../components/admin/StatusBadge';
import Modal from '../../../components/common/Modal';

export default function AdminStaffPage() {
  const { staffList, setStaffList, rolesList, logActivity } = useAdmin();
  const { showToast } = useToast();

  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    mobile: '',
    roleId: 'order_manager',
  });

  const handleAdd = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim()) {
      return showToast('Name and email are required.', 'error');
    }
    const role = rolesList.find((r) => r.id === form.roleId);
    const next = {
      id: `STF-${Math.floor(200 + Math.random() * 799)}`,
      name: form.name.trim(),
      email: form.email.trim(),
      mobile: form.mobile.trim() || '9800000000',
      roleId: form.roleId,
      roleName: role?.name || 'Staff',
      joinedAt: new Date().toISOString().slice(0, 10),
      status: 'Active',
    };
    setStaffList((prev) => [next, ...prev]);
    logActivity('Added staff account', 'Staff', next.name);
    showToast(`Added ${next.name} (${next.roleName})`, 'success');
    setModalOpen(false);
    setForm({ name: '', email: '', mobile: '', roleId: 'order_manager' });
  };

  return (
    <AdminLayout breadcrumb="Staff Accounts">
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-[#1C1C1C]">
              Staff Management ({staffList.length})
            </h1>
            <p className="text-xs sm:text-sm text-[#7A4A22]">
              Assign roles and manage team access without exposing credentials.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#D2622A] text-white text-xs sm:text-sm font-semibold"
          >
            <Plus className="w-4 h-4" /> Add Staff Member
          </button>
        </div>

        <div className="bg-white rounded-2xl border border-[#EAEAEA] divide-y divide-[#EAEAEA]">
          {staffList.map((st) => (
            <div
              key={st.id}
              className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#FDF3EA] text-[#D2622A] flex items-center justify-center shrink-0">
                  <UserCog className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#1C1C1C]">{st.name}</p>
                  <p className="text-xs text-[#7A4A22]">
                    {st.email} • +91 {st.mobile} • Joined {st.joinedAt}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <select
                  value={st.roleId}
                  onChange={(e) => {
                    const role = rolesList.find((r) => r.id === e.target.value);
                    setStaffList((prev) =>
                      prev.map((x) =>
                        x.id === st.id
                          ? { ...x, roleId: e.target.value, roleName: role?.name || x.roleName }
                          : x
                      )
                    );
                    showToast(`Updated role for ${st.name}`, 'info');
                  }}
                  className="h-9 px-2.5 rounded-lg bg-[#F7F7F7] border border-[#EAEAEA] text-xs font-medium"
                >
                  {rolesList.map((r) => (
                    <option key={r.id} value={r.id}>
                      {r.name}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={() =>
                    setStaffList((prev) =>
                      prev.map((x) =>
                        x.id === st.id
                          ? { ...x, status: x.status === 'Active' ? 'Pending' : 'Active' }
                          : x
                      )
                    )
                  }
                >
                  <StatusBadge status={st.status} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title="Add Staff Member">
        <form onSubmit={handleAdd} className="space-y-3">
          <input
            type="text"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Full Name *"
            className="w-full h-10 px-3 rounded-xl bg-white border border-[#EFE2D5] text-sm"
          />
          <input
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="Work Email *"
            className="w-full h-10 px-3 rounded-xl bg-white border border-[#EFE2D5] text-sm"
          />
          <input
            type="tel"
            maxLength={10}
            value={form.mobile}
            onChange={(e) => setForm({ ...form, mobile: e.target.value.replace(/\D/g, '') })}
            placeholder="10-digit Mobile"
            className="w-full h-10 px-3 rounded-xl bg-white border border-[#EFE2D5] text-sm"
          />
          <select
            value={form.roleId}
            onChange={(e) => setForm({ ...form, roleId: e.target.value })}
            className="w-full h-10 px-3 rounded-xl bg-white border border-[#EFE2D5] text-sm"
          >
            {rolesList.map((r) => (
              <option key={r.id} value={r.id}>
                {r.name}
              </option>
            ))}
          </select>
          <button
            type="submit"
            className="w-full h-11 rounded-xl bg-[#D2622A] text-white text-sm font-semibold"
          >
            Create Staff Account
          </button>
        </form>
      </Modal>
    </AdminLayout>
  );
}
