import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';
import { useToast } from '../../context/ToastContext';

const ICON_MAP = {
  success: { icon: CheckCircle2, cls: 'text-[#2E9E5B]' },
  error: { icon: AlertCircle, cls: 'text-[#D64545]' },
  info: { icon: Info, cls: 'text-[#D2622A]' },
};

export default function ToastContainer() {
  const { toasts, removeToast } = useToast();

  if (toasts.length === 0) return null;

  return (
    <div
      aria-live="polite"
      className="fixed top-20 right-4 z-50 flex flex-col gap-2 max-w-sm w-[calc(100vw-2rem)] sm:w-auto pointer-events-none"
    >
      {toasts.map((toast) => {
        const meta = ICON_MAP[toast.type] || ICON_MAP.success;
        const Icon = meta.icon;
        return (
          <div
            key={toast.id}
            role="status"
            className="pointer-events-auto flex items-center gap-3 bg-white border border-[#EFE2D5] shadow-elevated rounded-2xl px-4 py-3 text-sm text-[#1C1C1C] animate-fade-slide-up"
          >
            <Icon className={`w-5 h-5 shrink-0 ${meta.cls}`} />
            <span className="flex-1 font-medium leading-snug">{toast.message}</span>
            <button
              type="button"
              onClick={() => removeToast(toast.id)}
              aria-label="Dismiss notification"
              className="p-1 text-[#7A4A22]/70 hover:text-[#1C1C1C] rounded-full transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
