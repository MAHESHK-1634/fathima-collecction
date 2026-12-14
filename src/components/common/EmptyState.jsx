import { Link } from 'react-router-dom';
import { Sparkles } from 'lucide-react';

export default function EmptyState({
  icon: Icon = Sparkles,
  title,
  description,
  actionLabel,
  actionTo,
  onAction,
}) {
  return (
    <div className="bg-white rounded-[24px] border border-[#EFE2D5] p-8 sm:p-12 text-center max-w-lg mx-auto shadow-soft space-y-4">
      <div className="w-16 h-16 rounded-full bg-[#FDF3EA] border border-[#EFE2D5] flex items-center justify-center mx-auto text-[#D2622A]">
        <Icon className="w-7 h-7" />
      </div>
      <h2 className="font-serif text-2xl sm:text-3xl text-[#1C1C1C]">{title}</h2>
      {description && (
        <p className="text-sm text-[#7A4A22]/85 leading-relaxed max-w-sm mx-auto">
          {description}
        </p>
      )}
      {(actionLabel && (actionTo || onAction)) && (
        <div className="pt-2">
          {actionTo ? (
            <Link
              to={actionTo}
              className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-[#D2622A] hover:bg-[#B64F1D] text-white text-sm font-medium transition-colors min-h-[44px]"
            >
              {actionLabel}
            </Link>
          ) : (
            <button
              type="button"
              onClick={onAction}
              className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-[#D2622A] hover:bg-[#B64F1D] text-white text-sm font-medium transition-colors min-h-[44px]"
            >
              {actionLabel}
            </button>
          )}
        </div>
      )}
    </div>
  );
}
