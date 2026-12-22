import { useState } from 'react';
import { formatPrice } from '../../utils/formatPrice';

const TIMEFRAMES = [
  { key: 'daily', label: 'Daily' },
  { key: 'weekly', label: 'Weekly' },
  { key: 'monthly', label: 'Monthly' },
  { key: 'yearly', label: 'Yearly' },
];

export default function ChartCard({ salesSeries, dateFactor = 1 }) {
  const [timeframe, setTimeframe] = useState('daily');
  const [hoveredIdx, setHoveredIdx] = useState(null);

  const rawPoints = salesSeries?.[timeframe] || [];
  const points = rawPoints.map((pt) => ({
    ...pt,
    revenue: Math.round(pt.revenue * (timeframe === 'daily' ? dateFactor : 1)),
    orders: Math.max(1, Math.round(pt.orders * (timeframe === 'daily' ? dateFactor : 1))),
  }));

  const maxRev = Math.max(...points.map((p) => p.revenue), 1);
  const totalPeriodRevenue = points.reduce((s, p) => s + p.revenue, 0);
  const totalPeriodOrders = points.reduce((s, p) => s + p.orders, 0);

  return (
    <div className="bg-white rounded-2xl border border-[#EAEAEA] p-4 sm:p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-base sm:text-lg font-semibold text-[#1C1C1C]">
            Sales & Revenue Analytics
          </h2>
          <p className="text-xs text-[#7A4A22] mt-0.5">
            {formatPrice(totalPeriodRevenue)} across {totalPeriodOrders} orders ({timeframe})
          </p>
        </div>

        <div className="inline-flex rounded-xl bg-[#F7F7F7] p-1 border border-[#EAEAEA] self-start sm:self-auto">
          {TIMEFRAMES.map((tf) => (
            <button
              key={tf.key}
              type="button"
              onClick={() => {
                setTimeframe(tf.key);
                setHoveredIdx(null);
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                timeframe === tf.key
                  ? 'bg-[#D2622A] text-white shadow-xs'
                  : 'text-[#7A4A22] hover:text-[#1C1C1C]'
              }`}
            >
              {tf.label}
            </button>
          ))}
        </div>
      </div>

      {/* Interactive Bar + Value Visualization */}
      <div className="relative pt-8 pb-2">
        <div className="grid grid-cols-1 gap-2">
          <div className="flex items-end justify-between gap-2 sm:gap-4 h-52 sm:h-60 border-b border-[#EAEAEA] pb-2 px-1">
            {points.map((pt, idx) => {
              const heightPct = Math.max(10, Math.round((pt.revenue / maxRev) * 100));
              const active = hoveredIdx === idx;
              return (
                <div
                  key={pt.label}
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onMouseLeave={() => setHoveredIdx(null)}
                  onClick={() => setHoveredIdx(active ? null : idx)}
                  className="flex-1 h-full flex flex-col items-center justify-end gap-2 group cursor-pointer relative"
                >
                  {active && (
                    <div className="absolute -top-9 left-1/2 -translate-x-1/2 z-20 bg-[#1C1C1C] text-white text-[10px] sm:text-[11px] px-2.5 py-1 rounded-lg shadow-md whitespace-nowrap pointer-events-none">
                      <span className="font-semibold">{formatPrice(pt.revenue)}</span> • {pt.orders}{' '}
                      ord
                    </div>
                  )}

                  <div className="w-full max-w-[44px] h-full flex items-end">
                    <div
                      className={`w-full rounded-t-xl transition-all duration-300 ${
                        active
                          ? 'bg-[#D2622A]'
                          : 'bg-gradient-to-t from-[#D2622A]/85 to-[#E8A317]/80 group-hover:from-[#D2622A] group-hover:to-[#D2622A]'
                      }`}
                      style={{ height: `${heightPct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex items-center justify-between gap-2 sm:gap-4 px-1">
            {points.map((pt) => (
              <div key={pt.label} className="flex-1 text-center">
                <span className="text-[11px] font-medium text-[#7A4A22]">{pt.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
