import { useState } from 'react';
import { Ruler } from 'lucide-react';
import { SIZE_CHART_DATA } from '../../data/support';
import Breadcrumbs from '../../components/common/Breadcrumbs';

export default function SizeGuidePage() {
  const [tab, setTab] = useState('kurtasAndDresses');
  const [unit, setUnit] = useState('in');

  const convertVal = (val) => {
    if (unit === 'in') return val;
    return val.replace(/(\d+(?:\.\d+)?)"/g, (_, num) => `${Math.round(Number(num) * 2.54)} cm`);
  };

  const rows = SIZE_CHART_DATA[tab] || [];

  return (
    <div className="py-3.5 sm:py-10">
      <div className="max-w-5xl mx-auto px-3 sm:px-6 lg:px-8 space-y-4 sm:space-y-7">
        <Breadcrumbs items={[{ label: 'Size Guide' }]} />

        <div className="bg-white rounded-[22px] sm:rounded-[24px] border border-[#EFE2D5] p-4 sm:p-8 shadow-soft space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D2622A]">
                <Ruler className="w-3.5 h-3.5" /> Fit & Measurements
              </span>
              <h1 className="font-serif text-3xl sm:text-4xl text-[#1C1C1C] mt-1">
                Fathima Size Guide
              </h1>
            </div>

            <div className="inline-flex rounded-full bg-[#FDF3EA] p-1 border border-[#EFE2D5]">
              {['in', 'cm'].map((u) => (
                <button
                  key={u}
                  type="button"
                  onClick={() => setUnit(u)}
                  className={`px-4 py-1.5 rounded-full text-xs font-semibold uppercase ${
                    unit === u ? 'bg-[#D2622A] text-white' : 'text-[#7A4A22]'
                  }`}
                >
                  {u === 'in' ? 'Inches' : 'CM'}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {[
              { key: 'kurtasAndDresses', label: 'Dresses, Anarkalis & Kurta Sets' },
              { key: 'coordsAndTops', label: 'Co-ord Sets & Tops' },
            ].map((item) => (
              <button
                key={item.key}
                type="button"
                onClick={() => setTab(item.key)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium border ${
                  tab === item.key
                    ? 'bg-[#1C1C1C] text-white border-[#1C1C1C]'
                    : 'bg-[#FDF3EA] text-[#7A4A22] border-[#EFE2D5]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="overflow-x-auto rounded-2xl border border-[#EFE2D5]">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-[#F6DCC6]/60 text-[#7A4A22]">
                <tr>
                  <th className="py-3 px-4 font-semibold">Size</th>
                  <th className="py-3 px-4 font-semibold">Bust</th>
                  <th className="py-3 px-4 font-semibold">Waist</th>
                  <th className="py-3 px-4 font-semibold">Hip</th>
                  <th className="py-3 px-4 font-semibold">Garment Length</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EFE2D5]">
                {rows.map((row) => (
                  <tr key={row.size} className="hover:bg-[#FDF3EA]/50">
                    <td className="py-3 px-4 font-semibold text-[#1C1C1C]">{row.size}</td>
                    <td className="py-3 px-4">{convertVal(row.bust)}</td>
                    <td className="py-3 px-4">{convertVal(row.waist)}</td>
                    <td className="py-3 px-4">{convertVal(row.hip)}</td>
                    <td className="py-3 px-4">{convertVal(row.length)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="space-y-3 pt-2">
            <h2 className="font-serif text-2xl text-[#1C1C1C]">How to Measure</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {SIZE_CHART_DATA.howToMeasure.map((tip) => (
                <div
                  key={tip.title}
                  className="p-4 rounded-2xl bg-[#FDF3EA] border border-[#EFE2D5]"
                >
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#D2622A]">
                    {tip.title}
                  </p>
                  <p className="text-xs sm:text-sm text-[#7A4A22] mt-1 leading-relaxed">
                    {tip.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
