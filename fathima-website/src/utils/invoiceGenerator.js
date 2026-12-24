import { BRAND_CONFIG } from '../styles/designTokens';
import { formatPrice } from './formatPrice';

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * Normalizes any customer or admin order object into structured Tax Invoice data.
 */
export function buildInvoiceData(order) {
  if (!order) return null;

  const items = (order.items || []).map((item, idx) => {
    const qty = Number(item.quantity) || 1;
    const unitPrice = Number(item.price) || 0;
    return {
      sno: idx + 1,
      name: item.name || 'Fashion Garment',
      sku: item.sku || `FLC-${idx + 101}`,
      size: item.selectedSize || 'Free Size',
      color: item.selectedColor || 'Default',
      quantity: qty,
      unitPrice,
      lineTotal: unitPrice * qty,
    };
  });

  const computedSubtotal = items.reduce((sum, item) => sum + item.lineTotal, 0);
  const subtotal = Number(order.subtotal) || computedSubtotal || Number(order.total) || 0;
  const discount = Number(order.discount) || 0;
  const shippingCharge = Number(order.shippingCharge) || 0;
  const total = Number(order.total) || Math.max(0, subtotal - discount + shippingCharge);

  // Sample 5% GST inclusive breakdown for Indian apparel demonstration
  const taxableValue = Math.round(total / 1.05);
  const totalGst = Math.max(0, total - taxableValue);
  const cgst = Math.floor(totalGst / 2);
  const sgst = totalGst - cgst;

  const addr = order.address || {};
  const landmarkText = addr.landmark
    ? /^near\s+/i.test(addr.landmark.trim())
      ? addr.landmark.trim()
      : `Near ${addr.landmark.trim()}`
    : '';
  const addressLine = [
    addr.house,
    addr.street,
    addr.area,
    landmarkText,
    [addr.city, addr.state].filter(Boolean).join(', '),
    addr.pinCode ? `PIN ${addr.pinCode}` : '',
  ]
    .filter(Boolean)
    .join(', ');

  return {
    invoiceNumber: `INV-${order.id}`,
    orderId: order.id,
    date: order.date || new Date().toISOString().slice(0, 10),
    status: order.status || 'Order Placed',
    paymentMethod: order.paymentMethod || 'Cash on Delivery',
    paymentStatus:
      order.paymentStatus ||
      (order.status === 'Delivered'
        ? 'Paid'
        : order.paymentMethod === 'Cash on Delivery'
        ? 'Payable on Delivery'
        : 'Demo Confirmed'),
    couponCode: order.couponCode || null,
    customerName: addr.fullName || order.customerName || 'Valued Customer',
    customerMobile: addr.mobile || order.customerMobile || '0000000000',
    addressLine: addressLine || 'Indian Delivery Address (Demo)',
    items,
    subtotal,
    discount,
    shippingCharge,
    taxableValue,
    cgst,
    sgst,
    totalGst,
    total,
  };
}

/**
 * Generates a clean, self-contained HTML Tax Invoice document for browser print view.
 */
