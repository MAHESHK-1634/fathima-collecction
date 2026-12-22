import { useMemo, useState } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Save, Plus, Trash2 } from 'lucide-react';
import { useAdmin } from '../../../context/AdminContext';
import { useToast } from '../../../context/ToastContext';
import AdminLayout from '../../../components/admin/AdminLayout';

const PRESET_IMAGES = [
  '/images/prod-yellow-festive.jpg',
  '/images/prod-purple-saree.jpg',
  '/images/prod-floral-coord.jpg',
  '/images/prod-olive-anarkali.jpg',
  '/images/prod-terracotta-anarkali.jpg',
  '/images/prod-rose-organza-saree.jpg',
  '/images/prod-rust-dress.jpg',
  '/images/prod-cream-top.jpg',
];

export default function AdminProductFormPage() {
  const { id } = useParams();
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { adminProducts, adminCategories, saveProduct } = useAdmin();
  const { showToast } = useToast();

  const existing = useMemo(() => adminProducts.find((p) => p.id === id) || null, [adminProducts, id]);
  const isViewOnly = Boolean(id && !pathname.endsWith('/edit'));

  const [form, setForm] = useState(() =>
    existing
      ? {
          ...existing,
          seoTitle: existing.seoTitle || `${existing.name} | Fathima Ladis Collection`,
          seoDescription: existing.seoDescription || existing.description,
          keywords: existing.keywords || `${existing.category}, Indian fashion, Fathima`,
          pattern: existing.pattern || 'Embroidered / Woven',
          fit: existing.fit || 'Regular Tailored Fit',
          occasion: existing.occasion || 'Festive & Wedding',
        }
      : {
          name: '',
          slug: '',
          sku: `FLC-NEW-${Math.floor(200 + Math.random() * 700)}`,
          category: 'Dresses',
          categorySlug: 'dresses',
          subcategory: 'Anarkali Gowns',
          brand: 'Fathima Signature',
          description: '',
          mrp: 3999,
          price: 2999,
          costPrice: 1650,
          stockCount: 15,
          sizes: ['S', 'M', 'L', 'XL'],
          colors: [{ name: 'Terracotta', hex: '#D2622A' }],
          images: ['/images/prod-terracotta-anarkali.jpg'],
          fabric: 'Chanderi Silk Blend',
          pattern: 'Zari Embroidered',
          fit: 'Flared Fit',
          occasion: 'Festive & Celebrations',
          care: 'Dry clean recommended.',
          status: 'Published',
          isNew: true,
          isTrending: false,
          isBestSeller: false,
          isFeatured: true,
          seoTitle: '',
          seoDescription: '',
          keywords: '',
        }
  );

  const discountPct =
    form.mrp > form.price ? Math.round(((form.mrp - form.price) / form.mrp) * 100) : 0;

  const handleCategoryChange = (slug) => {
    const cat = adminCategories.find((c) => c.slug === slug);
    setForm((prev) => ({
      ...prev,
      categorySlug: slug,
      category: cat?.name || slug,
      subcategory: cat?.subcategories?.[0] || 'Signature',
    }));
  };

  const toggleSize = (size) => {
    if (isViewOnly) return;
    setForm((prev) => ({
      ...prev,
      sizes: prev.sizes.includes(size)
        ? prev.sizes.filter((s) => s !== size)
        : [...prev.sizes, size],
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim()) return showToast('Product name is required.', 'error');
    if (Number(form.price) <= 0 || Number(form.mrp) < Number(form.price)) {
      return showToast('MRP must be greater than or equal to selling price.', 'error');
    }
    const slug =
      form.slug.trim() ||
      form.name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');

    const variantStock = { ...(form.variantStock || {}) };
    form.sizes.forEach((sz) => {
      form.colors.forEach((clr) => {
        const key = `${sz}-${clr.name}`;
        if (variantStock[key] === undefined) variantStock[key] = 5;
      });
    });

    saveProduct({
      ...form,
      slug,
      price: Number(form.price),
      mrp: Number(form.mrp),
      costPrice: Number(form.costPrice || 0),
      stockCount: Number(form.stockCount || 0),
      inStock: Number(form.stockCount || 0) > 0,
      variantStock,
    });
    showToast(existing ? 'Product updated successfully' : 'New product created', 'success');
    navigate('/admin/products');
  };

  return (
    <AdminLayout breadcrumb={isViewOnly ? 'Product Details' : existing ? 'Edit Product' : 'Add Product'}>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link
              to="/admin/products"
              className="w-10 h-10 rounded-xl bg-white border border-[#EAEAEA] flex items-center justify-center text-[#1C1C1C]"
            >
              <ArrowLeft className="w-4 h-4" />
            </Link>
            <div>
              <h1 className="text-xl sm:text-2xl font-bold text-[#1C1C1C]">
                {isViewOnly ? form.name : existing ? `Edit: ${form.name}` : 'Add New Product'}
              </h1>
              <p className="text-xs text-[#7A4A22]">SKU: {form.sku}</p>
            </div>
          </div>

          {!isViewOnly ? (
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#D2622A] hover:bg-[#B64F1D] text-white text-xs sm:text-sm font-semibold min-h-[42px]"
            >
              <Save className="w-4 h-4" /> Save Product
            </button>
          ) : (
            <Link
              to={`/admin/products/${existing?.id}/edit`}
              className="px-5 py-2.5 rounded-xl bg-[#D2622A] text-white text-xs sm:text-sm font-semibold"
            >
              Edit This Product
            </Link>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Main Sections */}
          <div className="lg:col-span-8 space-y-6">
            {/* A. Basic Information */}
            <section className="bg-white rounded-2xl border border-[#EAEAEA] p-5 space-y-4">
              <h2 className="text-base font-semibold text-[#1C1C1C]">A. Basic Information</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="text-xs font-medium text-[#7A4A22] block mb-1">
                    Product Name *
                  </label>
                  <input
                    type="text"
                    disabled={isViewOnly}
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full h-10 px-3.5 rounded-xl bg-[#F7F7F7] border border-[#EAEAEA] text-sm"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-[#7A4A22] block mb-1">Category</label>
                  <select
                    disabled={isViewOnly}
                    value={form.categorySlug}
                    onChange={(e) => handleCategoryChange(e.target.value)}
                    className="w-full h-10 px-3 rounded-xl bg-[#F7F7F7] border border-[#EAEAEA] text-sm"
                  >
                    {adminCategories.map((c) => (
                      <option key={c.slug} value={c.slug}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-medium text-[#7A4A22] block mb-1">
                    Subcategory
                  </label>
                  <input
                    type="text"
                    disabled={isViewOnly}
                    value={form.subcategory || ''}
                    onChange={(e) => setForm({ ...form, subcategory: e.target.value })}
                    className="w-full h-10 px-3.5 rounded-xl bg-[#F7F7F7] border border-[#EAEAEA] text-sm"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="text-xs font-medium text-[#7A4A22] block mb-1">
                    Full Description
                  </label>
                  <textarea
                    rows={3}
                    disabled={isViewOnly}
                    value={form.description}
                    onChange={(e) => setForm({ ...form, description: e.target.value })}
                    className="w-full p-3.5 rounded-xl bg-[#F7F7F7] border border-[#EAEAEA] text-sm"
                  />
                </div>
              </div>
            </section>

            {/* B. Product Images */}
            <section className="bg-white rounded-2xl border border-[#EAEAEA] p-5 space-y-4">
              <h2 className="text-base font-semibold text-[#1C1C1C]">B. Product Images</h2>
              <div className="grid grid-cols-3 sm:grid-cols-5 gap-3">
                {form.images.map((img, idx) => (
                  <div
                    key={`${img}-${idx}`}
                    className="relative aspect-[3/4] rounded-xl overflow-hidden border border-[#EAEAEA] bg-[#FDF3EA]"
                  >
                    <img src={img} alt="Product" className="w-full h-full object-cover object-top" />
                    {!isViewOnly && form.images.length > 1 && (
                      <button
                        type="button"
                        onClick={() =>
                          setForm({
                            ...form,
                            images: form.images.filter((_, i) => i !== idx),
                          })
                        }
                        aria-label="Remove image"
                        className="absolute top-1.5 right-1.5 w-6 h-6 rounded-full bg-white text-[#D64545] flex items-center justify-center shadow-xs"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    )}
                    {idx === 0 && (
                      <span className="absolute bottom-1 left-1 px-1.5 py-0.5 rounded bg-[#1C1C1C]/80 text-white text-[9px]">
                        Primary
                      </span>
                    )}
                  </div>
                ))}
                {!isViewOnly && (
                  <button
                    type="button"
                    onClick={() => {
                      const next = PRESET_IMAGES[form.images.length % PRESET_IMAGES.length];
                      setForm({ ...form, images: [...form.images, next] });
                    }}
                    className="aspect-[3/4] rounded-xl border-2 border-dashed border-[#EAEAEA] hover:border-[#D2622A] flex flex-col items-center justify-center gap-1 text-xs text-[#7A4A22]"
                  >
                    <Plus className="w-4 h-4 text-[#D2622A]" />
                    <span>Add Look</span>
                  </button>
                )}
              </div>
            </section>

            {/* D & E. Variants & Fabric Details */}
            <section className="bg-white rounded-2xl border border-[#EAEAEA] p-5 space-y-4">
              <h2 className="text-base font-semibold text-[#1C1C1C]">
                D & E. Variants, Fabric & Specifications
              </h2>
              <div>
                <p className="text-xs font-medium text-[#7A4A22] mb-2">Available Sizes</p>
                <div className="flex flex-wrap gap-2">
                  {['XS', 'S', 'M', 'L', 'XL', 'XXL', 'Free Size'].map((sz) => (
                    <button
                      key={sz}
                      type="button"
                      onClick={() => toggleSize(sz)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border ${
                        form.sizes.includes(sz)
                          ? 'bg-[#1C1C1C] text-white border-[#1C1C1C]'
                          : 'bg-[#F7F7F7] text-[#7A4A22] border-[#EAEAEA]'
                      }`}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-medium text-[#7A4A22] block mb-1">Fabric</label>
                  <input
                    type="text"
                    disabled={isViewOnly}
                    value={form.fabric}
                    onChange={(e) => setForm({ ...form, fabric: e.target.value })}
                    className="w-full h-10 px-3.5 rounded-xl bg-[#F7F7F7] border border-[#EAEAEA] text-sm"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-[#7A4A22] block mb-1">Occasion</label>
                  <input
                    type="text"
                    disabled={isViewOnly}
                    value={form.occasion}
                    onChange={(e) => setForm({ ...form, occasion: e.target.value })}
                    className="w-full h-10 px-3.5 rounded-xl bg-[#F7F7F7] border border-[#EAEAEA] text-sm"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="text-xs font-medium text-[#7A4A22] block mb-1">
                    Care Instructions
                  </label>
                  <input
                    type="text"
                    disabled={isViewOnly}
                    value={form.care}
                    onChange={(e) => setForm({ ...form, care: e.target.value })}
                    className="w-full h-10 px-3.5 rounded-xl bg-[#F7F7F7] border border-[#EAEAEA] text-sm"
                  />
                </div>
              </div>
            </section>
          </div>

          {/* Right Pricing, Visibility & SEO */}
          <div className="lg:col-span-4 space-y-6">
            <section className="bg-white rounded-2xl border border-[#EAEAEA] p-5 space-y-4">
              <h2 className="text-base font-semibold text-[#1C1C1C]">C. Pricing & Stock</h2>
              <div className="space-y-3">
                <div>
                  <label className="text-xs font-medium text-[#7A4A22] block mb-1">MRP (₹)</label>
                  <input
                    type="number"
                    disabled={isViewOnly}
                    value={form.mrp}
                    onChange={(e) => setForm({ ...form, mrp: Number(e.target.value) })}
                    className="w-full h-10 px-3.5 rounded-xl bg-[#F7F7F7] border border-[#EAEAEA] text-sm"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-[#7A4A22] block mb-1">
                    Selling Price (₹) • {discountPct}% OFF
                  </label>
                  <input
                    type="number"
                    disabled={isViewOnly}
                    value={form.price}
                    onChange={(e) => setForm({ ...form, price: Number(e.target.value) })}
                    className="w-full h-10 px-3.5 rounded-xl bg-[#F7F7F7] border border-[#EAEAEA] text-sm"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-[#7A4A22] block mb-1">
                    Admin Cost Price (₹)
                  </label>
                  <input
                    type="number"
                    disabled={isViewOnly}
                    value={form.costPrice || 0}
                    onChange={(e) => setForm({ ...form, costPrice: Number(e.target.value) })}
                    className="w-full h-10 px-3.5 rounded-xl bg-[#F7F7F7] border border-[#EAEAEA] text-sm"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-[#7A4A22] block mb-1">
                    Base SKU & Total Stock
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      disabled={isViewOnly}
                      value={form.sku}
                      onChange={(e) => setForm({ ...form, sku: e.target.value })}
                      className="h-10 px-3 rounded-xl bg-[#F7F7F7] border border-[#EAEAEA] text-xs font-mono"
                    />
                    <input
                      type="number"
                      disabled={isViewOnly}
                      value={form.stockCount}
                      onChange={(e) => setForm({ ...form, stockCount: Number(e.target.value) })}
                      className="h-10 px-3 rounded-xl bg-[#F7F7F7] border border-[#EAEAEA] text-sm"
                    />
                  </div>
                </div>
              </div>
            </section>

            <section className="bg-white rounded-2xl border border-[#EAEAEA] p-5 space-y-3">
              <h2 className="text-base font-semibold text-[#1C1C1C]">F. Visibility Flags</h2>
              <select
                disabled={isViewOnly}
                value={form.status}
                onChange={(e) => setForm({ ...form, status: e.target.value })}
                className="w-full h-10 px-3 rounded-xl bg-[#F7F7F7] border border-[#EAEAEA] text-sm"
              >
                <option value="Published">Published</option>
                <option value="Draft">Draft</option>
                <option value="Scheduled">Scheduled</option>
              </select>

              {[
                { key: 'isNew', label: 'New Arrival' },
                { key: 'isTrending', label: 'Trending Product' },
                { key: 'isBestSeller', label: 'Best Seller' },
                { key: 'isFeatured', label: 'Featured on Homepage' },
              ].map((flag) => (
                <label key={flag.key} className="flex items-center gap-2.5 text-xs cursor-pointer">
                  <input
                    type="checkbox"
                    disabled={isViewOnly}
                    checked={Boolean(form[flag.key])}
                    onChange={(e) => setForm({ ...form, [flag.key]: e.target.checked })}
                    className="w-4 h-4 rounded text-[#D2622A]"
                  />
                  <span className="font-medium text-[#1C1C1C]">{flag.label}</span>
                </label>
              ))}
            </section>

            <section className="bg-white rounded-2xl border border-[#EAEAEA] p-5 space-y-3">
              <h2 className="text-base font-semibold text-[#1C1C1C]">G. SEO Metadata</h2>
              <input
                type="text"
                disabled={isViewOnly}
                value={form.seoTitle}
                onChange={(e) => setForm({ ...form, seoTitle: e.target.value })}
                placeholder="SEO Title"
                className="w-full h-10 px-3 rounded-xl bg-[#F7F7F7] border border-[#EAEAEA] text-xs"
              />
              <textarea
                rows={2}
                disabled={isViewOnly}
                value={form.seoDescription}
                onChange={(e) => setForm({ ...form, seoDescription: e.target.value })}
                placeholder="Meta Description"
                className="w-full p-3 rounded-xl bg-[#F7F7F7] border border-[#EAEAEA] text-xs"
              />
            </section>
          </div>
        </div>
      </form>
    </AdminLayout>
  );
}
