import { TrendingUp, TrendingDown } from 'lucide-react';

export default function DashboardStatCard({
  title,
  value,
  change = '+0%',
  positive = true,
  comparison = 'vs last period',
  icon: Icon,
  accentClass = 'bg-[#FDF3EA] text-[#D2622A]',
}) {
  return (
    <div className="bg-white rounded-2xl border border-[#EAEAEA] p-4 sm:p-5 flex flex-col justify-between gap-3 hover:border-[#D2622A]/40 transition-colors">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs font-medium text-[#7A4A22] truncate">{title}</p>
          <p className="text-xl sm:text-2xl font-bold text-[#1C1C1C] mt-1 tracking-tight">
            {value}
          </p>
        </div>
        {Icon && (
          <div
            className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${accentClass}`}
          >
            <Icon className="w-5 h-5" />
          </div>
        )}
      </div>

      <div className="flex items-center gap-1.5 text-[11px]">
        <span
          className={`inline-flex items-center gap-0.5 font-semibold px-1.5 py-0.5 rounded-md ${
            positive ? 'bg-[#2E9E5B]/10 text-[#2E9E5B]' : 'bg-[#D64545]/10 text-[#D64545]'
          }`}
        >
          {positive ? (
            <TrendingUp className="w-3 h-3" />
          ) : (
            <TrendingDown className="w-3 h-3" />
          )}
          {change}
        </span>
        <span className="text-[#7A4A22]/75 truncate">{comparison}</span>
      </div>
    </div>
  );
}
