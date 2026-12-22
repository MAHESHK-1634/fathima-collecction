import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  Package,
  ArrowRight,
  MessageCircle,
  Copy,
  Check,
  ChevronDown,
} from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useToast } from '../../context/ToastContext';
import { formatPrice } from '../../utils/formatPrice';
import {
  buildAdminOrderWhatsAppText,
  buildAdminOrderWhatsAppUrl,
} from '../../utils/whatsappOrderMessage';
import EmptyState from '../../components/common/EmptyState';

export default function OrderSuccessPage() {
  const { lastOrder } = useCart();
  const { showToast } = useToast();
  const [showMessagePreview, setShowMessagePreview] = useState(false);
  const [copied, setCopied] = useState(false);

  if (!lastOrder) {
    return (
      <div className="py-16 px-4">
        <EmptyState
          icon={Package}
          title="No Recent Order Found"
          description="Explore our collections or check your order history in My Account."
          actionLabel="Continue Shopping"
          actionTo="/products"
        />
      </div>
    );
  }

  const whatsappText = buildAdminOrderWhatsAppText(lastOrder);
  const whatsappUrl = buildAdminOrderWhatsAppUrl(lastOrder);

  const handleCopy = () => {
    navigator.clipboard?.writeText(whatsappText);
    setCopied(true);
    showToast('Order WhatsApp message copied!', 'success');
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="py-10 sm:py-16 px-4">
      <div className="max-w-2xl mx-auto bg-white rounded-[28px] border border-[#EFE2D5] shadow-elevated p-5 sm:p-10 space-y-6 animate-fade-slide-up">
        <div className="text-center space-y-3">
          <div className="w-16 h-16 rounded-full bg-[#2E9E5B]/15 text-[#2E9E5B] flex items-center justify-center mx-auto animate-heart-pop">
            <CheckCircle2 className="w-9 h-9" />
          </div>
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D2622A] block">
            Order Placed (Frontend Simulation)
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl text-[#1C1C1C]">
            Thank You for Shopping With Us!
          </h1>
          <p className="text-sm text-[#7A4A22] max-w-md mx-auto">
            Your demonstration order <strong className="text-[#1C1C1C]">#{lastOrder.id}</strong> has
            been recorded locally. No real payment or external courier dispatch has occurred.
          </p>
        </div>

        {/* Summary Box */}
        <div className="bg-[#FDF3EA] rounded-2xl border border-[#EFE2D5] p-4 sm:p-5 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <p className="font-semibold uppercase tracking-wider text-[#7A4A22]/75">
                Delivery Address
              </p>
              <p className="font-semibold text-[#1C1C1C] mt-1">{lastOrder.address?.fullName}</p>
              <p className="text-[#7A4A22]">
                {lastOrder.address?.house}, {lastOrder.address?.street}, {lastOrder.address?.city}{' '}
                — {lastOrder.address?.pinCode}
              </p>
            </div>
            <div>
              <p className="font-semibold uppercase tracking-wider text-[#7A4A22]/75">
                Payment & Total
              </p>
              <p className="font-semibold text-[#1C1C1C] mt-1">{lastOrder.paymentMethod}</p>
              <p className="text-sm font-semibold text-[#D2622A] mt-0.5">
                {formatPrice(lastOrder.total)}
              </p>
            </div>
          </div>

          <div className="pt-3 border-t border-[#EFE2D5] space-y-2.5">
            {lastOrder.items?.map((item) => (
              <div
                key={`${item.id}-${item.selectedSize}-${item.selectedColor}`}
                className="flex items-start justify-between gap-3 text-xs"
              >
                <div className="flex items-start gap-3 min-w-0">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-12 h-16 rounded-lg object-cover object-top shrink-0"
                  />
                  <div className="min-w-0">
                    <p className="font-medium text-[#1C1C1C] line-clamp-2 sm:truncate">
                      {item.name}
                    </p>
                    <p className="text-[#7A4A22] mt-0.5">
                      {item.selectedSize} • {item.selectedColor} × {item.quantity}
                    </p>
                  </div>
                </div>
                <span className="font-semibold text-[#1C1C1C] shrink-0">
                  {formatPrice(item.price * item.quantity)}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* WhatsApp Admin Notification Action + Formatted Message Preview */}
        <div className="rounded-2xl border border-[#25D366]/35 bg-[#25D366]/10 p-4 sm:p-5 space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#146C35]">
                WhatsApp Order Notification
              </p>
              <p className="text-xs text-[#1C1C1C]/80 mt-0.5">
                Send full order, customer address & product image link to Admin WhatsApp.
              </p>
            </div>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#25D366] hover:bg-[#1FB858] text-white text-xs font-semibold shrink-0 min-h-[42px]"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Send to Admin WhatsApp</span>
            </a>
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-[#25D366]/20 text-xs">
            <button
              type="button"
              onClick={() => setShowMessagePreview((v) => !v)}
              className="inline-flex items-center gap-1 font-semibold text-[#146C35]"
            >
              <span>{showMessagePreview ? 'Hide' : 'Preview'} Formatted Message</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform ${
                  showMessagePreview ? 'rotate-180' : ''
                }`}
              />
            </button>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1 font-semibold text-[#146C35]"
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied' : 'Copy Message'}</span>
            </button>
          </div>

          {showMessagePreview && (
            <pre className="p-3.5 rounded-xl bg-white border border-[#EFE2D5] text-[11px] text-[#1C1C1C] whitespace-pre-wrap font-sans leading-relaxed overflow-x-auto">
              {whatsappText}
            </pre>
          )}
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-1">
          <Link
            to={`/account/orders/${lastOrder.id}`}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#1C1C1C] hover:bg-[#D2622A] text-white text-sm font-medium transition-colors min-h-[46px]"
          >
            <span>View My Orders</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            to="/products"
            className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 rounded-full border border-[#EFE2D5] bg-[#FDF3EA] hover:bg-[#F6DCC6] text-[#1C1C1C] text-sm font-medium transition-colors min-h-[46px]"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
}
