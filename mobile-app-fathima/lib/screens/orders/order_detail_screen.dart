import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import '../../models/admin_models.dart';
import '../../state/admin_store.dart';
import '../../theme/app_theme.dart';
import '../../widgets/common_widgets.dart';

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
    showModalBottomSheet(
      context: context,
      backgroundColor: AppColors.white,
      shape: const RoundedRectangleBorder(
        borderRadius: BorderRadius.vertical(top: Radius.circular(24)),
      ),
      builder: (ctx) => SafeArea(
        child: Padding(
          padding: const EdgeInsets.all(20),
          child: Column(
            mainAxisSize: MainAxisSize.min,
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text(
                'Update Status • ${order.id}',
                style: const TextStyle(fontSize: 17, fontWeight: FontWeight.w700),
              ),
              const SizedBox(height: 12),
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
                      showAppSnackBar(context, 'Order updated to $st');
                    },
                  );
                }).toList(),
              ),
            ],
          ),
        ),
      ),
    );
  }

  void _openCourierSheet(BuildContext context, OrderModel order) {
    final courierCtrl = TextEditingController(text: order.courier);
    final trackCtrl = TextEditingController(text: order.trackingId);
    showModalBottomSheet(
      context: context,
      isScrollControlled: true,
      backgroundColor: AppColors.white,
      shape: const RoundedRectangleBorder(
        borderRadius: BorderRadius.vertical(top: Radius.circular(24)),
      ),
      builder: (ctx) => Padding(
        padding: EdgeInsets.fromLTRB(
          20,
          20,
          20,
          MediaQuery.of(ctx).viewInsets.bottom + 24,
        ),
        child: Column(
          mainAxisSize: MainAxisSize.min,
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            const Text(
              'Assign Courier & Tracking',
              style: TextStyle(fontSize: 17, fontWeight: FontWeight.w700),
            ),
            const SizedBox(height: 14),
            TextField(
              controller: courierCtrl,
              decoration: const InputDecoration(labelText: 'Courier Partner'),
            ),
            const SizedBox(height: 12),
            TextField(
              controller: trackCtrl,
              decoration: const InputDecoration(labelText: 'Tracking ID'),
            ),
            const SizedBox(height: 16),
            SizedBox(
              width: double.infinity,
              child: ElevatedButton(
                onPressed: () {
                  AdminScope.of(context).updateOrderCourier(
                    order.id,
                    courierCtrl.text.trim(),
                    trackCtrl.text.trim(),
                  );
                  Navigator.pop(ctx);
                  showAppSnackBar(context, 'Courier tracking saved');
                },
                child: const Text('Save Courier Details'),
              ),
            ),
          ],
        ),
      ),
    );
  }

  void _showWhatsAppMessagePreview(BuildContext context, OrderModel order) {
    final itemsText = order.items
        .map((i) => '• ${i.name} (${i.size}, ${i.color}) x${i.qty} = ${formatInr(i.unitPrice * i.qty)}')
        .join('\n');
    final msg =
        '🌸 *FATHIMA LADIS COLLECTION*\n'
        'Order ID: *${order.id}*\n'
        'Status: *${order.status}*\n\n'
        '*Customer:* ${order.customerName}\n'
        '*Phone:* ${order.customerPhone}\n'
        '*Address:* ${order.addressLine}, ${order.city}, ${order.state} - ${order.pincode}\n\n'
        '*Items:*\n$itemsText\n\n'
        '*Payment:* ${order.paymentMethod} (${order.paymentStatus})\n'
        '*Total:* ${formatInr(order.total)}\n'
        'Courier: ${order.courier} (${order.trackingId})';

    showDialog(
      context: context,
      builder: (ctx) => AlertDialog(
        backgroundColor: AppColors.white,
        title: const Text('WhatsApp Summary (Demo)'),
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
              showAppSnackBar(context, 'Copied WhatsApp message for customer');
            },
            child: const Text('Copy Message'),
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
        title: Text(order.id),
        actions: [
          IconButton(
            tooltip: 'WhatsApp Message',
            onPressed: () => _showWhatsAppMessagePreview(context, order),
            icon: const Icon(Icons.chat_outlined, color: AppColors.whatsappGreen),
          ),
        ],
      ),
      body: ListView(
        padding: const EdgeInsets.fromLTRB(16, 12, 16, 100),
        children: [
          // Top status card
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
                    Text(
                      order.date,
                      style: const TextStyle(
                          fontSize: 12, color: AppColors.mutedText),
                    ),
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
                Row(
                  children: [
                    StatusBadge(label: order.paymentMethod),
                    const SizedBox(width: 8),
                    StatusBadge(label: order.paymentStatus),
                  ],
                ),
                if (order.paymentMethod == 'Cash on Delivery') ...[
                  const SizedBox(height: 12),
                  Container(
                    padding: const EdgeInsets.all(12),
                    decoration: BoxDecoration(
                      color: AppColors.warmCream,
                      borderRadius: BorderRadius.circular(14),
                      border: Border.all(color: AppColors.softBorder),
                    ),
                    child: Row(
                      mainAxisAlignment: MainAxisAlignment.spaceBetween,
                      children: [
                        Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            const Text(
                              'COD Collection Status',
                              style: TextStyle(
                                fontSize: 11,
                                color: AppColors.mutedText,
                                fontWeight: FontWeight.w600,
                              ),
                            ),
                            Text(
                              order.codCollectionStatus,
                              style: const TextStyle(
                                fontWeight: FontWeight.w700,
                                color: AppColors.deepBrown,
                              ),
                            ),
                          ],
                        ),
                        TextButton(
                          onPressed: () {
                            final next = order.codCollectionStatus == 'Collected'
                                ? 'Pending Collection'
                                : 'Collected';
                            store.updateCodStatus(order.id, next);
                            showAppSnackBar(
                                context, 'COD marked as $next');
                          },
                          child: Text(
                            order.codCollectionStatus == 'Collected'
                                ? 'Mark Pending'
                                : 'Mark Collected',
                            style: const TextStyle(
                              color: AppColors.terracotta,
                              fontWeight: FontWeight.w700,
                            ),
                          ),
                        ),
                      ],
                    ),
                  ),
                ],
              ],
            ),
          ),
          const SizedBox(height: 12),
          // Customer & Shipping Card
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
                  'Customer & Delivery',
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
                const Divider(height: 22),
                Row(
                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                  children: [
                    Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text('Courier: ${order.courier}',
                            style: const TextStyle(
                                fontWeight: FontWeight.w600, fontSize: 13)),
                        Text('Tracking: ${order.trackingId}',
                            style: const TextStyle(
                                fontSize: 12, color: AppColors.mutedText)),
                      ],
                    ),
                    TextButton(
                      onPressed: () => _openCourierSheet(context, order),
                      child: const Text('Edit Courier'),
                    ),
                  ],
                ),
              ],
            ),
          ),
          const SizedBox(height: 12),
          // Items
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
                  'Ordered Items (${order.items.length})',
                  style: const TextStyle(
                      fontWeight: FontWeight.w700, fontSize: 15),
                ),
                const SizedBox(height: 10),
                ...order.items.map((item) => Padding(
                      padding: const EdgeInsets.only(bottom: 10),
                      child: Row(
                        children: [
                          BoutiqueImage(
                            assetPath: item.imageAsset,
                            width: 54,
                            height: 64,
                            borderRadius: BorderRadius.circular(12),
                          ),
                          const SizedBox(width: 12),
                          Expanded(
                            child: Column(
                              crossAxisAlignment: CrossAxisAlignment.start,
                              children: [
                                Text(item.name,
                                    style: const TextStyle(
                                        fontWeight: FontWeight.w600,
                                        fontSize: 13)),
                                Text(
                                  'Size: ${item.size} • ${item.color} • Qty ${item.qty}',
                                  style: const TextStyle(
                                      fontSize: 12,
                                      color: AppColors.mutedText),
                                ),
                                Text('SKU: ${item.sku}',
                                    style: const TextStyle(
                                        fontSize: 11,
                                        color: AppColors.deepBrown)),
                              ],
                            ),
                          ),
                          Text(
                            formatInr(item.unitPrice * item.qty),
                            style: const TextStyle(fontWeight: FontWeight.w700),
                          ),
                        ],
                      ),
                    )),
                const Divider(),
                _SummaryRow('Subtotal', formatInr(order.subtotal)),
                _SummaryRow('Discount', '-${formatInr(order.discount)}'),
                _SummaryRow('Shipping',
                    order.shipping == 0 ? 'Free' : formatInr(order.shipping)),
                const SizedBox(height: 4),
                _SummaryRow('Total Payable', formatInr(order.total),
                    bold: true),
              ],
            ),
          ),
        ],
      ),
      bottomSheet: Container(
        padding: const EdgeInsets.fromLTRB(16, 10, 16, 16),
        decoration: const BoxDecoration(
          color: AppColors.white,
          border: Border(top: BorderSide(color: AppColors.cardBorder)),
        ),
        child: SafeArea(
          child: Row(
            children: [
              Expanded(
                child: OutlinedButton.icon(
                  onPressed: () => _showWhatsAppMessagePreview(context, order),
                  icon: const Icon(Icons.receipt_long, size: 18),
                  label: const Text('Share Summary'),
                ),
              ),
              const SizedBox(width: 10),
              Expanded(
                child: ElevatedButton.icon(
                  onPressed: () => _openStatusSheet(context, order),
                  icon: const Icon(Icons.sync, size: 18),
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

class _SummaryRow extends StatelessWidget {
  final String label;
  final String value;
  final bool bold;
  const _SummaryRow(this.label, this.value, {this.bold = false});

  @override
  Widget build(BuildContext context) {
    final style = TextStyle(
      fontSize: bold ? 15 : 13,
      fontWeight: bold ? FontWeight.w800 : FontWeight.w500,
      color: bold ? AppColors.charcoal : AppColors.mutedText,
    );
    return Padding(
      padding: const EdgeInsets.symmetric(vertical: 2),
      child: Row(
        mainAxisAlignment: MainAxisAlignment.spaceBetween,
        children: [Text(label, style: style), Text(value, style: style)],
      ),
    );
  }
}
