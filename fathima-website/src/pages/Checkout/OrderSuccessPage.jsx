import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  CheckCircle2,
  Package,
  ArrowRight,
  MessageCircle,
  Copy,
  Check,
  ChevronDown,
  FileText,
} from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useToast } from '../../context/ToastContext';
import { formatPrice } from '../../utils/formatPrice';
import {
  buildAdminOrderWhatsAppText,
  buildAdminOrderWhatsAppUrl,
} from '../../utils/whatsappOrderMessage';
import OrderInvoiceModal from '../../components/orders/OrderInvoiceModal';
import EmptyState from '../../components/common/EmptyState';
import BrandLogo from '../../components/common/BrandLogo';

export default function OrderSuccessPage() {
  const location = useLocation();
  const { lastOrder } = useCart();
  const { showToast } = useToast();
  const [showMessagePreview, setShowMessagePreview] = useState(false);
  const [copied, setCopied] = useState(false);
  const [invoiceOpen, setInvoiceOpen] = useState(false);

  const whatsappText = lastOrder ? buildAdminOrderWhatsAppText(lastOrder) : '';
  const whatsappUrl = lastOrder ? buildAdminOrderWhatsAppUrl(lastOrder) : '';

  // Automatic same-tab redirect fallback if browser blocked opening the WhatsApp tab on Place Order
  useEffect(() => {
    if (!lastOrder || !whatsappUrl || !location.state?.autoRedirectWhatsApp) return undefined;
    const guardKey = `flc_wa_sent_${lastOrder.id}`;
    try {
      if (sessionStorage.getItem(guardKey)) return undefined;
      sessionStorage.setItem(guardKey, '1');
    } catch {
      // Ignore storage availability errors
    }

    const timer = setTimeout(() => {
      window.location.assign(whatsappUrl);
    }, 900);
    return () => clearTimeout(timer);
  }, [lastOrder, whatsappUrl, location.state]);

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

  const handleCopy = () => {
    navigator.clipboard?.writeText(whatsappText);
    setCopied(true);
    showToast('Order WhatsApp message copied!', 'success');
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="py-3.5 sm:py-12 pb-24 lg:pb-16 px-3 sm:px-6">
      <div className="max-w-2xl mx-auto bg-white rounded-2xl sm:rounded-[28px] border border-[#EFE2D5] shadow-elevated p-4 sm:p-8 space-y-4 sm:space-y-6 animate-fade-slide-up">
        {/* Clean Confirmation Header */}
        <div className="text-center space-y-2 pb-4 border-b border-[#EFE2D5]">
          <BrandLogo variant="mark" imgClassName="w-11 h-11" className="mx-auto mb-1" />
          <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#2E9E5B]/15 text-[#2E9E5B] flex items-center justify-center mx-auto animate-heart-pop">
            <CheckCircle2 className="w-7 h-7 sm:w-8 sm:h-8" />
          </div>
          <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#D2622A] block">
            Order Confirmed
          </span>
          <h1 className="font-serif text-2xl sm:text-4xl text-[#1C1C1C] leading-tight">
            Thank You for Shopping With Us!
          </h1>
          <div className="pt-1 flex flex-wrap items-center justify-center gap-2 text-xs text-[#7A4A22]">
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#FDF3EA] border border-[#EFE2D5] font-semibold text-[#1C1C1C] whitespace-nowrap">
              Order #{lastOrder.id}
            </span>
            <span>• Demo order saved locally</span>
          </div>
        </div>

        {/* Ordered Items */}
        <div className="space-y-2.5">
          {lastOrder.items?.map((item) => (
            <div
              key={`${item.id}-${item.selectedSize}-${item.selectedColor}`}
              className="flex items-start gap-3 p-3 rounded-2xl bg-[#FDF3EA]/70 border border-[#EFE2D5]"
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-14 h-[72px] rounded-xl object-cover object-top shrink-0 bg-[#F6DCC6]"
              />
              <div className="flex-1 min-w-0 space-y-1.5">
                <div className="flex items-start justify-between gap-2">
                  <p className="text-xs sm:text-sm font-semibold text-[#1C1C1C] leading-snug">
                    {item.name}
                  </p>
                  <span className="text-xs sm:text-sm font-semibold text-[#1C1C1C] shrink-0">
                    {formatPrice(item.price * item.quantity)}
                  </span>
                </div>
                <div className="flex flex-wrap gap-1.5 text-[11px] text-[#7A4A22]">
                  <span className="px-2 py-0.5 rounded-full bg-white border border-[#EFE2D5]">
                    Size: {item.selectedSize}
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-white border border-[#EFE2D5]">
                    {item.selectedColor}
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-white border border-[#EFE2D5]">
                    Qty: {item.quantity}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Address & Payment Summary */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div className="p-3.5 rounded-2xl bg-[#FDF3EA] border border-[#EFE2D5] space-y-1">
            <p className="text-[10.5px] font-semibold uppercase tracking-wider text-[#D2622A]">
              Delivery Address
            </p>
            <p className="font-semibold text-[#1C1C1C]">{lastOrder.address?.fullName}</p>
            <p className="text-[#7A4A22] leading-relaxed">
              {lastOrder.address?.house}, {lastOrder.address?.street}, {lastOrder.address?.city} —{' '}
              {lastOrder.address?.pinCode}
            </p>
          </div>

          <div className="p-3.5 rounded-2xl bg-[#FDF3EA] border border-[#EFE2D5] flex sm:flex-col justify-between sm:justify-start gap-2">
            <div>
              <p className="text-[10.5px] font-semibold uppercase tracking-wider text-[#D2622A]">
                Payment Method
              </p>
              <p className="font-semibold text-[#1C1C1C] mt-1">{lastOrder.paymentMethod}</p>
            </div>
            <div className="text-right sm:text-left sm:pt-1">
              <p className="text-[10.5px] font-semibold uppercase tracking-wider text-[#7A4A22]/75">
                Total Payable
              </p>
              <p className="text-base font-bold text-[#D2622A]">{formatPrice(lastOrder.total)}</p>
            </div>
          </div>
        </div>

        {/* Primary Action Buttons */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          <button
            type="button"
            onClick={() => setInvoiceOpen(true)}
            className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full bg-[#D2622A] hover:bg-[#B64F1D] text-white text-xs sm:text-sm font-semibold transition-colors min-h-[44px] whitespace-nowrap"
          >
            <FileText className="w-4 h-4 shrink-0" />
            <span>View Invoice</span>
          </button>
          <Link
            to={`/account/orders/${lastOrder.id}`}
            className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full bg-[#1C1C1C] hover:bg-[#D2622A] text-white text-xs sm:text-sm font-semibold transition-colors min-h-[44px] whitespace-nowrap"
          >
            <span>Track Order</span>
            <ArrowRight className="w-4 h-4 shrink-0" />
          </Link>
          <Link
            to="/products"
            className="inline-flex items-center justify-center px-4 py-3 rounded-full border border-[#EFE2D5] bg-[#FDF3EA] hover:bg-[#F6DCC6] text-[#1C1C1C] text-xs sm:text-sm font-semibold transition-colors min-h-[44px] whitespace-nowrap"
          >
            Continue Shopping
          </Link>
        </div>

        {/* Compact WhatsApp Admin Notification Strip */}
        <div className="rounded-2xl border border-[#25D366]/30 bg-[#25D366]/10 p-3.5 sm:p-4 space-y-2.5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
            <div className="min-w-0">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#146C35]">
                WhatsApp Order Alert
              </p>
              <p className="text-xs text-[#1C1C1C]/80 mt-0.5 leading-snug">
                {location.state?.autoRedirectWhatsApp
                  ? 'Redirecting automatically to Admin WhatsApp (+91 84284 79218)...'
                  : 'Admin WhatsApp opened automatically. Tap below if you need to re-send.'}
              </p>
            </div>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-[#25D366] hover:bg-[#1FB858] text-white text-xs font-semibold shrink-0 min-h-[42px] whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4 shrink-0" />
              <span>Send to WhatsApp</span>
            </a>
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-[#25D366]/20 text-xs">
            <button
              type="button"
              onClick={() => setShowMessagePreview((v) => !v)}
              className="inline-flex items-center gap-1 font-semibold text-[#146C35]"
            >
              <span>{showMessagePreview ? 'Hide' : 'Preview'} Message</span>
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
              <span>{copied ? 'Copied' : 'Copy'}</span>
            </button>
          </div>

          {showMessagePreview && (
            <pre className="p-3 rounded-xl bg-white border border-[#EFE2D5] text-[11px] text-[#1C1C1C] whitespace-pre-wrap font-sans leading-relaxed overflow-x-auto">
              {whatsappText}
            </pre>
          )}
        </div>
      </div>

      <OrderInvoiceModal
        isOpen={invoiceOpen}
        onClose={() => setInvoiceOpen(false)}
        order={lastOrder}
      />
    </div>
  );
}
