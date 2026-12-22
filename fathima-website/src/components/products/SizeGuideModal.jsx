import { useState } from 'react';
import { Ruler } from 'lucide-react';
import Modal from '../common/Modal';
import { SIZE_CHART_DATA } from '../../data/support';

export default function SizeGuideModal({ isOpen, onClose }) {
  const [unit, setUnit] = useState('in');

  const convertVal = (val) => {
    if (unit === 'in') return val;
    return val.replace(/(\d+(?:\.\d+)?)"/g, (_, num) => `${Math.round(Number(num) * 2.54)} cm`);
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Fathima Size Guide" maxWidth="max-w-3xl">
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3 bg-white rounded-2xl border border-[#EFE2D5] p-4">
          <div className="flex items-center gap-2.5 text-sm text-[#7A4A22]">
            <Ruler className="w-4 h-4 text-[#D2622A]" />
            <span>Garment measurements for Indian silhouettes</span>
          </div>
          <div className="inline-flex rounded-full bg-[#FDF3EA] p-1 border border-[#EFE2D5]">
            {['in', 'cm'].map((u) => (
              <button
                key={u}
                type="button"
                onClick={() => setUnit(u)}
                className={`px-3.5 py-1 rounded-full text-xs font-semibold uppercase transition-colors ${
                  unit === u ? 'bg-[#D2622A] text-white' : 'text-[#7A4A22]'
                }`}
              >
                {u === 'in' ? 'Inches' : 'CM'}
              </button>
            ))}
          </div>
        </div>

        <div>
          <h3 className="font-serif text-lg text-[#1C1C1C] mb-3">
            Dresses, Anarkalis & Kurta Sets
          </h3>
          <div className="overflow-x-auto bg-white rounded-2xl border border-[#EFE2D5]">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-[#F6DCC6]/60 text-[#7A4A22]">
                <tr>
                  <th className="py-3 px-4 font-semibold">Size</th>
                  <th className="py-3 px-4 font-semibold">Bust</th>
                  <th className="py-3 px-4 font-semibold">Waist</th>
                  <th className="py-3 px-4 font-semibold">Hip</th>
                  <th className="py-3 px-4 font-semibold">Length</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EFE2D5]">
                {SIZE_CHART_DATA.kurtasAndDresses.map((row) => (
                  <tr key={row.size} className="hover:bg-[#FDF3EA]/50">
                    <td className="py-2.5 px-4 font-semibold text-[#1C1C1C]">{row.size}</td>
                    <td className="py-2.5 px-4">{convertVal(row.bust)}</td>
                    <td className="py-2.5 px-4">{convertVal(row.waist)}</td>
                    <td className="py-2.5 px-4">{convertVal(row.hip)}</td>
                    <td className="py-2.5 px-4">{convertVal(row.length)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-[#EFE2D5] p-5 space-y-3">
          <h3 className="font-serif text-lg text-[#1C1C1C]">How to Measure</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {SIZE_CHART_DATA.howToMeasure.map((tip) => (
              <div key={tip.title} className="p-3 rounded-xl bg-[#FDF3EA]">
                <p className="text-xs font-semibold text-[#D2622A] uppercase tracking-wide">
                  {tip.title}
                </p>
                <p className="text-xs text-[#7A4A22] mt-1 leading-relaxed">{tip.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Modal>
  );
}
