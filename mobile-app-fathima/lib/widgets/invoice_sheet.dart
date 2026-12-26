import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import '../models/admin_models.dart';
import '../theme/app_theme.dart';
import 'common_widgets.dart';

/// Shared mobile Tax Invoice preview modal mirroring the website OrderInvoiceModal.
void showOrderInvoiceSheet(BuildContext context, OrderModel order) {
  showModalBottomSheet(
    context: context,
    isScrollControlled: true,
    backgroundColor: AppColors.warmCream,
    shape: const RoundedRectangleBorder(
      borderRadius: BorderRadius.vertical(top: Radius.circular(24)),
    ),
    builder: (ctx) => DraggableScrollableSheet(
      initialChildSize: 0.85,
      minChildSize: 0.55,
      maxChildSize: 0.95,
      expand: false,
      builder: (_, scrollCtrl) => SafeArea(
        child: ListView(
          controller: scrollCtrl,
          padding: const EdgeInsets.fromLTRB(16, 12, 16, 24),
          children: [
            Center(
              child: Container(
                width: 42,
                height: 4,
                decoration: BoxDecoration(
                  color: AppColors.softBorder,
                  borderRadius: BorderRadius.circular(10),
                ),
              ),
            ),
            const SizedBox(height: 12),
            Container(
              padding: const EdgeInsets.all(16),
              decoration: BoxDecoration(
                color: AppColors.white,
                borderRadius: BorderRadius.circular(20),
                border: Border.all(color: AppColors.softBorder),
              ),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Row(
                    mainAxisAlignment: MainAxisAlignment.spaceBetween,
                    children: [
                      const BrandCrest(size: 38),
                      const SizedBox(width: 10),
                      const Expanded(
                        child: Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            Text(
                              'ADMIN TAX INVOICE',
                              style: TextStyle(
                                fontSize: 10,
                                fontWeight: FontWeight.w800,
                                letterSpacing: 1.1,
                                color: AppColors.terracotta,
                              ),
                            ),
                            SizedBox(height: 2),
                            Text(
                              'Fathima Collections',
                              maxLines: 1,
                              overflow: TextOverflow.ellipsis,
                              style: TextStyle(
                                fontSize: 16.5,
                                fontWeight: FontWeight.w800,
                                color: AppColors.charcoal,
                              ),
                            ),
                          ],
                        ),
                      ),
                      const SizedBox(width: 8),
                      StatusBadge(label: order.invoiceNumber),
                    ],
                  ),
                  const SizedBox(height: 6),
                  Text(
                    'Order #${order.id} • ${order.date}',
                    style: const TextStyle(
                        fontSize: 12, color: AppColors.mutedText),
                  ),
                  const Divider(height: 22),
                  Container(
                    width: double.infinity,
                    padding: const EdgeInsets.all(12),
                    decoration: BoxDecoration(
                      color: AppColors.warmCream,
                      borderRadius: BorderRadius.circular(14),
                      border: Border.all(color: AppColors.softBorder),
                    ),
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        const Text(
                          'BILLED & SHIPPED TO',
                          style: TextStyle(
                            fontSize: 10,
                            fontWeight: FontWeight.w800,
                            color: AppColors.terracotta,
                          ),
                        ),
                        const SizedBox(height: 4),
                        Text(
                          order.customerName,
                          style: const TextStyle(
                              fontWeight: FontWeight.w700, fontSize: 13.5),
                        ),
                        Text(
                          '${order.addressLine}, ${order.city}, ${order.state} - ${order.pincode}',
                          style: const TextStyle(
                              fontSize: 12, color: AppColors.deepBrown),
                        ),
                        const SizedBox(height: 2),
                        Text(
                          order.customerPhone,
                          style: const TextStyle(
                              fontSize: 11.5, color: AppColors.mutedText),
                        ),
                      ],
                    ),
                  ),
                  const SizedBox(height: 14),
                  const Text(
                    'Order Items',
                    style: TextStyle(fontWeight: FontWeight.w700, fontSize: 13),
                  ),
                  const SizedBox(height: 8),
                  ...order.items.map(
                    (it) => Padding(
                      padding: const EdgeInsets.only(bottom: 8),
                      child: Row(
                        children: [
                          BoutiqueImage(
                            assetPath: it.imageAsset,
                            width: 44,
                            height: 54,
                            borderRadius: BorderRadius.circular(10),
                          ),
                          const SizedBox(width: 10),
                          Expanded(
                            child: Column(
                              crossAxisAlignment: CrossAxisAlignment.start,
                              children: [
                                Text(
                                  it.name,
                                  maxLines: 1,
                                  overflow: TextOverflow.ellipsis,
                                  style: const TextStyle(
                                      fontWeight: FontWeight.w600,
                                      fontSize: 12.5),
                                ),
                                Text(
                                  '${it.size} • ${it.color} • Qty ${it.qty}',
                                  style: const TextStyle(
                                      fontSize: 11, color: AppColors.mutedText),
                                ),
                              ],
                            ),
                          ),
                          Text(
                            formatInr(it.unitPrice * it.qty),
                            style: const TextStyle(
                                fontWeight: FontWeight.w700, fontSize: 13),
                          ),
                        ],
                      ),
                    ),
                  ),
                  const Divider(height: 20),
                  _invLine('Items Subtotal', formatInr(order.subtotal)),
                  _invLine(
                    'Offer Discount',
                    order.discount > 0 ? '-${formatInr(order.discount)}' : '₹0',
                    valueColor: order.discount > 0 ? AppColors.successGreen : null,
                  ),
                  _invLine(
                    'Shipping Charge',
                    order.shipping > 0 ? formatInr(order.shipping) : 'Free',
                  ),
                  _invLine('Taxable Value', formatInr(order.taxableValue)),
                  _invLine('GST (5% Incl. CGST/SGST)', formatInr(order.totalGst)),
                  const Divider(height: 18),
                  Row(
                    mainAxisAlignment: MainAxisAlignment.spaceBetween,
                    children: [
                      const Text(
                        'Net Payable Total',
                        style: TextStyle(
                            fontWeight: FontWeight.w800, fontSize: 15),
                      ),
                      Text(
                        formatInr(order.total),
                        style: const TextStyle(
                          fontWeight: FontWeight.w800,
                          fontSize: 17,
                          color: AppColors.terracotta,
                        ),
                      ),
                    ],
                  ),
                  const SizedBox(height: 10),
                  Row(
                    mainAxisAlignment: MainAxisAlignment.spaceBetween,
                    children: [
                      Text(
                        order.paymentMethod,
                        style: const TextStyle(
                            fontSize: 12, color: AppColors.mutedText),
                      ),
                      StatusBadge(label: order.paymentStatus),
                    ],
                  ),
                ],
              ),
            ),
            const SizedBox(height: 14),
            Row(
              children: [
                Expanded(
                  child: OutlinedButton.icon(
                    onPressed: () {
                      final txt =
                          'Invoice ${order.invoiceNumber}\nOrder #${order.id}\nCustomer: ${order.customerName}\nTotal: ${formatInr(order.total)} (${order.paymentStatus})';
                      Clipboard.setData(ClipboardData(text: txt));
                      Navigator.pop(ctx);
                      showAppSnackBar(
                          context, 'Copied ${order.invoiceNumber} summary');
                    },
                    icon: const Icon(Icons.copy, size: 17),
                    label: const Text('Copy Summary'),
                  ),
                ),
                const SizedBox(width: 10),
                Expanded(
                  child: ElevatedButton.icon(
                    onPressed: () {
                      Navigator.pop(ctx);
                      showAppSnackBar(
                        context,
                        'Exported ${order.invoiceNumber}.pdf',
                      );
                    },
                    icon: const Icon(Icons.picture_as_pdf_outlined, size: 18),
                    label: const Text('Export PDF'),
                  ),
                ),
              ],
            ),
          ],
        ),
      ),
    ),
  );
}

Widget _invLine(String label, String value, {Color? valueColor}) {
  return Padding(
    padding: const EdgeInsets.only(bottom: 5),
    child: Row(
      mainAxisAlignment: MainAxisAlignment.spaceBetween,
      children: [
        Expanded(
          child: Text(label,
              maxLines: 1,
              overflow: TextOverflow.ellipsis,
              style: const TextStyle(fontSize: 12, color: AppColors.mutedText)),
        ),
        const SizedBox(width: 8),
        Text(
          value,
          style: TextStyle(
            fontSize: 12.5,
            fontWeight: FontWeight.w600,
            color: valueColor ?? AppColors.charcoal,
          ),
        ),
      ],
    ),
  );
}
