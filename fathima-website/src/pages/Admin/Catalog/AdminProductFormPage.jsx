import { useMemo, useState } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Save, Plus, Trash2, Upload, Check } from 'lucide-react';
import { useAdmin } from '../../../context/AdminContext';
import { useToast } from '../../../context/ToastContext';
import AdminLayout from '../../../components/admin/AdminLayout';
import AdminSelect from '../../../components/admin/AdminSelect';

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

const PRESET_COLORS = [
  { name: 'Terracotta', hex: '#D2622A' },
  { name: 'Marigold Yellow', hex: '#E6A817' },
  { name: 'Royal Plum', hex: '#5B2343' },
  { name: 'Forest Olive', hex: '#556B2F' },
  { name: 'Blush Peach', hex: '#F4C2C2' },
  { name: 'Ivory Cream', hex: '#F8F1E5' },
  { name: 'Rosewood', hex: '#8C3B3B' },
  { name: 'Midnight Charcoal', hex: '#2A2A2A' },
  { name: 'Emerald Green', hex: '#1C6B4B' },
  { name: 'Deep Maroon', hex: '#6E1C28' },
];

const AUTO_COLOR_PALETTE = [
  ...PRESET_COLORS,
  { name: 'Crimson Red', hex: '#DC143C' },
  { name: 'Ruby Red', hex: '#B22222' },
  { name: 'Coral', hex: '#FF7F50' },
  { name: 'Burnt Orange', hex: '#CC5500' },
  { name: 'Peach', hex: '#FFCBA4' },
  { name: 'Mustard Gold', hex: '#D4AF37' },
  { name: 'Lemon Yellow', hex: '#FFF44F' },
  { name: 'Sage Green', hex: '#8F9779' },
  { name: 'Mint Green', hex: '#98FF98' },
  { name: 'Bottle Green', hex: '#006A4E' },
  { name: 'Teal', hex: '#008080' },
  { name: 'Turquoise', hex: '#40E0D0' },
  { name: 'Sky Blue', hex: '#87CEEB' },
  { name: 'Royal Blue', hex: '#4169E1' },
  { name: 'Navy Blue', hex: '#000080' },
  { name: 'Indigo', hex: '#4B0082' },
  { name: 'Lavender', hex: '#B57EDC' },
  { name: 'Magenta', hex: '#C71585' },
  { name: 'Rani Pink', hex: '#E0115F' },
  { name: 'Rose Pink', hex: '#FF66B2' },
  { name: 'Dusty Rose', hex: '#C08081' },
  { name: 'Wine', hex: '#722F37' },
  { name: 'Chocolate Brown', hex: '#5C3A21' },
  { name: 'Sand Beige', hex: '#D2B48C' },
  { name: 'Warm Grey', hex: '#808080' },
  { name: 'Silver', hex: '#C0C0C0' },
  { name: 'Pure White', hex: '#FFFFFF' },
  { name: 'Jet Black', hex: '#111111' },
];

const hexToRgb = (hex) => {
  const clean = String(hex || '').replace('#', '');
  const full =
    clean.length === 3
      ? clean.split('').map((ch) => ch + ch).join('')
      : clean.padEnd(6, '0').slice(0, 6);
  const num = parseInt(full, 16) || 0;
  return { r: (num >> 16) & 255, g: (num >> 8) & 255, b: num & 255 };
};

const getAutoColorName = (hex) => {
  const { r, g, b } = hexToRgb(hex);
  let best = AUTO_COLOR_PALETTE[0];
  let bestDist = Infinity;
  for (const entry of AUTO_COLOR_PALETTE) {
    const c = hexToRgb(entry.hex);
    const dist = (r - c.r) ** 2 + (g - c.g) ** 2 + (b - c.b) ** 2;
    if (dist < bestDist) {
      bestDist = dist;
      best = entry;
    }
  }
  return best.name;
};

const isLightColor = (hex) => {
  const { r, g, b } = hexToRgb(hex);
  return (r * 299 + g * 587 + b * 114) / 1000 > 185;
};

const calcMrpFromOffer = (sellingPrice, offerPct) => {
  const price = Math.max(0, Number(sellingPrice) || 0);
  const pct = Math.min(95, Math.max(0, Number(offerPct) || 0));
  if (pct <= 0) return price;
  return Math.round(price / (1 - pct / 100));
};

