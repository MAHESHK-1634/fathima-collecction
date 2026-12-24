import { useState } from 'react';
import { Pencil, Trash2, Plus, Upload, Image as ImageIcon, X } from 'lucide-react';
import { useAdmin } from '../../../context/AdminContext';
import { useToast } from '../../../context/ToastContext';
import AdminLayout from '../../../components/admin/AdminLayout';
import StatusBadge from '../../../components/admin/StatusBadge';
import Modal from '../../../components/common/Modal';

const HERO_PRESET_IMAGES = [
  '/images/hero-festive.jpg',
  '/images/hero-silk-saree.jpg',
  '/images/hero-bridal-ethnic.jpg',
];

export default function AdminContentPage() {
  const { adminBanners, setAdminBanners, logActivity } = useAdmin();
  const { showToast } = useToast();

  const [sections, setSections] = useState([
    { id: 'hero', name: 'Hero Slider', enabled: true },
    { id: 'trust', name: 'Trust Benefits Bar', enabled: true },
    { id: 'categories', name: 'Shop by Category', enabled: true },
    { id: 'new_arrivals', name: 'New Arrivals', enabled: true },
    { id: 'best_sellers', name: 'Best Sellers', enabled: true },
    { id: 'promo', name: 'Promotional Sale Banner', enabled: true },
    { id: 'reviews', name: 'Customer Reviews & Photo Gallery', enabled: true },
  ]);

  const [bannerModalOpen, setBannerModalOpen] = useState(false);
  const [editingBanner, setEditingBanner] = useState(null);
  const [title, setTitle] = useState('');
  const [eyebrow, setEyebrow] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [image, setImage] = useState(HERO_PRESET_IMAGES[0]);
  const [active, setActive] = useState(true);

  const openAdd = () => {
    setEditingBanner(null);
    setEyebrow('NEW SEASON');
    setTitle('');
    setSubtitle('');
    setImage(HERO_PRESET_IMAGES[adminBanners.length % HERO_PRESET_IMAGES.length]);
    setActive(true);
    setBannerModalOpen(true);
  };

  const openEdit = (b) => {
    setEditingBanner(b);
    setEyebrow(b.eyebrow || '');
    setTitle((b.title || '').replace('\n', ' '));
    setSubtitle(b.subtitle || '');
    setImage(b.image || HERO_PRESET_IMAGES[0]);
    setActive(Boolean(b.active));
    setBannerModalOpen(true);
  };

  const handleBannerImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setImage(reader.result);
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const saveBanner = (e) => {
    e.preventDefault();
    if (!title.trim()) return showToast('Banner heading is required.', 'error');
    if (!image.trim()) return showToast('Please upload or choose a banner image.', 'error');

    if (editingBanner) {
      setAdminBanners((prev) =>
        prev.map((b) =>
          b.id === editingBanner.id
            ? { ...b, eyebrow: eyebrow.trim(), title: title.trim(), subtitle: subtitle.trim(), image, active }
            : b
        )
      );
      logActivity('Updated homepage banner', 'Content', title.trim());
      showToast('Banner updated successfully.', 'success');
    } else {
      const slide = {
        id: `slide-${Date.now()}`,
        eyebrow: eyebrow.trim() || 'NEW DROP',
        title: title.trim(),
        subtitle: subtitle.trim(),
        primaryCta: { label: 'Shop Now', to: '/products' },
        secondaryCta: { label: 'Explore', to: '/category/sarees' },
        image,
        displayOrder: adminBanners.length + 1,
        active,
      };
      setAdminBanners((prev) => [...prev, slide]);
      logActivity('Added homepage banner', 'Content', slide.title);
      showToast('Added new hero banner slide.', 'success');
    }
    setBannerModalOpen(false);
    setEditingBanner(null);
  };

  return (
    <AdminLayout breadcrumb="Homepage Content">
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-[#1C1C1C]">
              Homepage & Banner Management
            </h1>
            <p className="text-xs sm:text-sm text-[#7A4A22]">
              Manage hero banner slides, promotional copy, and homepage section visibility.
            </p>
          </div>
          <button
            type="button"
            onClick={openAdd}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#D2622A] text-white text-xs font-semibold"
          >
            <Plus className="w-4 h-4" /> Add Banner Slide
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {adminBanners.map((b) => (
            <div
              key={b.id}
              className="bg-white rounded-2xl border border-[#EAEAEA] overflow-hidden flex flex-col justify-between"
            >
              <div className="aspect-video bg-[#4D2C12] relative">
                <img
                  src={b.image}
                  alt={b.title}
                  className="w-full h-full object-cover object-[75%_top]"
                />
                <div className="absolute top-2.5 right-2.5">
                  <StatusBadge status={b.active ? 'Active' : 'Pending'} />
                </div>
              </div>
              <div className="p-4 space-y-2">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-[#D2622A]">
                  {b.eyebrow}
                </p>
                <h2 className="font-serif text-lg text-[#1C1C1C]">{b.title.replace('\n', ' ')}</h2>
                <p className="text-xs text-[#7A4A22] line-clamp-2">{b.subtitle}</p>
                <div className="flex items-center justify-between pt-2 border-t border-[#EAEAEA]">
                  <button
                    type="button"
                    onClick={() =>
                      setAdminBanners((prev) =>
                        prev.map((x) => (x.id === b.id ? { ...x, active: !x.active } : x))
                      )
                    }
                    className="text-xs font-semibold text-[#7A4A22] hover:text-[#D2622A]"
                  >
                    {b.active ? 'Disable' : 'Enable'}
                  </button>
                  <div className="flex gap-1">
                    <button
                      type="button"
                      onClick={() => openEdit(b)}
                      className="p-1.5 rounded-lg hover:bg-[#FDF3EA] text-[#D2622A]"
                      aria-label="Edit banner"
                    >
                      <Pencil className="w-4 h-4" />
                    </button>
                    {adminBanners.length > 1 && (
                      <button
                        type="button"
                        onClick={() =>
                          setAdminBanners((prev) => prev.filter((x) => x.id !== b.id))
                        }
                        className="p-1.5 rounded-lg hover:bg-[#D64545]/10 text-[#D64545]"
                        aria-label="Delete banner"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <section className="bg-white rounded-2xl border border-[#EAEAEA] p-5 space-y-3">
          <h2 className="text-base font-semibold text-[#1C1C1C]">Homepage Section Visibility</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {sections.map((sec) => (
              <label
                key={sec.id}
                className="flex items-center justify-between p-3 rounded-xl bg-[#F7F7F7] cursor-pointer text-xs font-medium"
              >
                <span>{sec.name}</span>
                <input
                  type="checkbox"
                  checked={sec.enabled}
                  onChange={() => {
                    setSections((prev) =>
                      prev.map((s) => (s.id === sec.id ? { ...s, enabled: !s.enabled } : s))
                    );
                    showToast(`Updated ${sec.name} visibility`, 'info');
                  }}
                  className="w-4 h-4 accent-[#D2622A]"
                />
              </label>
            ))}
          </div>
        </section>
      </div>

      <Modal
        isOpen={bannerModalOpen}
        onClose={() => {
          setBannerModalOpen(false);
          setEditingBanner(null);
        }}
        title={editingBanner ? 'Edit Hero Banner' : 'Add Banner Slide'}
      >
        <form onSubmit={saveBanner} className="space-y-4">
          {/* Banner Image Upload & Preview */}
          <div className="space-y-2">
            <label className="text-xs font-medium text-[#7A4A22] block">
              Banner Image *
            </label>
            <div className="flex flex-col sm:flex-row gap-3 items-start">
              <div className="relative w-full sm:w-52 aspect-video rounded-xl overflow-hidden bg-[#4D2C12] border border-[#EFE2D5] shrink-0">
                {image ? (
                  <>
                    <img
                      src={image}
                      alt={title || 'Banner preview'}
                      className="w-full h-full object-cover object-[75%_top]"
                    />
                    <button
                      type="button"
                      onClick={() => setImage('')}
                      aria-label="Clear banner image"
                      className="absolute top-1.5 right-1.5 w-6 h-6 rounded-full bg-white/90 text-[#D64545] flex items-center justify-center shadow"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </>
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center text-white/70 text-[11px] gap-1">
                    <ImageIcon className="w-5 h-5" />
                    <span>No image selected</span>
                  </div>
                )}
              </div>

              <div className="flex-1 w-full space-y-2.5">
                <div className="flex flex-wrap items-center gap-2">
                  <label className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-[#D2622A]/40 text-[#D2622A] hover:bg-[#D2622A] hover:text-white text-xs font-semibold cursor-pointer transition-colors">
                    <Upload className="w-3.5 h-3.5" />
                    <span>Upload Banner Image</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleBannerImageUpload}
                      className="hidden"
                    />
                  </label>
                </div>

                <div>
                  <p className="text-[11px] text-[#7A4A22] mb-1">Or pick a preset slide image:</p>
                  <div className="flex flex-wrap gap-2">
                    {HERO_PRESET_IMAGES.map((preset, idx) => (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => setImage(preset)}
                        className={`relative w-14 h-9 rounded-lg overflow-hidden border-2 transition-all ${
                          image === preset ? 'border-[#D2622A] ring-2 ring-[#D2622A]/20' : 'border-[#EFE2D5]'
                        }`}
                        title={`Preset ${idx + 1}`}
                      >
                        <img
                          src={preset}
                          alt={`Preset ${idx + 1}`}
                          className="w-full h-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-medium text-[#7A4A22] block mb-1">Eyebrow</label>
              <input
                type="text"
                value={eyebrow}
                onChange={(e) => setEyebrow(e.target.value)}
                placeholder="NEW SEASON"
                className="w-full h-10 px-3 rounded-xl bg-white border border-[#EFE2D5] text-sm"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-[#7A4A22] block mb-1">Heading *</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Festive Collection"
                className="w-full h-10 px-3 rounded-xl bg-white border border-[#EFE2D5] text-sm"
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-medium text-[#7A4A22] block mb-1">Subtitle</label>
            <textarea
              rows={2}
              value={subtitle}
              onChange={(e) => setSubtitle(e.target.value)}
              placeholder="Modern ethnic wear for every celebration..."
              className="w-full p-3 rounded-xl bg-white border border-[#EFE2D5] text-sm"
            />
          </div>

          <label className="flex items-center gap-2 text-xs font-medium text-[#1C1C1C] cursor-pointer">
            <input
              type="checkbox"
              checked={active}
              onChange={(e) => setActive(e.target.checked)}
              className="w-4 h-4 accent-[#D2622A]"
            />
            <span>Active on Homepage Slider</span>
          </label>

          <div className="flex justify-end gap-2 pt-1">
            <button
              type="button"
              onClick={() => {
                setBannerModalOpen(false);
                setEditingBanner(null);
              }}
              className="px-4 py-2 rounded-xl bg-white border border-[#EFE2D5] text-xs font-semibold text-[#1C1C1C]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-[#D2622A] text-white text-xs font-semibold"
            >
              Save Banner
            </button>
          </div>
        </form>
      </Modal>
    </AdminLayout>
  );
}