export function buildPrintableInvoiceHtml(order) {
  const inv = buildInvoiceData(order);
  if (!inv) return '';

  const rowsHtml = inv.items
    .map(
      (item) => `
      <tr>
        <td style="padding:10px 8px;border-bottom:1px solid #EFE2D5;color:#7A4A22;">${item.sno}</td>
        <td style="padding:10px 8px;border-bottom:1px solid #EFE2D5;">
          <div style="font-weight:600;color:#1C1C1C;">${escapeHtml(item.name)}</div>
          <div style="font-size:11px;color:#7A4A22;margin-top:2px;">SKU: ${escapeHtml(item.sku)}</div>
        </td>
        <td style="padding:10px 8px;border-bottom:1px solid #EFE2D5;color:#7A4A22;">
          ${escapeHtml(item.size)} / ${escapeHtml(item.color)}
        </td>
        <td style="padding:10px 8px;border-bottom:1px solid #EFE2D5;text-align:center;">${item.quantity}</td>
        <td style="padding:10px 8px;border-bottom:1px solid #EFE2D5;text-align:right;">${escapeHtml(
          formatPrice(item.unitPrice)
        )}</td>
        <td style="padding:10px 8px;border-bottom:1px solid #EFE2D5;text-align:right;font-weight:600;color:#1C1C1C;">${escapeHtml(
          formatPrice(item.lineTotal)
        )}</td>
      </tr>`
    )
    .join('');

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(inv.invoiceNumber)} — ${escapeHtml(BRAND_CONFIG.name)}</title>
  <style>
    * { box-sizing: border-box; }
    body {
      margin: 0;
      padding: 24px;
      background: #FDF3EA;
      color: #1C1C1C;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      font-size: 13px;
      line-height: 1.5;
    }
    .sheet {
      max-width: 820px;
      margin: 0 auto;
      background: #FFFFFF;
      border: 1px solid #EFE2D5;
      border-radius: 18px;
      padding: 32px;
      box-shadow: 0 10px 30px rgba(28, 28, 28, 0.06);
    }
    .toolbar {
      max-width: 820px;
      margin: 0 auto 14px auto;
      display: flex;
      justify-content: flex-end;
      gap: 10px;
    }
    .btn {
      border: none;
      border-radius: 999px;
      padding: 10px 20px;
      font-size: 12px;
      font-weight: 600;
      cursor: pointer;
    }
    .btn-print { background: #D2622A; color: #fff; }
    .brand { font-family: Georgia, serif; font-size: 24px; letter-spacing: 0.04em; margin: 0; }
    @media print {
      body { background: #fff; padding: 0; }
      .toolbar { display: none !important; }
      .sheet { border: none; box-shadow: none; padding: 12px; max-width: 100%; }
    }
  </style>
</head>
<body>
  <div class="toolbar">
    <button class="btn btn-print" onclick="window.print()">Print / Save as PDF</button>
  </div>
  <div class="sheet">
    <div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:16px;border-bottom:2px solid #EFE2D5;padding-bottom:20px;">
      <div>
        <h1 class="brand">${escapeHtml(BRAND_CONFIG.shortName)} ${escapeHtml(BRAND_CONFIG.subBrand)}</h1>
        <p style="margin:4px 0 0;font-size:12px;color:#7A4A22;">Sample Customer Tax Invoice (Frontend Demo)</p>
        <p style="margin:2px 0 0;font-size:11px;color:#7A4A22;">GSTIN: [Editable Business GSTIN] • ${escapeHtml(
          BRAND_CONFIG.supportEmail
        )}</p>
      </div>
      <div style="text-align:right;">
        <div style="display:inline-block;padding:4px 12px;border-radius:999px;background:#FDF3EA;border:1px solid #EFE2D5;color:#D2622A;font-size:11px;font-weight:700;">
          ${escapeHtml(inv.invoiceNumber)}
        </div>
        <p style="margin:8px 0 2px;font-size:12px;"><strong>Order ID:</strong> #${escapeHtml(inv.orderId)}</p>
        <p style="margin:0 0 2px;font-size:12px;"><strong>Invoice Date:</strong> ${escapeHtml(inv.date)}</p>
        <p style="margin:0;font-size:12px;"><strong>Payment:</strong> ${escapeHtml(inv.paymentMethod)} (${escapeHtml(
          inv.paymentStatus
        )})</p>
      </div>
    </div>

    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:16px;margin:20px 0;">
      <div style="background:#FDF3EA;border:1px solid #EFE2D5;border-radius:14px;padding:14px;">
        <div style="font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:0.12em;color:#D2622A;">
          Billed &amp; Shipped To
        </div>
        <div style="font-weight:600;margin-top:6px;font-size:14px;">${escapeHtml(inv.customerName)}</div>
        <div style="font-size:12px;color:#7A4A22;margin-top:4px;">${escapeHtml(inv.addressLine)}</div>
        <div style="font-size:12px;color:#1C1C1C;margin-top:6px;">Mobile: +91 ${escapeHtml(inv.customerMobile)}</div>
      </div>

      <div style="background:#FDF3EA;border:1px solid #EFE2D5;border-radius:14px;padding:14px;">
        <div style="font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:0.12em;color:#D2622A;">
          Sold By
        </div>
        <div style="font-weight:600;margin-top:6px;font-size:14px;">${escapeHtml(BRAND_CONFIG.name)}</div>
        <div style="font-size:12px;color:#7A4A22;margin-top:4px;">
          123 Fashion Promenade, Heritage Square, India — 682001 (Placeholder)
        </div>
        <div style="font-size:12px;color:#1C1C1C;margin-top:6px;">Support: ${escapeHtml(BRAND_CONFIG.supportHours)}</div>
      </div>
    </div>

    <table style="width:100%;border-collapse:collapse;margin-top:16px;font-size:12px;">
      <thead>
        <tr style="background:#F6DCC6;color:#7A4A22;text-align:left;">
          <th style="padding:10px 8px;">#</th>
          <th style="padding:10px 8px;">Product Description</th>
          <th style="padding:10px 8px;">Variant</th>
          <th style="padding:10px 8px;text-align:center;">Qty</th>
          <th style="padding:10px 8px;text-align:right;">Unit Price</th>
          <th style="padding:10px 8px;text-align:right;">Amount</th>
        </tr>
      </thead>
      <tbody>
        ${rowsHtml}
      </tbody>
    </table>

    <div style="display:flex;justify-content:flex-end;margin-top:20px;">
      <div style="width:100%;max-width:320px;background:#FDF3EA;border:1px solid #EFE2D5;border-radius:14px;padding:16px;">
        <div style="display:flex;justify-content:space-between;margin-bottom:6px;color:#7A4A22;">
          <span>Subtotal</span>
          <span>${escapeHtml(formatPrice(inv.subtotal))}</span>
        </div>
        ${
          inv.discount > 0
            ? `<div style="display:flex;justify-content:space-between;margin-bottom:6px;color:#2E9E5B;">
                <span>Discount${inv.couponCode ? ` (${escapeHtml(inv.couponCode)})` : ''}</span>
                <span>- ${escapeHtml(formatPrice(inv.discount))}</span>
              </div>`
            : ''
        }
        <div style="display:flex;justify-content:space-between;margin-bottom:6px;color:#7A4A22;">
          <span>Shipping</span>
          <span>${inv.shippingCharge ? escapeHtml(formatPrice(inv.shippingCharge)) : 'FREE'}</span>
        </div>
        <div style="display:flex;justify-content:space-between;margin-bottom:8px;font-size:11px;color:#7A4A22;">
          <span>Incl. GST (2.5% CGST + 2.5% SGST Demo)</span>
          <span>${escapeHtml(formatPrice(inv.totalGst))}</span>
        </div>
        <div style="display:flex;justify-content:space-between;padding-top:10px;border-top:1px solid #EFE2D5;font-size:15px;font-weight:700;color:#1C1C1C;">
          <span>Grand Total</span>
          <span>${escapeHtml(formatPrice(inv.total))}</span>
        </div>
      </div>
    </div>

    <div style="margin-top:24px;padding-top:14px;border-top:1px dashed #EFE2D5;font-size:11px;color:#7A4A22;display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px;">
      <span>7-day easy size exchange &amp; return policy applies on eligible apparel.</span>
      <span>Computer-generated sample invoice — no signature required.</span>
    </div>
  </div>
</body>
</html>`;
}

/**
 * Wraps raw JPEG bytes inside a standards-compliant A4 PDF 1.4 binary Uint8Array.
 */
export function buildPdfFromJpeg(jpegBytes, pixelWidth, pixelHeight) {
  const encoder = new TextEncoder();
  const pageWidthPt = 595.28;
  const pageHeightPt = 841.89;

  // Scale image cleanly within A4 portrait dimensions while preserving aspect ratio
  const scale = Math.min(pageWidthPt / pixelWidth, pageHeightPt / pixelHeight);
  const drawW = (pixelWidth * scale).toFixed(2);
  const drawH = (pixelHeight * scale).toFixed(2);
  const offsetX = ((pageWidthPt - Number(drawW)) / 2).toFixed(2);
  const offsetY = (pageHeightPt - Number(drawH)).toFixed(2);

  const contentStream = `q\n${drawW} 0 0 ${drawH} ${offsetX} ${offsetY} cm\n/Im1 Do\nQ\n`;
  const contentBytes = encoder.encode(contentStream);

  const chunks = [];
  const offsets = [0];
  let byteLength = 0;

  const pushBytes = (arr) => {
    chunks.push(arr);
    byteLength += arr.length;
  };
  const pushStr = (str) => pushBytes(encoder.encode(str));

  pushStr('%PDF-1.4\n');

  offsets[1] = byteLength;
  pushStr('1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n');

  offsets[2] = byteLength;
  pushStr('2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n');

  offsets[3] = byteLength;
  pushStr(
    `3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pageWidthPt} ${pageHeightPt}] /Resources << /XObject << /Im1 4 0 R >> >> /Contents 5 0 R >>\nendobj\n`
  );

  offsets[4] = byteLength;
  pushStr(
    `4 0 obj\n<< /Type /XObject /Subtype /Image /Width ${pixelWidth} /Height ${pixelHeight} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpegBytes.length} >>\nstream\n`
  );
  pushBytes(jpegBytes);
  pushStr('\nendstream\nendobj\n');

  offsets[5] = byteLength;
  pushStr(`5 0 obj\n<< /Length ${contentBytes.length} >>\nstream\n`);
  pushBytes(contentBytes);
  pushStr('endstream\nendobj\n');

  const xrefStart = byteLength;
  pushStr(`xref\n0 6\n0000000000 65535 f \n`);
  for (let i = 1; i <= 5; i += 1) {
    pushStr(`${String(offsets[i]).padStart(10, '0')} 00000 n \n`);
  }
  pushStr(`trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF`);

  const output = new Uint8Array(byteLength);
  let pos = 0;
  for (const part of chunks) {
    output.set(part, pos);
    pos += part.length;
  }
  return output;
}

function wrapCanvasText(ctx, text, maxWidth) {
  const words = String(text || '').split(/\s+/);
  const lines = [];
  let current = '';
  for (const word of words) {
    const test = current ? `${current} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && current) {
      lines.push(current);
      current = word;
    } else {
      current = test;
    }
  }
  if (current) lines.push(current);
  return lines.length > 0 ? lines : [''];
}

function drawRoundedRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

/**
 * Renders the A4 Tax Invoice onto a high-DPI HTML5 Canvas and returns a real PDF Uint8Array.
 */
export function buildInvoicePdfBytes(order) {
  const inv = buildInvoiceData(order);
  if (!inv || typeof document === 'undefined') return null;

  const width = 1240;
  const height = 1754; // Exact A4 150 DPI aspect ratio
  const margin = 76;
  const innerWidth = width - margin * 2;

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  // Clean A4 white sheet
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, width, height);

  // Top terracotta accent stripe
  ctx.fillStyle = '#D2622A';
  ctx.fillRect(0, 0, width, 14);

  // Header Brand & Metadata
  let y = 74;
  ctx.fillStyle = '#D2622A';
  ctx.font = 'bold 18px sans-serif';
  ctx.fillText('TAX INVOICE (FRONTEND DEMO)', margin, y);

  ctx.fillStyle = '#1C1C1C';
  ctx.font = 'bold 42px Georgia, serif';
  ctx.fillText(`${BRAND_CONFIG.shortName} ${BRAND_CONFIG.subBrand}`, margin, y + 48);

  ctx.fillStyle = '#7A4A22';
  ctx.font = '20px sans-serif';
  ctx.fillText(`GSTIN: [Editable Business GSTIN]  •  ${BRAND_CONFIG.supportEmail}`, margin, y + 84);

  // Right-aligned Invoice pill + meta
  ctx.font = 'bold 20px sans-serif';
  const badgeText = inv.invoiceNumber;
  const badgeW = ctx.measureText(badgeText).width + 44;
  const badgeX = width - margin - badgeW;
  drawRoundedRect(ctx, badgeX, y - 22, badgeW, 42, 21);
  ctx.fillStyle = '#FDF3EA';
  ctx.fill();
  ctx.strokeStyle = '#EFE2D5';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = '#D2622A';
  ctx.fillText(badgeText, badgeX + 22, y + 6);

  ctx.textAlign = 'right';
  ctx.fillStyle = '#1C1C1C';
  ctx.font = 'bold 21px sans-serif';
  ctx.fillText(`Order #${inv.orderId}`, width - margin, y + 48);
  ctx.fillStyle = '#7A4A22';
  ctx.font = '20px sans-serif';
  ctx.fillText(`Date: ${inv.date}`, width - margin, y + 78);
  ctx.fillText(`${inv.paymentMethod} (${inv.paymentStatus})`, width - margin, y + 106);
  ctx.textAlign = 'left';

  // Divider
  y += 136;
  ctx.strokeStyle = '#EFE2D5';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(margin, y);
  ctx.lineTo(width - margin, y);
  ctx.stroke();

  // Two-column Billing & Seller Cards
  y += 32;
  const boxGap = 28;
  const boxW = (innerWidth - boxGap) / 2;

  ctx.font = '20px sans-serif';
  const customerAddressLines = wrapCanvasText(ctx, inv.addressLine, boxW - 48);
  const sellerAddressLines = wrapCanvasText(
    ctx,
    '123 Fashion Promenade, Heritage Square, Sample City, India — 682001 (Placeholder)',
    boxW - 48
  );
  const boxH = Math.max(customerAddressLines.length, sellerAddressLines.length) * 28 + 132;

  // Billed & Shipped To Card
  drawRoundedRect(ctx, margin, y, boxW, boxH, 20);
  ctx.fillStyle = '#FDF3EA';
  ctx.fill();
  ctx.strokeStyle = '#EFE2D5';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = '#D2622A';
  ctx.font = 'bold 16px sans-serif';
  ctx.fillText('BILLED & SHIPPED TO', margin + 24, y + 36);
  ctx.fillStyle = '#1C1C1C';
  ctx.font = 'bold 23px sans-serif';
  ctx.fillText(inv.customerName, margin + 24, y + 70);
  ctx.fillStyle = '#7A4A22';
  ctx.font = '20px sans-serif';
  customerAddressLines.forEach((line, idx) => {
    ctx.fillText(line, margin + 24, y + 102 + idx * 28);
  });
  ctx.fillStyle = '#1C1C1C';
  ctx.font = 'bold 20px sans-serif';
  ctx.fillText(`Mobile: +91 ${inv.customerMobile}`, margin + 24, y + boxH - 22);

  // Sold By Card
  const rightX = margin + boxW + boxGap;
  drawRoundedRect(ctx, rightX, y, boxW, boxH, 20);
  ctx.fillStyle = '#FDF3EA';
  ctx.fill();
  ctx.strokeStyle = '#EFE2D5';
  ctx.stroke();

  ctx.fillStyle = '#D2622A';
  ctx.font = 'bold 16px sans-serif';
  ctx.fillText('SOLD BY', rightX + 24, y + 36);
  ctx.fillStyle = '#1C1C1C';
  ctx.font = 'bold 23px sans-serif';
  ctx.fillText(BRAND_CONFIG.name, rightX + 24, y + 70);
  ctx.fillStyle = '#7A4A22';
  ctx.font = '20px sans-serif';
  sellerAddressLines.forEach((line, idx) => {
    ctx.fillText(line, rightX + 24, y + 102 + idx * 28);
  });
  ctx.fillStyle = '#1C1C1C';
  ctx.font = 'bold 20px sans-serif';
  ctx.fillText(`Support: ${BRAND_CONFIG.supportHours}`, rightX + 24, y + boxH - 22);

  // Table Header
  y += boxH + 40;
  ctx.fillStyle = '#F6DCC6';
  drawRoundedRect(ctx, margin, y, innerWidth, 54, 12);
  ctx.fill();

  const colSno = margin + 18;
  const colName = margin + 70;
  const colVar = margin + 520;
  const colQty = margin + 760;
  const colRate = margin + 915;
  const colAmt = width - margin - 20;

  ctx.fillStyle = '#7A4A22';
  ctx.font = 'bold 18px sans-serif';
  ctx.fillText('#', colSno, y + 34);
  ctx.fillText('PRODUCT DESCRIPTION', colName, y + 34);
  ctx.fillText('VARIANT', colVar, y + 34);
  ctx.textAlign = 'center';
  ctx.fillText('QTY', colQty, y + 34);
  ctx.textAlign = 'right';
  ctx.fillText('UNIT PRICE', colRate, y + 34);
  ctx.fillText('AMOUNT', colAmt, y + 34);
  ctx.textAlign = 'left';

  y += 66;
  for (const item of inv.items) {
    ctx.font = 'bold 21px sans-serif';
    const nameLines = wrapCanvasText(ctx, item.name, 420);
    ctx.font = '19px sans-serif';
    const varLines = wrapCanvasText(ctx, `${item.size} / ${item.color}`, 200);
    const rowH = Math.max(nameLines.length * 26 + 32, varLines.length * 26 + 24, 72);

    ctx.fillStyle = '#7A4A22';
    ctx.font = '20px sans-serif';
    ctx.fillText(String(item.sno), colSno, y + 28);

    ctx.fillStyle = '#1C1C1C';
    ctx.font = 'bold 21px sans-serif';
    nameLines.forEach((line, idx) => {
      ctx.fillText(line, colName, y + 28 + idx * 26);
    });
    ctx.fillStyle = '#7A4A22';
    ctx.font = '17px sans-serif';
    ctx.fillText(`SKU: ${item.sku}`, colName, y + 30 + nameLines.length * 26);

    ctx.font = '19px sans-serif';
    varLines.forEach((line, idx) => {
      ctx.fillText(line, colVar, y + 28 + idx * 26);
    });

    ctx.fillStyle = '#1C1C1C';
    ctx.font = 'bold 20px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(String(item.quantity), colQty, y + 28);

    ctx.textAlign = 'right';
    ctx.fillStyle = '#7A4A22';
    ctx.font = '20px sans-serif';
    ctx.fillText(formatPrice(item.unitPrice), colRate, y + 28);

    ctx.fillStyle = '#1C1C1C';
    ctx.font = 'bold 21px sans-serif';
    ctx.fillText(formatPrice(item.lineTotal), colAmt, y + 28);
    ctx.textAlign = 'left';

    y += rowH;
    ctx.strokeStyle = '#EFE2D5';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(margin, y);
    ctx.lineTo(width - margin, y);
    ctx.stroke();
    y += 12;

    if (y > height - 380) break; // Safety cap so summary always stays visible on single A4 page
  }

  // Price & Tax Summary Card
  y += 24;
  const sumW = 470;
  const sumX = width - margin - sumW;
  const sumRows = [
    { label: 'Subtotal', val: formatPrice(inv.subtotal), color: '#7A4A22' },
    ...(inv.discount > 0
      ? [
          {
            label: `Discount${inv.couponCode ? ` (${inv.couponCode})` : ''}`,
            val: `- ${formatPrice(inv.discount)}`,
            color: '#2E9E5B',
          },
        ]
      : []),
    {
      label: 'Shipping',
      val: inv.shippingCharge ? formatPrice(inv.shippingCharge) : 'FREE',
      color: '#7A4A22',
    },
    {
      label: `Incl. GST (CGST ${formatPrice(inv.cgst)} + SGST ${formatPrice(inv.sgst)})`,
      val: formatPrice(inv.totalGst),
      color: '#7A4A22',
      small: true,
    },
  ];
  const sumH = sumRows.length * 36 + 96;

  drawRoundedRect(ctx, sumX, y, sumW, sumH, 20);
  ctx.fillStyle = '#FDF3EA';
  ctx.fill();
  ctx.strokeStyle = '#EFE2D5';
  ctx.lineWidth = 2;
  ctx.stroke();

  let sy = y + 40;
  for (const r of sumRows) {
    ctx.fillStyle = r.color;
    ctx.font = r.small ? '17px sans-serif' : '20px sans-serif';
    ctx.fillText(r.label, sumX + 24, sy);
    ctx.textAlign = 'right';
    ctx.fillText(r.val, sumX + sumW - 24, sy);
    ctx.textAlign = 'left';
    sy += 36;
  }

  ctx.strokeStyle = '#EFE2D5';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(sumX + 24, sy - 10);
  ctx.lineTo(sumX + sumW - 24, sy - 10);
  ctx.stroke();

  ctx.fillStyle = '#1C1C1C';
  ctx.font = 'bold 26px sans-serif';
  ctx.fillText('Grand Total', sumX + 24, sy + 28);
  ctx.textAlign = 'right';
  ctx.fillStyle = '#D2622A';
  ctx.fillText(formatPrice(inv.total), sumX + sumW - 24, sy + 28);
  ctx.textAlign = 'left';

  // Footer
  const footerY = height - 88;
  ctx.strokeStyle = '#EFE2D5';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(margin, footerY - 24);
  ctx.lineTo(width - margin, footerY - 24);
  ctx.stroke();

  ctx.fillStyle = '#7A4A22';
  ctx.font = '18px sans-serif';
  ctx.fillText(
    '7-day easy size exchange & return policy applies on eligible apparel.',
    margin,
    footerY + 6
  );
  ctx.textAlign = 'right';
  ctx.fillText('Computer-generated sample invoice — no signature required.', width - margin, footerY + 6);
  ctx.textAlign = 'left';

  // Bottom accent stripe
  ctx.fillStyle = '#4D2C12';
  ctx.fillRect(0, height - 12, width, 12);

  const dataUrl = canvas.toDataURL('image/jpeg', 0.94);
  const base64 = dataUrl.split(',')[1];
  const binStr = atob(base64);
  const jpegBytes = new Uint8Array(binStr.length);
  for (let i = 0; i < binStr.length; i += 1) {
    jpegBytes[i] = binStr.charCodeAt(i);
  }

  return buildPdfFromJpeg(jpegBytes, width, height);
}

/**
 * Opens an isolated A4-formatted Tax Invoice print window (clean print without navbar/modals).
 */
export function openPrintableInvoice(order) {
  const html = buildPrintableInvoiceHtml(order);
  if (!html) return;

  const printWin = window.open('', '_blank', 'width=900,height=720');
  if (!printWin) {
    window.print();
    return;
  }

  printWin.document.open();
  printWin.document.write(html);
  printWin.document.close();
  printWin.focus();
  setTimeout(() => {
    try {
      printWin.print();
    } catch {
      // User can also click Print / Save as PDF inside the opened tab
    }
  }, 250);
}

/**
 * Generates and downloads a real A4 PDF file (`Fathima-Invoice-<id>.pdf`).
 */
export function downloadInvoicePdf(order) {
  const pdfBytes = buildInvoicePdfBytes(order);
  if (!pdfBytes) {
    // Fallback if canvas context unavailable
    openPrintableInvoice(order);
    return false;
  }

  const blob = new Blob([pdfBytes], { type: 'application/pdf' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `Fathima-Invoice-${order.id}.pdf`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1500);
  return true;
}
