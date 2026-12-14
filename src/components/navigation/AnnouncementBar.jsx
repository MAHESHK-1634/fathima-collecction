import { useEffect, useState } from 'react';
import { Copy, Check, Sparkles, X } from 'lucide-react';
import { ANNOUNCEMENTS } from '../../data/banners';
import { useToast } from '../../context/ToastContext';

export default function AnnouncementBar() {
  const [index, setIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const { showToast } = useToast();

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % ANNOUNCEMENTS.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  if (dismissed) return null;

  const current = ANNOUNCEMENTS[index];

  const handleCopyCode = () => {
    if (!current.code) return;
    navigator.clipboard?.writeText(current.code);
    setCopied(true);
    showToast(`Coupon code ${current.code} copied!`, 'success');
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-[#4D2C12] text-[#FDF3EA] text-xs py-2 px-4 relative z-40 border-b border-[#7A4A22]/40">
      <div className="max-w-7xl mx-auto flex items-center justify-center gap-2 pr-6 text-center">
        <Sparkles className="w-3.5 h-3.5 text-[#E8A317] shrink-0 hidden sm:inline" />
        <p className="font-normal tracking-wide truncate sm:whitespace-normal">
          {current.text}{' '}
          {current.code && (
            <button
              type="button"
              onClick={handleCopyCode}
              className="inline-flex items-center gap-1 ml-1 px-2 py-0.5 rounded-full bg-[#E8A317]/20 border border-[#E8A317]/50 text-[#F4C762] font-semibold hover:bg-[#E8A317]/30 transition-colors"
              title="Click to copy coupon code"
            >
              <span>{current.code}</span>
              {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
            </button>
          )}
        </p>
        <button
          type="button"
          onClick={() => setDismissed(true)}
          aria-label="Close announcement bar"
          className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-[#FDF3EA]/70 hover:text-white transition-colors"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
