import { useMemo, useState } from 'react';
import { Search, Wand2, Barcode } from 'lucide-react';
import { useAdmin } from '../../../context/AdminContext';
import { useToast } from '../../../context/ToastContext';
import AdminLayout from '../../../components/admin/AdminLayout';

export default function AdminSkuPage() {
  const { adminProducts, setAdminProducts, logActivity } = useAdmin();
  const { showToast } = useToast();

  const [query, setQuery] = useState('');
  const [pattern, setPattern] = useState('FLC-{CAT}-{NUM}');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return adminProducts.filter(
      (p) => !q || p.sku?.toLowerCase().includes(q) || p.name.toLowerCase().includes(q)
    );
  }, [adminProducts, query]);

  const updateSku = (prodId, nextSku) => {
    const clean = nextSku.trim().toUpperCase();
    if (!clean) return showToast('SKU cannot be empty.', 'error');
    const duplicate = adminProducts.some((p) => p.id !== prodId && p.sku === clean);
    if (duplicate) return showToast(`Duplicate SKU "${clean}" is not allowed.`, 'error');
    setAdminProducts((prev) =>
      prev.map((p) => (p.id === prodId ? { ...p, sku: clean } : p))
    );
    logActivity('Updated SKU', 'SKU Management', clean);
    showToast(`Updated SKU to ${clean}`, 'success');
  };

  const regenerateAll = () => {
    setAdminProducts((prev) =>
      prev.map((p, idx) => {
        const catCode = (p.category || 'GEN').slice(0, 3).toUpperCase();
        const num = String(101 + idx);
        const sku = pattern.replace('{CAT}', catCode).replace('{NUM}', num);
        return { ...p, sku };
      })
    );
    logActivity('Auto-generated SKUs via pattern', 'SKU Management', pattern);
    showToast('Regenerated unique SKUs across catalog', 'success');
  };

  return (
    <AdminLayout breadcrumb="SKU Management">
      <div className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-[#1C1C1C]">SKU Management</h1>
            <p className="text-xs sm:text-sm text-[#7A4A22]">
              Enforce unique SKU formatting across products and variants.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={pattern}
              onChange={(e) => setPattern(e.target.value)}
              aria-label="SKU pattern"
              className="h-10 px-3 rounded-xl bg-white border border-[#EAEAEA] text-xs font-mono"
            />
            <button
              type="button"
              onClick={regenerateAll}
              className="inline-flex items-center gap-1.5 px-4 h-10 rounded-xl bg-[#D2622A] text-white text-xs font-semibold shrink-0"
            >
              <Wand2 className="w-3.5 h-3.5" /> Auto-Generate
            </button>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-[#EAEAEA] p-4">
          <div className="relative max-w-md">
            <Search className="w-4 h-4 text-[#7A4A22]/70 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Lookup product by SKU..."
              className="w-full h-10 pl-9 pr-3 rounded-xl bg-[#F7F7F7] border border-[#EAEAEA] text-xs sm:text-sm"
            />
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-[#EAEAEA] divide-y divide-[#EAEAEA]">
          {filtered.map((p) => (
            <div
              key={p.id}
              className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div className="flex items-center gap-3">
                <Barcode className="w-5 h-5 text-[#D2622A] shrink-0" />
                <div>
                  <p className="text-sm font-medium text-[#1C1C1C]">{p.name}</p>
                  <p className="text-xs text-[#7A4A22]">
                    {p.category} • {p.sizes.length * p.colors.length} variants
                  </p>
                </div>
              </div>
              <input
                type="text"
                defaultValue={p.sku}
                onBlur={(e) => {
                  if (e.target.value !== p.sku) updateSku(p.id, e.target.value);
                }}
                aria-label={`SKU for ${p.name}`}
                className="h-9 px-3 rounded-lg bg-[#F7F7F7] border border-[#EAEAEA] text-xs font-mono uppercase focus:outline-none focus:border-[#D2622A]"
              />
            </div>
          ))}
        </div>
      </div>
    </AdminLayout>
  );
}