const calcOfferFromPrices = (sellingPrice, mrp) => {
  const price = Number(sellingPrice) || 0;
  const original = Number(mrp) || 0;
  if (original <= price || original <= 0) return 0;
  return Math.min(95, Math.max(0, Math.round(((original - price) / original) * 100)));
};

export default function AdminProductFormPage() {
  const { id } = useParams();
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { adminProducts, adminCategories, setAdminCategories, saveProduct } = useAdmin();
  const { showToast } = useToast();

  const existing = useMemo(() => adminProducts.find((p) => p.id === id) || null, [adminProducts, id]);
  const [editUnlocked, setEditUnlocked] = useState(false);
  const isViewOnly = Boolean(id && !pathname.endsWith('/edit') && !editUnlocked);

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

  const [offerPercent, setOfferPercent] = useState(() =>
    existing
      ? calcOfferFromPrices(existing.price, existing.mrp)
      : 25
  );
  const [newSubcategory, setNewSubcategory] = useState('');
  const [customColorHex, setCustomColorHex] = useState('#B84A39');

  const swatchOptions = useMemo(() => {
    const list = [];
    const seenHex = new Set();
    const seenNames = new Set();
    (form.colors || []).forEach((clr) => {
      const hex = (clr.hex || '#D2622A').toLowerCase();
      const name = (clr.name || getAutoColorName(hex)).trim();
      if (!seenHex.has(hex) && !seenNames.has(name.toLowerCase())) {
        seenHex.add(hex);
        seenNames.add(name.toLowerCase());
        list.push({ name, hex: clr.hex || '#D2622A' });
      }
    });
    PRESET_COLORS.forEach((clr) => {
      const hex = clr.hex.toLowerCase();
      const nameLower = clr.name.toLowerCase();
      if (!seenHex.has(hex) && !seenNames.has(nameLower)) {
        seenHex.add(hex);
        seenNames.add(nameLower);
        list.push(clr);
      }
    });
    return list;
  }, [form.colors]);

  const selectedCategory = useMemo(
    () => adminCategories.find((c) => c.slug === form.categorySlug) || null,
    [adminCategories, form.categorySlug]
  );

  const subcategoryOptions = useMemo(() => {
    const items = [];
    const seen = new Set();
    const pushUnique = (val) => {
      const clean = String(val || '').trim();
      if (!clean) return;
      const key = clean.toLowerCase();
      if (!seen.has(key)) {
        seen.add(key);
        items.push(clean);
      }
    };
    (selectedCategory?.subcategories || []).forEach(pushUnique);
    adminProducts
      .filter((p) => p.categorySlug === form.categorySlug)
      .forEach((p) => pushUnique(p.subcategory));
    pushUnique(form.subcategory);
    return items;
  }, [selectedCategory, adminProducts, form.categorySlug, form.subcategory]);

  const ensureSubcategoryInCategory = (categorySlug, subName) => {
    const clean = String(subName || '').trim();
    if (!clean) return '';
    setAdminCategories((prev) =>
      prev.map((cat) => {
        if (cat.slug !== categorySlug) return cat;
        const list = cat.subcategories || [];
        const exists = list.some((s) => s.toLowerCase() === clean.toLowerCase());
        return exists ? cat : { ...cat, subcategories: [...list, clean] };
      })
    );
    return clean;
  };

  const handleAddSubcategory = () => {
    if (isViewOnly) return;
    const clean = ensureSubcategoryInCategory(form.categorySlug, newSubcategory);
    if (!clean) return showToast('Enter a subcategory name first.', 'error');
    setForm((prev) => ({ ...prev, subcategory: clean }));
    setNewSubcategory('');
    showToast(`Subcategory "${clean}" added to ${selectedCategory?.name || 'category'}.`, 'success');
  };

  const discountPct = calcOfferFromPrices(form.price, form.mrp);
  const netMargin = (Number(form.price) || 0) - (Number(form.costPrice) || 0);
  const marginPct =
    Number(form.price) > 0 ? Math.round((netMargin / Number(form.price)) * 100) : 0;

  const handleSellingPriceChange = (val) => {
    const price = Math.max(0, Number(val) || 0);
    const nextMrp = calcMrpFromOffer(price, offerPercent);
    setForm((prev) => ({ ...prev, price, mrp: nextMrp }));
  };

  const handleOfferPercentChange = (val) => {
    const pct = Math.min(95, Math.max(0, Number(val) || 0));
    setOfferPercent(pct);
    setForm((prev) => ({ ...prev, mrp: calcMrpFromOffer(prev.price, pct) }));
  };

  const handleMrpChange = (val) => {
    const mrp = Math.max(0, Number(val) || 0);
    setForm((prev) => ({ ...prev, mrp }));
    setOfferPercent(calcOfferFromPrices(form.price, mrp));
  };

  const handleCategoryChange = (slug) => {
    const cat = adminCategories.find((c) => c.slug === slug);
    const productSubs = adminProducts
      .filter((p) => p.categorySlug === slug && p.subcategory)
      .map((p) => p.subcategory);
    const firstSub = cat?.subcategories?.[0] || productSubs[0] || '';
    setNewSubcategory('');
    setForm((prev) => ({
      ...prev,
      categorySlug: slug,
      category: cat?.name || slug,
      subcategory: firstSub,
    }));
  };

  const unlockEditIfNeeded = () => {
    if (isViewOnly) {
      setEditUnlocked(true);
      showToast('Edit mode enabled. Click Save Product to keep changes.', 'info');
    }
  };

  const toggleSize = (size) => {
    unlockEditIfNeeded();
    setForm((prev) => ({
      ...prev,
      sizes: prev.sizes.includes(size)
        ? prev.sizes.filter((s) => s !== size)
        : [...prev.sizes, size],
    }));
  };

  const toggleColor = (clr) => {
    unlockEditIfNeeded();
    setForm((prev) => {
      const clrHex = (clr.hex || '').toLowerCase();
      const exists = prev.colors.some(
        (c) =>
          (c.hex || '').toLowerCase() === clrHex ||
          c.name.toLowerCase() === clr.name.toLowerCase()
      );
      if (exists) {
        if (prev.colors.length <= 1) {
          showToast('Keep at least one colour for this product.', 'error');
          return prev;
        }
        return {
          ...prev,
          colors: prev.colors.filter(
            (c) =>
              (c.hex || '').toLowerCase() !== clrHex &&
              c.name.toLowerCase() !== clr.name.toLowerCase()
          ),
        };
      }
      return {
        ...prev,
        colors: [
          ...prev.colors,
          { name: clr.name, hex: clr.hex, image: prev.images?.[0] || PRESET_IMAGES[0] },
        ],
      };
    });
  };

  const handleAddAutoColor = () => {
    unlockEditIfNeeded();
    const hexLower = customColorHex.toLowerCase();
    const alreadyExists = form.colors.some((c) => (c.hex || '').toLowerCase() === hexLower);
    if (alreadyExists) {
      return showToast('This colour is already selected.', 'info');
    }
    const baseName = getAutoColorName(customColorHex);
    const nameExists = form.colors.some((c) => c.name.toLowerCase() === baseName.toLowerCase());
    const finalName = nameExists ? `${baseName} (${customColorHex.toUpperCase()})` : baseName;
    setForm((prev) => ({
      ...prev,
      colors: [
        ...prev.colors,
        { name: finalName, hex: customColorHex, image: prev.images?.[0] || PRESET_IMAGES[0] },
      ],
    }));
  };

  const handleImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setForm((prev) => ({ ...prev, images: [...prev.images, reader.result] }));
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim()) return showToast('Product name is required.', 'error');
    if (Number(form.price) <= 0 || Number(form.mrp) < Number(form.price)) {
      return showToast('Original Amount / MRP must be greater than or equal to Selling Price.', 'error');
    }
    if (!form.colors || form.colors.length === 0) {
      return showToast('Select at least one colour.', 'error');
    }

    const chosenSubcategory =
      ensureSubcategoryInCategory(form.categorySlug, newSubcategory.trim() || form.subcategory) ||
      'Signature';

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
      subcategory: chosenSubcategory,
      slug,
      price: Number(form.price),
      mrp: Number(form.mrp),
      costPrice: Number(form.costPrice || 0),
      discountPercentage: calcOfferFromPrices(form.price, form.mrp),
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
            <button
              type="button"
              onClick={() => setEditUnlocked(true)}
              className="px-5 py-2.5 rounded-xl bg-[#D2622A] hover:bg-[#B64F1D] text-white text-xs sm:text-sm font-semibold"
            >
              Edit This Product
            </button>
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
                  <AdminSelect
                    disabled={isViewOnly}
                    value={form.categorySlug}
                    onChange={handleCategoryChange}
                    options={adminCategories.map((c) => ({ value: c.slug, label: c.name }))}
                    ariaLabel="Category"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-[#7A4A22] block mb-1">
                    Subcategory
                  </label>
                  <div className="space-y-2">
                    <AdminSelect
                      disabled={isViewOnly}
                      value={form.subcategory || ''}
                      onChange={(val) => setForm({ ...form, subcategory: val })}
                      options={subcategoryOptions}
                      placeholder="Select subcategory"
                      ariaLabel="Subcategory"
                    />
                    {!isViewOnly && (
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={newSubcategory}
                          onChange={(e) => setNewSubcategory(e.target.value)}
                          placeholder="Not listed? Add new..."
                          className="flex-1 min-w-0 h-9 px-3 rounded-xl bg-[#F7F7F7] border border-[#EAEAEA] text-xs"
                        />
                        <button
                          type="button"
                          onClick={handleAddSubcategory}
                          className="px-3 h-9 rounded-xl bg-[#FDF3EA] border border-[#D2622A]/30 text-[#D2622A] text-xs font-semibold hover:bg-[#D2622A] hover:text-white transition-colors shrink-0"
                        >
                          + Add
                        </button>
                      </div>
                    )}
                  </div>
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
                  <>
                    <label className="aspect-[3/4] rounded-xl border-2 border-dashed border-[#D2622A]/40 hover:border-[#D2622A] bg-[#FDF3EA]/50 flex flex-col items-center justify-center gap-1 text-xs text-[#7A4A22] cursor-pointer text-center px-2">
                      <Upload className="w-4 h-4 text-[#D2622A]" />
                      <span className="font-medium">Upload Image</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageUpload}
                        className="hidden"
                      />
                    </label>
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
                  </>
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

              <div className="pt-2 border-t border-[#F0EAE4] space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-medium text-[#7A4A22]">Available Colours *</p>
                  <span className="text-[11px] text-[#7A4A22]/80">
                    {form.colors?.length || 0} selected
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  {swatchOptions.map((clr) => {
                    const active = (form.colors || []).some(
                      (c) =>
                        (c.hex || '').toLowerCase() === (clr.hex || '').toLowerCase() ||
                        c.name.toLowerCase() === clr.name.toLowerCase()
                    );
                    const light = isLightColor(clr.hex);
                    return (
                      <button
                        key={`${clr.name}-${clr.hex}`}
                        type="button"
                        onClick={() => toggleColor(clr)}
                        title={clr.name}
                        aria-label={`Select colour ${clr.name}`}
                        aria-pressed={active}
                        className={`w-9 h-9 rounded-full flex items-center justify-center transition-all border cursor-pointer ${
                          active
                            ? 'ring-2 ring-[#1C1C1C] ring-offset-2 border-black/20 scale-105'
                            : 'border-black/15 hover:scale-105 opacity-85 hover:opacity-100'
                        }`}
                        style={{ backgroundColor: clr.hex }}
                      >
                        {active && (
                          <Check
                            className={`w-4 h-4 ${light ? 'text-[#1C1C1C]' : 'text-white'}`}
                            strokeWidth={2.5}
                          />
                        )}
                      </button>
                    );
                  })}

                  <div className="inline-flex flex-wrap items-center gap-2 pt-2 sm:pt-0 sm:pl-2.5 sm:ml-1 border-t sm:border-t-0 sm:border-l border-[#EAEAEA] w-full sm:w-auto">
                    <label
                      className="inline-flex items-center gap-2 px-2.5 h-9 rounded-full bg-[#F7F7F7] border border-[#EAEAEA] hover:border-[#D2622A] cursor-pointer transition-colors"
                      title="Pick custom colour"
                    >
                      <input
                        type="color"
                        value={customColorHex}
                        onChange={(e) => {
                          unlockEditIfNeeded();
                          setCustomColorHex(e.target.value);
                        }}
                        aria-label="Custom colour picker"
                        className="w-6 h-6 p-0 border-0 rounded-full bg-transparent cursor-pointer shrink-0"
                      />
                      <span className="text-[11px] font-medium text-[#7A4A22]">Custom</span>
                    </label>
                    <button
                      type="button"
                      onClick={handleAddAutoColor}
                      className="px-3.5 h-9 rounded-full bg-[#FDF3EA] border border-[#D2622A]/30 text-[#D2622A] text-xs font-semibold hover:bg-[#D2622A] hover:text-white transition-colors shrink-0"
                    >
                      + Add Colour
                    </button>
                  </div>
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
              <h2 className="text-base font-semibold text-[#1C1C1C]">C. Pricing, Offer & Stock</h2>
              <div className="space-y-3">
                <div>
                  <label className="text-xs font-medium text-[#7A4A22] block mb-1">
                    Selling Price (₹) *
                  </label>
                  <input
                    type="number"
                    min="0"
                    disabled={isViewOnly}
                    value={form.price}
                    onChange={(e) => handleSellingPriceChange(e.target.value)}
                    className="w-full h-10 px-3.5 rounded-xl bg-[#F7F7F7] border border-[#EAEAEA] text-sm font-semibold text-[#1C1C1C]"
                  />
                </div>
                <div className="grid grid-cols-2 gap-2.5">
                  <div>
                    <label className="text-xs font-medium text-[#7A4A22] block mb-1">
                      Admin Cost Price (₹)
                    </label>
                    <input
                      type="number"
                      min="0"
                      disabled={isViewOnly}
                      value={form.costPrice || 0}
                      onChange={(e) => setForm({ ...form, costPrice: Number(e.target.value) })}
                      className="w-full h-10 px-3 rounded-xl bg-[#F7F7F7] border border-[#EAEAEA] text-sm"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-[#7A4A22] block mb-1">
                      Offer Discount (%)
                    </label>
                    <input
                      type="number"
                      min="0"
                      max="95"
                      disabled={isViewOnly}
                      value={offerPercent}
                      onChange={(e) => handleOfferPercentChange(e.target.value)}
                      className="w-full h-10 px-3 rounded-xl bg-[#F7F7F7] border border-[#EAEAEA] text-sm font-semibold text-[#D2622A]"
                    />
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="text-xs font-medium text-[#7A4A22]">
                      Original Amount / MRP (₹)
                    </label>
                    <span className="text-[11px] font-semibold text-[#D2622A]">
                      Auto-calculated ({discountPct}% OFF)
                    </span>
                  </div>
                  <input
                    type="number"
                    min="0"
                    disabled={isViewOnly}
                    value={form.mrp}
                    onChange={(e) => handleMrpChange(e.target.value)}
                    className="w-full h-10 px-3.5 rounded-xl bg-[#FDF3EA]/60 border border-[#D2622A]/25 text-sm font-semibold text-[#1C1C1C]"
                  />
                </div>
                <div className="rounded-xl bg-[#FDF3EA] border border-[#EAEAEA] px-3.5 py-2.5 text-xs space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-[#7A4A22]">Customer Sees</span>
                    <span className="font-semibold text-[#1C1C1C]">
                      ₹{(Number(form.price) || 0).toLocaleString('en-IN')}{' '}
                      <span className="line-through text-[#7A4A22]/60 font-normal">
                        ₹{(Number(form.mrp) || 0).toLocaleString('en-IN')}
                      </span>{' '}
                      <span className="text-[#D2622A]">({discountPct}% OFF)</span>
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[#7A4A22]">Net Profit Margin</span>
                    <span className={`font-semibold ${netMargin >= 0 ? 'text-emerald-700' : 'text-red-600'}`}>
                      ₹{netMargin.toLocaleString('en-IN')} ({marginPct}%)
                    </span>
                  </div>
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
              <AdminSelect
                disabled={isViewOnly}
                value={form.status}
                onChange={(val) => setForm({ ...form, status: val })}
                options={['Published', 'Draft', 'Scheduled']}
                ariaLabel="Visibility status"
              />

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
                    className="w-4 h-4 rounded accent-[#D2622A]"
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
