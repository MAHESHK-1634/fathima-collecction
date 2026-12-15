import { useState } from 'react';
import { Plus, Pencil, Trash2, ArrowUp, ArrowDown } from 'lucide-react';
import { useAdmin } from '../../../context/AdminContext';
import { useToast } from '../../../context/ToastContext';
import AdminLayout from '../../../components/admin/AdminLayout';
import StatusBadge from '../../../components/admin/StatusBadge';
import Modal from '../../../components/common/Modal';

export default function AdminCategoriesPage() {
  const { adminCategories, setAdminCategories, adminProducts, logActivity } = useAdmin();
  const { showToast } = useToast();

  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({
    name: '',
    slug: '',
    tagline: '',
    description: '',
    subcategories: '',
    image: '/images/prod-purple-saree.jpg',
    active: true,
  });

  const openAdd = () => {
    setEditing(null);
    setForm({
      name: '',
      slug: '',
      tagline: '',
      description: '',
      subcategories: '',
      image: '/images/prod-purple-saree.jpg',
      active: true,
    });
    setModalOpen(true);
  };

  const openEdit = (cat) => {
    setEditing(cat);
    setForm({
      ...cat,
      subcategories: (cat.subcategories || []).join(', '),
    });
    setModalOpen(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!form.name.trim()) return showToast('Category name is required.', 'error');
    const slug =
      form.slug.trim() ||
      form.name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    const subs = form.subcategories
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    if (editing) {
      setAdminCategories((prev) =>
        prev.map((c) =>
          c.id === editing.id ? { ...c, ...form, slug, subcategories: subs } : c
        )
      );
      logActivity('Updated category', 'Categories', form.name);
      showToast('Category updated', 'success');
    } else {
      setAdminCategories((prev) => [
        ...prev,
        {
          ...form,
          id: slug,
          slug,
          subcategories: subs,
          displayOrder: prev.length + 1,
          itemCount: 0,
        },
      ]);
      logActivity('Created category', 'Categories', form.name);
      showToast('Category added', 'success');
    }
    setModalOpen(false);
  };

  const moveOrder = (idx, dir) => {
    const next = [...adminCategories];
    const target = idx + dir;
    if (target < 0 || target >= next.length) return;
    [next[idx], next[target]] = [next[target], next[idx]];
    setAdminCategories(next.map((c, i) => ({ ...c, displayOrder: i + 1 })));
  };

  return (
    <AdminLayout breadcrumb="Categories">
      <div className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-[#1C1C1C]">
              Category & Subcategory Management
            </h1>
            <p className="text-xs sm:text-sm text-[#7A4A22]">
              Organize storefront categories, nested subcategories, and display order.
            </p>
          </div>
          <button
            type="button"
            onClick={openAdd}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#D2622A] hover:bg-[#B64F1D] text-white text-xs sm:text-sm font-semibold min-h-[42px]"
          >
            <Plus className="w-4 h-4" /> Add Category
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {adminCategories.map((cat, idx) => {
            const count = adminProducts.filter((p) => p.categorySlug === cat.slug).length;
            return (
              <div
                key={cat.id}
                className="bg-white rounded-2xl border border-[#EAEAEA] p-4 space-y-3 shadow-xs"
              >
                <div className="flex items-start gap-3">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="w-16 h-20 rounded-xl object-cover object-top bg-[#FDF3EA] shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <h2 className="font-semibold text-[#1C1C1C] truncate">{cat.name}</h2>
                      <StatusBadge status={cat.active ? 'Active' : 'Pending'} />
                    </div>
                    <p className="text-xs text-[#7A4A22] mt-0.5">{count} products linked</p>
                    <p className="text-[11px] text-[#7A4A22]/80 mt-1 line-clamp-2">
                      {cat.description}
                    </p>
                  </div>
                </div>

                {cat.subcategories?.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {cat.subcategories.map((sub) => (
                      <span
                        key={sub}
                        className="px-2.5 py-0.5 rounded-full bg-[#FDF3EA] text-[#7A4A22] text-[11px] font-medium"
                      >
                        {sub}
                      </span>
                    ))}
                  </div>
                )}

                <div className="flex items-center justify-between pt-2 border-t border-[#EAEAEA]">
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => moveOrder(idx, -1)}
                      aria-label="Move up"
                      className="p-1.5 rounded-lg hover:bg-[#F7F7F7] text-[#7A4A22]"
                    >
                      <ArrowUp className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => moveOrder(idx, 1)}
                      aria-label="Move down"
                      className="p-1.5 rounded-lg hover:bg-[#F7F7F7] text-[#7A4A22]"
                    >
                      <ArrowDown className="w-3.5 h-3.5" />
                    </button>
                    <span className="text-[11px] text-[#7A4A22]/75 ml-1">Order #{idx + 1}</span>
                  </div>

                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => openEdit(cat)}
                      className="p-2 rounded-lg hover:bg-[#FDF3EA] text-[#D2622A]"
                      aria-label="Edit category"
                    >
                      <Pencil className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setAdminCategories((prev) => prev.filter((c) => c.id !== cat.id));
                        showToast(`Deleted ${cat.name}`, 'info');
                      }}
                      className="p-2 rounded-lg hover:bg-[#D64545]/10 text-[#D64545]"
                      aria-label="Delete category"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editing ? `Edit ${editing.name}` : 'Add Category'}
      >
        <form onSubmit={handleSave} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-medium text-[#7A4A22] block mb-1">Name *</label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full h-10 px-3 rounded-xl bg-white border border-[#EFE2D5] text-sm"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-[#7A4A22] block mb-1">Tagline</label>
              <input
                type="text"
                value={form.tagline}
                onChange={(e) => setForm({ ...form, tagline: e.target.value })}
                className="w-full h-10 px-3 rounded-xl bg-white border border-[#EFE2D5] text-sm"
              />
            </div>
          </div>
          <div>
            <label className="text-xs font-medium text-[#7A4A22] block mb-1">
              Subcategories (comma separated)
            </label>
            <input
              type="text"
              value={form.subcategories}
              onChange={(e) => setForm({ ...form, subcategories: e.target.value })}
              placeholder="Banarasi Silk, Organza Sarees"
              className="w-full h-10 px-3 rounded-xl bg-white border border-[#EFE2D5] text-sm"
            />
          </div>
          <div>
            <label className="text-xs font-medium text-[#7A4A22] block mb-1">Description</label>
            <textarea
              rows={2}
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              className="w-full p-3 rounded-xl bg-white border border-[#EFE2D5] text-sm"
            />
          </div>
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="px-4 py-2 rounded-xl border border-[#EFE2D5] bg-white text-xs font-semibold"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-[#D2622A] text-white text-xs font-semibold"
            >
              Save Category
            </button>
          </div>
        </form>
      </Modal>
    </AdminLayout>
  );
}
