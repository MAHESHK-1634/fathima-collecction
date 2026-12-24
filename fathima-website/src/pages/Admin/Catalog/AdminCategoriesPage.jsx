import { useMemo, useState } from 'react';
import { Plus, Pencil, Trash2, ArrowUp, ArrowDown, Upload, Search } from 'lucide-react';
import { useAdmin } from '../../../context/AdminContext';
import { useToast } from '../../../context/ToastContext';
import AdminLayout from '../../../components/admin/AdminLayout';
import StatusBadge from '../../../components/admin/StatusBadge';
import AdminSelect from '../../../components/admin/AdminSelect';
import Modal from '../../../components/common/Modal';

const PRESET_CATEGORY_IMAGES = [
  '/images/prod-purple-saree.jpg',
  '/images/prod-yellow-festive.jpg',
  '/images/prod-floral-coord.jpg',
  '/images/prod-olive-anarkali.jpg',
  '/images/prod-terracotta-anarkali.jpg',
  '/images/prod-rose-organza-saree.jpg',
  '/images/prod-rust-dress.jpg',
  '/images/prod-cream-top.jpg',
];

export default function AdminCategoriesPage() {
  const { adminCategories, setAdminCategories, adminProducts, logActivity } = useAdmin();
  const { showToast } = useToast();

  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [sortBy, setSortBy] = useState('priority');
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({
    name: '',
    slug: '',
    tagline: '',
    description: '',
    subcategories: '',
    image: PRESET_CATEGORY_IMAGES[0],
    displayOrder: 1,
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
      image: PRESET_CATEGORY_IMAGES[0],
      displayOrder: adminCategories.length + 1,
      active: true,
    });
    setModalOpen(true);
  };

  const openEdit = (cat, idx) => {
    setEditing(cat);
    setForm({
      ...cat,
      displayOrder: cat.displayOrder || idx + 1,
      subcategories: (cat.subcategories || []).join(', '),
    });
    setModalOpen(true);
  };

  const handleImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (reader.result) {
        setForm((prev) => ({ ...prev, image: String(reader.result) }));
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!form.name.trim()) return showToast('Category name is required.', 'error');
    const slug =
      form.slug.trim() ||
      form.name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');
    const subs = form.subcategories
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    const orderNum = Math.max(1, Number(form.displayOrder) || adminCategories.length + 1);

    if (editing) {
      setAdminCategories((prev) =>
        prev
          .map((c) =>
            c.id === editing.id
              ? {
                  ...c,
                  ...form,
                  slug,
                  subcategories: subs,
                  displayOrder: orderNum,
                  image: form.image || PRESET_CATEGORY_IMAGES[0],
                }
              : c
          )
          .sort((a, b) => (a.displayOrder || 99) - (b.displayOrder || 99))
      );
      logActivity('Updated category', 'Categories', form.name);
      showToast('Category updated', 'success');
    } else {
      setAdminCategories((prev) =>
        [
          ...prev,
          {
            ...form,
            id: slug,
            slug,
            subcategories: subs,
            displayOrder: orderNum,
            image: form.image || PRESET_CATEGORY_IMAGES[0],
            itemCount: 0,
          },
        ].sort((a, b) => (a.displayOrder || 99) - (b.displayOrder || 99))
      );
      logActivity('Created category', 'Categories', form.name);
      showToast('Category added', 'success');
    }
    setModalOpen(false);
  };

  const enrichedCategories = useMemo(
    () =>
      adminCategories.map((cat, idx) => ({
        ...cat,
        linkedCount: adminProducts.filter((p) => p.categorySlug === cat.slug).length,
        originalIndex: idx,
      })),
    [adminCategories, adminProducts]
  );

  const filteredCategories = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = enrichedCategories.filter((cat) => {
      const matchStatus =
        statusFilter === 'all'
          ? true
          : statusFilter === 'active'
          ? cat.active !== false
          : cat.active === false;
      const subsText = (cat.subcategories || []).join(' ').toLowerCase();
      const matchQuery =
        !q ||
        cat.name.toLowerCase().includes(q) ||
        (cat.slug || '').toLowerCase().includes(q) ||
        (cat.description || '').toLowerCase().includes(q) ||
        subsText.includes(q);
      return matchStatus && matchQuery;
    });

    if (sortBy === 'products_desc') {
      return [...list].sort((a, b) => b.linkedCount - a.linkedCount);
    }
    if (sortBy === 'products_asc') {
      return [...list].sort((a, b) => a.linkedCount - b.linkedCount);
    }
    if (sortBy === 'name_asc') {
      return [...list].sort((a, b) => a.name.localeCompare(b.name));
    }
    if (sortBy === 'name_desc') {
      return [...list].sort((a, b) => b.name.localeCompare(a.name));
    }
    return list;
  }, [enrichedCategories, query, statusFilter, sortBy]);

  const moveOrder = (catId, dir) => {
    const idx = adminCategories.findIndex((c) => c.id === catId);
    const target = idx + dir;
    if (idx < 0 || target < 0 || target >= adminCategories.length) return;
    const next = [...adminCategories];
    [next[idx], next[target]] = [next[target], next[idx]];
    setAdminCategories(next.map((c, i) => ({ ...c, displayOrder: i + 1 })));
  };

  return (
    <AdminLayout breadcrumb="Categories">
      <div className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-[#1C1C1C]">
              Category &amp; Subcategory Management ({filteredCategories.length})
            </h1>
            <p className="text-xs sm:text-sm text-[#7A4A22]">
              Organize storefront categories, images, nested subcategories, and display order priority.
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

        {/* Search & Filter Toolbar */}
        <div className="bg-white rounded-2xl border border-[#EAEAEA] p-4 grid grid-cols-1 md:grid-cols-4 gap-3">
          <div className="relative md:col-span-2">
            <Search className="w-4 h-4 text-[#7A4A22]/70 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search category, slug, or subcategory..."
              className="w-full h-10 pl-9 pr-3 rounded-xl bg-[#F7F7F7] border border-[#EAEAEA] text-xs sm:text-sm focus:outline-none focus:bg-white focus:border-[#D2622A]"
            />
          </div>

          <AdminSelect
            value={statusFilter}
            onChange={setStatusFilter}
            options={[
              { value: 'all', label: 'All Statuses' },
              { value: 'active', label: 'Active Only' },
              { value: 'inactive', label: 'Inactive Only' },
            ]}
            ariaLabel="Filter categories by status"
          />

          <AdminSelect
            align="right"
            value={sortBy}
            onChange={setSortBy}
            options={[
              { value: 'priority', label: 'Priority Order' },
              { value: 'products_desc', label: 'Most Products' },
              { value: 'products_asc', label: 'Fewest Products' },
              { value: 'name_asc', label: 'Name: A to Z' },
              { value: 'name_desc', label: 'Name: Z to A' },
            ]}
            ariaLabel="Sort categories"
          />
        </div>

        {filteredCategories.length === 0 ? (
          <div className="bg-white rounded-2xl border border-[#EAEAEA] p-12 text-center">
            <p className="text-sm font-semibold text-[#1C1C1C]">No matching categories found</p>
            <p className="text-xs text-[#7A4A22] mt-1">
              Try clearing your search or status filter to view all categories.
            </p>
          </div>
        ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredCategories.map((cat) => {
            const count = cat.linkedCount;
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
                      <StatusBadge status={cat.active !== false ? 'Active' : 'Inactive'} />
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
                      onClick={() => moveOrder(cat.id, -1)}
                      aria-label="Move up"
                      className="p-1.5 rounded-lg hover:bg-[#F7F7F7] text-[#7A4A22]"
                    >
                      <ArrowUp className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => moveOrder(cat.id, 1)}
                      aria-label="Move down"
                      className="p-1.5 rounded-lg hover:bg-[#F7F7F7] text-[#7A4A22]"
                    >
                      <ArrowDown className="w-3.5 h-3.5" />
                    </button>
                    <span className="text-[11px] text-[#7A4A22]/80 ml-1 font-medium">
                      Priority #{cat.displayOrder || cat.originalIndex + 1}
                    </span>
                  </div>

                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => openEdit(cat, cat.originalIndex)}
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
        )}
      </div>

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editing ? `Edit ${editing.name}` : 'Add Category'}
      >
        <form onSubmit={handleSave} className="space-y-4">
          {/* Category Image Upload & Preset Picker */}
          <div className="p-3.5 rounded-2xl bg-white border border-[#EFE2D5] space-y-3">
            <label className="text-xs font-semibold text-[#1C1C1C] block">
              Category Image *
            </label>
            <div className="flex flex-col sm:flex-row sm:items-center gap-3.5">
              <img
                src={form.image}
                alt={form.name || 'Category preview'}
                className="w-20 h-24 rounded-xl object-cover object-top bg-[#F6DCC6] border border-[#EFE2D5] shrink-0"
              />
              <div className="flex-1 space-y-2.5 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <label className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#FDF3EA] border border-[#EFE2D5] hover:border-[#D2622A] text-xs font-semibold text-[#D2622A] cursor-pointer">
                    <Upload className="w-3.5 h-3.5" />
                    <span>Upload Image</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="sr-only"
                    />
                  </label>
                  <span className="text-[11px] text-[#7A4A22]">or choose a sample photo below</span>
                </div>

                <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
                  {PRESET_CATEGORY_IMAGES.map((imgUrl) => {
                    const selected = form.image === imgUrl;
                    return (
                      <button
                        key={imgUrl}
                        type="button"
                        onClick={() => setForm((prev) => ({ ...prev, image: imgUrl }))}
                        className={`w-10 h-12 rounded-lg overflow-hidden border-2 shrink-0 transition-all ${
                          selected
                            ? 'border-[#D2622A] ring-2 ring-[#D2622A]/25'
                            : 'border-[#EFE2D5] opacity-75 hover:opacity-100'
                        }`}
                      >
                        <img
                          src={imgUrl}
                          alt="Category preset"
                          className="w-full h-full object-cover object-top"
                        />
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-medium text-[#7A4A22] block mb-1">
                Category Name *
              </label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="e.g., Party Wear"
                className="w-full h-10 px-3 rounded-xl bg-white border border-[#EFE2D5] text-sm"
              />
            </div>

            <div>
              <label className="text-xs font-medium text-[#7A4A22] block mb-1">
                Display Order Priority
              </label>
              <input
                type="number"
                min={1}
                value={form.displayOrder}
                onChange={(e) => setForm({ ...form, displayOrder: Number(e.target.value) })}
                className="w-full h-10 px-3 rounded-xl bg-white border border-[#EFE2D5] text-sm"
              />
            </div>

            <div>
              <label className="text-xs font-medium text-[#7A4A22] block mb-1">Tagline</label>
              <input
                type="text"
                value={form.tagline}
                onChange={(e) => setForm({ ...form, tagline: e.target.value })}
                placeholder="Grace in Every Drape"
                className="w-full h-10 px-3 rounded-xl bg-white border border-[#EFE2D5] text-sm"
              />
            </div>

            <div>
              <label className="text-xs font-medium text-[#7A4A22] block mb-1">
                URL Slug (optional)
              </label>
              <input
                type="text"
                value={form.slug}
                onChange={(e) => setForm({ ...form, slug: e.target.value })}
                placeholder="auto-generated if empty"
                className="w-full h-10 px-3 rounded-xl bg-white border border-[#EFE2D5] text-sm font-mono"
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
              placeholder="Short editorial description shown in category listings..."
              className="w-full p-3 rounded-xl bg-white border border-[#EFE2D5] text-sm"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <label className="inline-flex items-center gap-2 text-xs font-medium text-[#1C1C1C] cursor-pointer">
              <input
                type="checkbox"
                checked={form.active}
                onChange={(e) => setForm({ ...form, active: e.target.checked })}
                className="w-4 h-4 rounded accent-[#D2622A]"
              />
              <span>Active &amp; visible in storefront</span>
            </label>

            <div className="flex justify-end gap-2 ml-auto">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="px-4 py-2 rounded-xl border border-[#EFE2D5] bg-white text-xs font-semibold"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-[#D2622A] hover:bg-[#B64F1D] text-white text-xs font-semibold"
              >
                Save Category
              </button>
            </div>
          </div>
        </form>
      </Modal>
    </AdminLayout>
  );
}
