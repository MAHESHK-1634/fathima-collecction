import { useState } from 'react';
import { Tag, X, CheckCircle2, AlertCircle } from 'lucide-react';
import { useCart } from '../../context/CartContext';

const DEMO_COUPONS = ['WELCOME10', 'FLAT200', 'FESTIVE20'];

export default function CouponBox() {
  const { appliedCoupon, applyCoupon, removeCoupon } = useCart();
  const [code, setCode] = useState('');
  const [feedback, setFeedback] = useState(null);

  const handleApply = (targetCode) => {
    const res = applyCoupon(targetCode);
    setFeedback(res);
    if (res.ok) setCode('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    handleApply(code);
  };

  return (
    <div className="bg-white rounded-[20px] border border-[#EFE2D5] p-4 sm:p-5 space-y-3.5 shadow-card">
      <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#7A4A22]">
        <Tag className="w-4 h-4 text-[#D2622A]" />
        <span>Apply Demonstration Coupon</span>
      </div>

      {appliedCoupon ? (
        <div className="flex items-center justify-between gap-2 p-3 rounded-2xl bg-[#2E9E5B]/10 border border-[#2E9E5B]/30">
          <div className="flex items-center gap-2 text-xs">
            <CheckCircle2 className="w-4 h-4 text-[#2E9E5B] shrink-0" />
            <div>
              <p className="font-semibold text-[#1C1C1C]">{appliedCoupon.code} Applied</p>
              <p className="text-[#7A4A22]">{appliedCoupon.label}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              removeCoupon();
              setFeedback(null);
            }}
            aria-label="Remove coupon"
            className="p-1.5 rounded-full hover:bg-white text-[#7A4A22]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="flex gap-2">
          <input
            type="text"
            value={code}
            onChange={(e) => setCode(e.target.value.toUpperCase())}
            placeholder="Enter coupon code"
            aria-label="Coupon code"
            className="flex-1 min-w-0 h-11 px-4 rounded-full bg-[#FDF3EA] border border-[#EFE2D5] text-sm uppercase placeholder:normal-case focus:outline-none focus:border-[#D2622A]"
          />
          <button
            type="submit"
            className="shrink-0 px-5 h-11 rounded-full bg-[#1C1C1C] hover:bg-[#D2622A] text-white text-xs font-semibold transition-colors min-h-[44px]"
          >
            Apply
          </button>
        </form>
      )}

      {feedback && !appliedCoupon && (
        <p
          className={`text-xs flex items-center gap-1.5 ${
            feedback.ok ? 'text-[#2E9E5B]' : 'text-[#D64545]'
          }`}
        >
          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
          <span>{feedback.message}</span>
        </p>
      )}

      <div className="flex flex-wrap items-center gap-1.5 pt-1">
        <span className="text-[11px] text-[#7A4A22]/75 mr-1">Try:</span>
        {DEMO_COUPONS.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => handleApply(c)}
            className="px-2.5 py-1 rounded-full bg-[#FDF3EA] border border-dashed border-[#D2622A]/50 text-[11px] font-semibold text-[#7A4A22] hover:bg-[#F6DCC6] transition-colors"
          >
            {c}
          </button>
        ))}
      </div>
    </div>
  );
}
