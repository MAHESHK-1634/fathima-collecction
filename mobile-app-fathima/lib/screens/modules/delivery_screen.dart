import 'package:flutter/material.dart';
import '../../state/admin_store.dart';
import '../../theme/app_theme.dart';
import '../../widgets/common_widgets.dart';
import '../orders/order_detail_screen.dart';

class DeliveryScreen extends StatefulWidget {
  const DeliveryScreen({super.key});

  @override
  State<DeliveryScreen> createState() => _DeliveryScreenState();
}

class _DeliveryScreenState extends State<DeliveryScreen> {
  String _stage = 'All';

  @override
  Widget build(BuildContext context) {
    final store = AdminScope.of(context);
    final list = store.orders.where((o) {
      if (o.status == 'Cancelled') return false;
      if (_stage == 'All') return true;
      if (_stage == 'Ready') {
        return o.status == 'Confirmed' ||
            o.status == 'Processing' ||
            o.status == 'Packed';
      }
      if (_stage == 'In Transit') {
        return o.status == 'Shipped' || o.status == 'Out for Delivery';
      }
      return o.status == 'Delivered';
    }).toList();

    return Scaffold(
      appBar: AppBar(title: const Text('Delivery & Dispatch')),
      body: Column(
        children: [
          SizedBox(
            height: 46,
            child: ListView(
              padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 6),
              scrollDirection: Axis.horizontal,
              children: ['All', 'Ready', 'In Transit', 'Delivered']
                  .map((s) => Padding(
                        padding: const EdgeInsets.only(right: 8),
                        child: ChoiceChip(
                          label: Text(s),
                          selected: _stage == s,
                          selectedColor: AppColors.terracotta,
                          labelStyle: TextStyle(
                            color: _stage == s ? AppColors.white : AppColors.charcoal,
                            fontSize: 12,
                            fontWeight: FontWeight.w600,
                          ),
                          onSelected: (_) => setState(() => _stage = s),
                        ),
                      ))
                  .toList(),
            ),
          ),
          Expanded(
            child: ListView.separated(
              padding: const EdgeInsets.fromLTRB(16, 8, 16, 24),
              itemCount: list.length,
              separatorBuilder: (_, __) => const SizedBox(height: 10),
              itemBuilder: (_, i) {
                final o = list[i];
                return InkWell(
                  borderRadius: BorderRadius.circular(18),
                  onTap: () => Navigator.push(
                    context,
                    MaterialPageRoute(
                      builder: (_) => OrderDetailScreen(orderId: o.id),
                    ),
                  ),
                  child: Container(
                    padding: const EdgeInsets.all(14),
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
                            Text('${o.id} • ${o.city} (${o.pincode})',
                                style: const TextStyle(
                                    fontWeight: FontWeight.w700, fontSize: 13.5)),
                            StatusBadge(label: o.status),
                          ],
                        ),
                        const SizedBox(height: 6),
                        Text('Courier: ${o.courier} • ${o.trackingId}',
                            style: const TextStyle(
                                fontSize: 12.5, color: AppColors.mutedText)),
                        const SizedBox(height: 4),
                        Text('Expected: ${o.expectedDelivery} • ${o.customerName}',
                            style: const TextStyle(
                                fontSize: 12,
                                fontWeight: FontWeight.w600,
                                color: AppColors.deepBrown)),
                      ],
                    ),
                  ),
                );
              },
            ),
          ),
        ],
      ),
    );
  }
}
