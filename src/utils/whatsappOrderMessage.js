import { BRAND_CONFIG } from '../styles/designTokens';
import { formatPrice } from './formatPrice';

/**
 * Generates a structured WhatsApp notification message for the store admin
 * including customer details, delivery address, item breakdown, and product image URL.
 */
export function buildAdminOrderWhatsAppText(order, originUrl = '') {
  if (!order) return '';
  const base =
    originUrl ||
    (typeof window !== 'undefined' ? window.location.origin : 'https://your-domain.example');

  const itemsText = (order.items || [])
    .map((item, idx) => {
      const imgUrl = item.image?.startsWith('http')
        ? item.image
        : `${base}${item.image || ''}`;
      return [
        `${idx + 1}. *${item.name}*`,
        `   • Size: ${item.selectedSize} | Colour: ${item.selectedColor}`,
        `   • Qty: ${item.quantity} × ${formatPrice(item.price)} = ${formatPrice(
          item.price * item.quantity
        )}`,
        `   • Product Image: ${imgUrl}`,
      ].join('\n');
    })
    .join('\n\n');

  const addr = order.address || {};
  const fullAddress = [
    addr.house,
    addr.street,
    addr.area,
    addr.landmark ? `Near ${addr.landmark}` : '',
    `${addr.city || ''}, ${addr.state || ''} - ${addr.pinCode || ''}`,
  ]
    .filter(Boolean)
    .join(', ');

  return [
    `🛍️ *NEW ORDER — ${BRAND_CONFIG.name.toUpperCase()}*`,
    `━━━━━━━━━━━━━━━━━━`,
    `📦 *Order ID:* #${order.id}`,
    `📅 *Date:* ${order.date}`,
    `💳 *Payment:* ${order.paymentMethod}`,
    order.couponCode ? `🏷️ *Coupon:* ${order.couponCode}` : null,
    ``,
    `👤 *CUSTOMER DETAILS*`,
    `• Name: ${addr.fullName || 'Guest Customer'}`,
    `• Mobile: +91 ${addr.mobile || '0000000000'}`,
    `• Address (${addr.label || 'Home'}): ${fullAddress}`,
    ``,
    `👗 *ORDERED ITEMS (${order.items?.length || 0})*`,
    itemsText,
    ``,
    `💰 *PRICE SUMMARY*`,
    `• Subtotal: ${formatPrice(order.subtotal || order.total)}`,
    order.discount > 0 ? `• Discount: -${formatPrice(order.discount)}` : null,
    `• Shipping: ${order.shippingCharge ? formatPrice(order.shippingCharge) : 'FREE'}`,
    `• *Final Total:* *${formatPrice(order.total)}*`,
  ]
    .filter((line) => line !== null)
    .join('\n');
}

export function buildAdminOrderWhatsAppUrl(
  order,
  adminNumber = BRAND_CONFIG.whatsappNumber,
  originUrl = ''
) {
  const message = buildAdminOrderWhatsAppText(order, originUrl);
  return `https://wa.me/${adminNumber}?text=${encodeURIComponent(message)}`;
}

/**
 * Backend-ready Meta WhatsApp Cloud API payload structure
 * for sending an automatic image + caption notification from a server webhook.
 */
export function buildWhatsAppCloudApiPayload(
  order,
  adminNumber = BRAND_CONFIG.whatsappNumber,
  originUrl = ''
) {
  const firstImg = order?.items?.[0]?.image || '/images/prod-yellow-festive.jpg';
  const base = originUrl || 'https://your-live-domain.example';
  const imageUrl = firstImg.startsWith('http') ? firstImg : `${base}${firstImg}`;

  return {
    messaging_product: 'whatsapp',
    to: adminNumber,
    type: 'image',
    image: {
      link: imageUrl,
      caption: buildAdminOrderWhatsAppText(order, base),
    },
  };
}
