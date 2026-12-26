import { Printer, Download, FileText } from 'lucide-react';
import { BRAND_CONFIG } from '../../styles/designTokens';
import { formatPrice } from '../../utils/formatPrice';
import {
  buildInvoiceData,
  downloadInvoicePdf,
  openPrintableInvoice,
} from '../../utils/invoiceGenerator';
import { useToast } from '../../context/ToastContext';
import Modal from '../common/Modal';
import BrandLogo from '../common/BrandLogo';

export default function OrderInvoiceModal({ isOpen, onClose, order, isAdmin = false }) {
  const { showToast } = useToast();
  const inv = buildInvoiceData(order);

  if (!order || !inv) return null;

  const handleDownload = () => {
    const ok = downloadInvoicePdf(order);
    if (ok) {
      showToast(`Downloaded ${inv.invoiceNumber}.pdf`, 'success');
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={`Invoice #${inv.orderId}`}>
      <div className="bg-white rounded-xl sm:rounded-2xl border border-[#EFE2D5] p-3.5 sm:p-6 space-y-3.5 sm:space-y-5 text-xs sm:text-sm">
        {/* Store Header + Invoice Metadata */}
        <div className="flex flex-col sm:flex-row justify-between items-start gap-2.5 sm:gap-3 border-b border-[#EFE2D5] pb-3 sm:pb-4">
          <div className="flex items-start gap-3 min-w-0">
            <BrandLogo variant="mark" imgClassName="w-10 h-10" />
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#D2622A]">
                <FileText className="w-3.5 h-3.5 shrink-0" />
                <span>{isAdmin ? 'Admin Tax Invoice' : 'Tax Invoice'} (Demo)</span>
              </div>
              <p className="font-serif text-base sm:text-xl font-semibold text-[#1C1C1C] mt-0.5">
                {BRAND_CONFIG.shortName} {BRAND_CONFIG.subBrand}
              </p>
              <p className="text-[11px] text-[#7A4A22] mt-0.5 break-all sm:break-normal">
                GSTIN: [Editable GSTIN] • {BRAND_CONFIG.supportEmail}
              </p>
            </div>
          </div>

          <div className="w-full sm:w-auto flex flex-wrap sm:flex-col items-center sm:items-end justify-between gap-1.5 pt-1 sm:pt-0 text-[11px] sm:text-xs text-[#7A4A22]">
            <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#FDF3EA] border border-[#EFE2D5] text-[#D2622A] font-semibold text-[11px]">
              {inv.invoiceNumber}
            </span>
            <div className="sm:text-right flex flex-wrap sm:flex-col gap-x-3 gap-y-0.5">
              <span>Date: {inv.date}</span>
              <span>
                Status: <strong className="text-[#1C1C1C]">{inv.paymentStatus}</strong>
              </span>
            </div>
          </div>
        </div>

        {/* Billing / Shipping & Seller Blocks */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3">
          <div className="p-3 sm:p-3.5 rounded-xl bg-[#FDF3EA] border border-[#EFE2D5] space-y-1 text-xs">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-[#D2622A]">
              Billed &amp; Shipped To
            </p>
            <p className="font-semibold text-[#1C1C1C]">{inv.customerName}</p>
            <p className="text-[#7A4A22] leading-relaxed">{inv.addressLine}</p>
            <p className="text-[#1C1C1C] pt-0.5">Mobile: +91 {inv.customerMobile}</p>
          </div>

          <div className="p-3 sm:p-3.5 rounded-xl bg-[#FDF3EA] border border-[#EFE2D5] space-y-1 text-xs">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-[#D2622A]">
              Sold By
            </p>
            <p className="font-semibold text-[#1C1C1C]">{BRAND_CONFIG.name}</p>
            <p className="text-[#7A4A22] leading-relaxed">
              123 Fashion Promenade, Heritage Square, Sample City — 682001 (Placeholder)
            </p>
            <p className="text-[#1C1C1C] pt-0.5">Method: {inv.paymentMethod}</p>
          </div>
        </div>

        {/* Line Items Table */}
        <div className="overflow-x-auto -mx-1 px-1">
          <table className="w-full min-w-[340px] text-left text-xs border-y border-[#EFE2D5]">
            <thead>
              <tr className="text-[#7A4A22] border-b border-[#EFE2D5] bg-[#FDF3EA]/60">
                <th className="py-2.5 px-2">#</th>
                <th className="py-2.5 px-2">Item</th>
                <th className="py-2.5 px-2">Variant</th>
                <th className="py-2.5 px-2 text-center">Qty</th>
                <th className="py-2.5 px-2 text-right">Rate</th>
                <th className="py-2.5 px-2 text-right">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EFE2D5]">
              {inv.items.map((item) => (
                <tr key={item.sno}>
                  <td className="py-2.5 px-2 text-[#7A4A22]">{item.sno}</td>
                  <td className="py-2.5 px-2">
                    <p className="font-medium text-[#1C1C1C]">{item.name}</p>
                    <p className="text-[10px] text-[#7A4A22]">SKU: {item.sku}</p>
                  </td>
                  <td className="py-2.5 px-2 text-[#7A4A22]">
                    {item.size} / {item.color}
                  </td>
                  <td className="py-2.5 px-2 text-center">{item.quantity}</td>
                  <td className="py-2.5 px-2 text-right text-[#7A4A22]">
                    {formatPrice(item.unitPrice)}
                  </td>
                  <td className="py-2.5 px-2 text-right font-semibold text-[#1C1C1C]">
                    {formatPrice(item.lineTotal)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Tax & Price Breakdown */}
        <div className="bg-[#FDF3EA] rounded-xl border border-[#EFE2D5] p-3.5 sm:p-4 space-y-1.5 text-xs">
          <div className="flex justify-between text-[#7A4A22]">
            <span>Subtotal</span>
            <span>{formatPrice(inv.subtotal)}</span>
          </div>
          {inv.discount > 0 && (
            <div className="flex justify-between text-[#2E9E5B]">
              <span>Offer Discount</span>
              <span>− {formatPrice(inv.discount)}</span>
            </div>
          )}
          <div className="flex justify-between text-[#7A4A22]">
            <span>Shipping</span>
            <span>{inv.shippingCharge ? formatPrice(inv.shippingCharge) : 'FREE'}</span>
          </div>
          <div className="flex justify-between text-[#7A4A22]/85 text-[11px]">
            <span>Includes Estimated GST (CGST {formatPrice(inv.cgst)} + SGST {formatPrice(inv.sgst)})</span>
            <span>{formatPrice(inv.totalGst)}</span>
          </div>
          <div className="flex justify-between items-center font-semibold text-sm sm:text-base text-[#1C1C1C] pt-2 border-t border-[#EFE2D5]">
            <span>Grand Total ({inv.paymentMethod})</span>
            <span>{formatPrice(inv.total)}</span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pt-1">
          <p className="text-[11px] text-[#7A4A22]">
            Computer-generated sample invoice for demonstration.
          </p>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 w-full sm:w-auto">
            <button
              type="button"
              onClick={handleDownload}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full border border-[#EFE2D5] bg-[#FDF3EA] hover:bg-[#F6DCC6] text-[#1C1C1C] text-xs font-semibold min-h-[44px] whitespace-nowrap"
            >
              <Download className="w-4 h-4 text-[#D2622A] shrink-0" />
              <span>Download PDF</span>
            </button>
            <button
              type="button"
              onClick={() => openPrintableInvoice(order)}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#D2622A] hover:bg-[#B64F1D] text-white text-xs font-semibold min-h-[44px] whitespace-nowrap"
            >
              <Printer className="w-4 h-4 shrink-0" />
              <span>Print Invoice</span>
            </button>
          </div>
        </div>
      </div>
    </Modal>
  );
}
