import { useState } from 'react';
import { Pencil, Trash2, Plus } from 'lucide-react';
import { useAdmin } from '../../../context/AdminContext';
import { useToast } from '../../../context/ToastContext';
import AdminLayout from '../../../components/admin/AdminLayout';
import StatusBadge from '../../../components/admin/StatusBadge';
import Modal from '../../../components/common/Modal';

export default function AdminContentPage() {
  const { adminBanners, setAdminBanners, logActivity } = useAdmin();
  const { showToast } = useToast();

  const [sections, setSections] = useState([
    { id: 'hero', name: 'Hero Slider', enabled: true },
    { id: 'trust', name: 'Trust Benefits Bar', enabled: true },
    { id: 'categories', name: 'Shop by Category', enabled: true },
    { id: 'flash', name: 'Flash Offers', enabled: true },
    { id: 'new_arrivals', name: 'New Arrivals', enabled: true },
    { id: 'best_sellers', name: 'Best Sellers', enabled: true },
    { id: 'promo', name: 'Promotional Sale Banner', enabled: true },
    { id: 'reviews', name: 'Customer Reviews & Photo Gallery', enabled: true },
  ]);

  const [editingBanner, setEditingBanner] = useState(null);
  const [title, setTitle] = useState('');
  const [eyebrow, setEyebrow] = useState('');
  const [subtitle, setSubtitle] = useState('');

  const openEdit = (b) => {
    setEditingBanner(b);
    setEyebrow(b.eyebrow);
    setTitle(b.title.replace('\n', ' '));
    setSubtitle(b.subtitle);
  };

  const saveBanner = (e) => {
    e.preventDefault();
    setAdminBanners((prev) =>
      prev.map((b) =>
        b.id === editingBanner.id ? { ...b, eyebrow, title, subtitle } : b
      )
    );
    logActivity('Updated homepage banner', 'Content', title);
    showToast('Banner updated', 'success');
    setEditingBanner(null);
  };

  const addSlide = () => {
    const slide = {
      id: `slide-${Date.now()}`,
      eyebrow: 'NEW DROP',
      title: 'Festive Silk\nShowcase',
      subtitle: 'Curated celebration sarees and embroidered silhouettes.',
      primaryCta: { label: 'Shop Now', to: '/products' },
      secondaryCta: { label: 'Explore', to: '/category/sarees' },
      image: '/images/hero-festive.jpg',
      displayOrder: adminBanners.length + 1,
      active: true,
    };
    setAdminBanners((prev) => [...prev, slide]);
    showToast('Added new hero slide', 'success');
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
            onClick={addSlide}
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
                  className="w-4 h-4 text-[#D2622A]"
                />
              </label>
            ))}
          </div>
        </section>
      </div>

      <Modal
        isOpen={Boolean(editingBanner)}
        onClose={() => setEditingBanner(null)}
        title="Edit Hero Banner"
      >
        <form onSubmit={saveBanner} className="space-y-3">
          <div>
            <label className="text-xs font-medium text-[#7A4A22] block mb-1">Eyebrow</label>
            <input
              type="text"
              value={eyebrow}
              onChange={(e) => setEyebrow(e.target.value)}
              className="w-full h-10 px-3 rounded-xl bg-white border border-[#EFE2D5] text-sm"
            />
          </div>
          <div>
            <label className="text-xs font-medium text-[#7A4A22] block mb-1">Heading</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full h-10 px-3 rounded-xl bg-white border border-[#EFE2D5] text-sm"
            />
          </div>
          <div>
            <label className="text-xs font-medium text-[#7A4A22] block mb-1">Subtitle</label>
            <textarea
              rows={2}
              value={subtitle}
              onChange={(e) => setSubtitle(e.target.value)}
              className="w-full p-3 rounded-xl bg-white border border-[#EFE2D5] text-sm"
            />
          </div>
          <div className="flex justify-end gap-2">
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
