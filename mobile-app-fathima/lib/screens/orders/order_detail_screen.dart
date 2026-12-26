import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import '../../models/admin_models.dart';
import '../../state/admin_store.dart';
import '../../theme/app_theme.dart';
import '../../widgets/common_widgets.dart';
import '../../widgets/invoice_sheet.dart';

class OrderDetailScreen extends StatelessWidget {
  final String orderId;
  const OrderDetailScreen({super.key, required this.orderId});

  static const _statuses = [
    'Confirmed',
    'Processing',
    'Packed',
    'Shipped',
    'Out for Delivery',
    'Delivered',
    'Cancelled',
  ];

  void _openStatusSheet(BuildContext context, OrderModel order) {
    String selectedPay = order.paymentStatus;
    showModalBottomSheet(
      context: context,
      isScrollControlled: true,
      backgroundColor: AppColors.white,
      shape: const RoundedRectangleBorder(
        borderRadius: BorderRadius.vertical(top: Radius.circular(24)),
      ),
      builder: (ctx) => StatefulBuilder(
        builder: (ctx, setSheetState) => SafeArea(
          child: SingleChildScrollView(
            padding: const EdgeInsets.all(20),
            child: Column(
              mainAxisSize: MainAxisSize.min,
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  'Update Fulfilment • #${order.id}',
                  style: const TextStyle(
                      fontSize: 17, fontWeight: FontWeight.w700),
                ),
                const SizedBox(height: 12),
                BoutiqueDropdown(
                  label: 'Payment Status',
                  value: selectedPay,
                  options: const ['Paid', 'Pending', 'Failed', 'Refunded'],
                  onChanged: (v) {
                    setSheetState(() => selectedPay = v);
                    AdminScope.of(context).updateOrderPaymentStatus(order.id, v);
                  },
                ),
                const SizedBox(height: 14),
                const Text('Order Stage',
                    style:
                        TextStyle(fontSize: 12, fontWeight: FontWeight.w700)),
                const SizedBox(height: 8),
                Wrap(
                  spacing: 8,
                  runSpacing: 8,
                  children: _statuses.map((st) {
                    final active = order.status == st;
                    return ChoiceChip(
                      label: Text(st),
                      selected: active,
                      selectedColor: AppColors.terracotta,
                      labelStyle: TextStyle(
                        color: active ? AppColors.white : AppColors.charcoal,
                        fontWeight: FontWeight.w600,
                      ),
                      onSelected: (_) {
                        AdminScope.of(context).updateOrderStatus(order.id, st);
                        Navigator.pop(ctx);
                        showAppSnackBar(
                          context,
                          st == 'Delivered'
                              ? 'Order #${order.id} delivered (moved to Order History)'
                              : 'Order updated to $st',
                        );
                      },
                    );
                  }).toList(),
                ),
              ],
            ),
          ),
        ),
      ),
    );
  }

  void _showWhatsAppMessagePreview(BuildContext context, OrderModel order) {
    final itemsText = order.items
        .map((i) =>
            '• ${i.name} (${i.size}, ${i.color}) x${i.qty} = ${formatInr(i.unitPrice * i.qty)}')
        .join('\n');
    final msg =
        '🌸 *FATHIMA LADIS COLLECTION*\n'
        'Order ID: *${order.id}*\n'
        'Invoice: *${order.invoiceNumber}*\n'
        'Status: *${order.status}*\n\n'
        '*Customer:* ${order.customerName}\n'
        '*Phone:* ${order.customerPhone}\n'
        '*Address:* ${order.addressLine}, ${order.city}, ${order.state} - ${order.pincode}\n\n'
        '*Items:*\n$itemsText\n\n'
        '*Payment:* ${order.paymentMethod} (${order.paymentStatus})\n'
        '*Total:* ${formatInr(order.total)}';

    showDialog(
      context: context,
      builder: (ctx) => AlertDialog(
        backgroundColor: AppColors.white,
        title: const Text('WhatsApp Order Alert'),
        content: SingleChildScrollView(
          child: SelectableText(
            msg,
            style: const TextStyle(fontSize: 13, height: 1.45),
          ),
        ),
        actions: [
          TextButton(
            onPressed: () {
              Clipboard.setData(ClipboardData(text: msg));
              Navigator.pop(ctx);
              showAppSnackBar(context, 'Copied WhatsApp order summary');
            },
            child: const Text('Copy'),
          ),
          ElevatedButton(
            onPressed: () => Navigator.pop(ctx),
            child: const Text('Close'),
          ),
        ],
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    final store = AdminScope.of(context);
    final order = store.orders.firstWhere((o) => o.id == orderId);

    return Scaffold(
      appBar: AppBar(
        title: Text('#${order.id}'),
        actions: [
          IconButton(
            tooltip: 'Tax Invoice / PDF',
            onPressed: () => showOrderInvoiceSheet(context, order),
            icon: const Icon(Icons.receipt_long_outlined,
                color: AppColors.terracotta),
          ),
          IconButton(
            tooltip: 'WhatsApp Summary',
            onPressed: () => _showWhatsAppMessagePreview(context, order),
            icon: const Icon(Icons.chat_outlined,
                color: AppColors.whatsappGreen),
          ),
        ],
      ),
      body: ListView(
        padding: const EdgeInsets.fromLTRB(16, 12, 16, 24),
        children: [
          // Top Order & Invoice Header
          Container(
            padding: const EdgeInsets.all(16),
            decoration: BoxDecoration(
              color: AppColors.white,
              borderRadius: BorderRadius.circular(18),
              border: Border.all(color: AppColors.cardBorder),
            ),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Row(
                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                  children: [
                    Expanded(
                      child: Text(
                        '${order.invoiceNumber} • ${order.date}',
                        maxLines: 1,
                        overflow: TextOverflow.ellipsis,
                        style: const TextStyle(
                            fontSize: 12,
                            color: AppColors.deepBrown,
                            fontWeight: FontWeight.w600),
                      ),
                    ),
                    const SizedBox(width: 8),
                    StatusBadge(label: order.status),
                  ],
                ),
                const SizedBox(height: 10),
                Text(
                  formatInr(order.total),
                  style: const TextStyle(
                    fontSize: 24,
                    fontWeight: FontWeight.w800,
                    color: AppColors.charcoal,
                  ),
                ),
                const SizedBox(height: 6),
                Wrap(
                  spacing: 8,
                  runSpacing: 6,
                  children: [
                    StatusBadge(label: order.paymentMethod),
                    StatusBadge(label: order.paymentStatus),
                  ],
                ),
              ],
            ),
          ),
          const SizedBox(height: 12),
          // Customer & Shipping Card (without Courier/Tracking clutter)
          Container(
            padding: const EdgeInsets.all(16),
            decoration: BoxDecoration(
              color: AppColors.white,
              borderRadius: BorderRadius.circular(18),
              border: Border.all(color: AppColors.cardBorder),
            ),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                const Text(
                  'Customer & Delivery Address',
                  style: TextStyle(fontWeight: FontWeight.w700, fontSize: 15),
                ),
                const SizedBox(height: 8),
                Text(
                  order.customerName,
                  style: const TextStyle(
                      fontWeight: FontWeight.w700, fontSize: 14),
                ),
                const SizedBox(height: 2),
                Text('${order.customerPhone} • ${order.customerEmail}',
                    style: const TextStyle(
                        fontSize: 12, color: AppColors.mutedText)),
                const SizedBox(height: 8),
                Text(
                  '${order.addressLine}, ${order.city}, ${order.state} - ${order.pincode}',
                  style: const TextStyle(fontSize: 13),
                ),
              ],
            ),
          ),
          const SizedBox(height: 12),
          // Items Card
          Container(
            padding: const EdgeInsets.all(16),
            decoration: BoxDecoration(
              color: AppColors.white,
              borderRadius: BorderRadius.circular(18),
              border: Border.all(color: AppColors.cardBorder),
            ),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  'Ordered Products (${order.items.length})',
                  style: const TextStyle(
                      fontWeight: FontWeight.w700, fontSize: 15),
                ),
                const SizedBox(height: 10),
                ...order.items.map(
                  (item) => Padding(
                    padding: const EdgeInsets.only(bottom: 10),
                    child: Row(
                      children: [
                        BoutiqueImage(
                          assetPath: item.imageAsset,
                          width: 52,
                          height: 64,
                          borderRadius: BorderRadius.circular(12),
                        ),
                        const SizedBox(width: 12),
                        Expanded(
                          child: Column(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              Text(
                                item.name,
                                maxLines: 2,
                                overflow: TextOverflow.ellipsis,
                                style: const TextStyle(
                                    fontWeight: FontWeight.w700, fontSize: 13),
                              ),
                              const SizedBox(height: 2),
                              Text(
                                '${item.size} • ${item.color} • Qty ${item.qty}',
                                style: const TextStyle(
                                    fontSize: 11.5, color: AppColors.mutedText),
                              ),
                            ],
                          ),
                        ),
                        Text(
                          formatInr(item.unitPrice * item.qty),
                          style: const TextStyle(
                              fontWeight: FontWeight.w800, fontSize: 13.5),
                        ),
                      ],
                    ),
                  ),
                ),
                const Divider(height: 20),
                _billRow('Items Subtotal', formatInr(order.subtotal)),
                _billRow(
                  'Offer Discount',
                  order.discount > 0 ? '-${formatInr(order.discount)}' : '₹0',
                  color: order.discount > 0 ? AppColors.successGreen : null,
                ),
                _billRow(
                  'Shipping Charge',
                  order.shipping > 0 ? formatInr(order.shipping) : 'Free',
                ),
                _billRow('Taxable Value', formatInr(order.taxableValue)),
                _billRow('GST (5% Incl.)', formatInr(order.totalGst)),
                const Divider(height: 16),
                Row(
                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                  children: [
                    const Text('Net Payable Total',
                        style: TextStyle(
                            fontWeight: FontWeight.w800, fontSize: 14)),
                    Text(
                      formatInr(order.total),
                      style: const TextStyle(
                        fontWeight: FontWeight.w800,
                        fontSize: 16,
                        color: AppColors.terracotta,
                      ),
                    ),
                  ],
                ),
              ],
            ),
          ),
        ],
      ),
      bottomNavigationBar: SafeArea(
        child: Container(
          padding: const EdgeInsets.fromLTRB(16, 10, 16, 12),
          decoration: const BoxDecoration(
            color: AppColors.white,
            border: Border(top: BorderSide(color: AppColors.cardBorder)),
          ),
          child: Row(
            children: [
              Expanded(
                child: OutlinedButton.icon(
                  onPressed: () => showOrderInvoiceSheet(context, order),
                  icon: const Icon(Icons.receipt_outlined, size: 18),
                  label: const Text('Tax Invoice'),
                ),
              ),
              const SizedBox(width: 10),
              Expanded(
                child: ElevatedButton.icon(
                  onPressed: () => _openStatusSheet(context, order),
                  icon: const Icon(Icons.sync_alt, size: 18),
                  label: const Text('Update Status'),
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }
}

Widget _billRow(String label, String value, {Color? color}) {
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
            color: color ?? AppColors.charcoal,
          ),
        ),
      ],
    ),
  );
}
