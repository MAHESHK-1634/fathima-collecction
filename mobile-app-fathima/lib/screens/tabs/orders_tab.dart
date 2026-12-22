import 'package:flutter/material.dart';
import '../../state/admin_store.dart';
import '../../theme/app_theme.dart';
import '../../widgets/common_widgets.dart';
import '../orders/order_detail_screen.dart';

class OrdersTab extends StatefulWidget {
  const OrdersTab({super.key});

  @override
  State<OrdersTab> createState() => _OrdersTabState();
}

class _OrdersTabState extends State<OrdersTab> {
  String _query = '';
  String _statusFilter = 'All';

  static const _filters = [
    'All',
    'Confirmed',
    'Processing',
    'Packed',
    'Shipped',
    'Out for Delivery',
    'Delivered',
    'Cancelled',
  ];

  @override
  void didChangeDependencies() {
    super.didChangeDependencies();
    final store = AdminScope.of(context);
    if (store.ordersFilterPreset != null) {
      _statusFilter = store.ordersFilterPreset!;
      store.clearOrdersFilterPreset();
    }
  }

  @override
  Widget build(BuildContext context) {
    final store = AdminScope.of(context);
    final filtered = store.orders.where((o) {
      final matchesStatus =
          _statusFilter == 'All' || o.status == _statusFilter;
      final q = _query.trim().toLowerCase();
      final matchesQuery = q.isEmpty ||
          o.id.toLowerCase().contains(q) ||
          o.customerName.toLowerCase().contains(q) ||
          o.city.toLowerCase().contains(q);
      return matchesStatus && matchesQuery;
    }).toList();

    return Column(
      children: [
        Padding(
          padding: const EdgeInsets.fromLTRB(16, 12, 16, 8),
          child: TextField(
            onChanged: (v) => setState(() => _query = v),
            decoration: const InputDecoration(
              hintText: 'Search Order ID, customer or city...',
              prefixIcon: Icon(Icons.search),
            ),
          ),
        ),
        SizedBox(
          height: 38,
          child: ListView.separated(
            padding: const EdgeInsets.symmetric(horizontal: 16),
            scrollDirection: Axis.horizontal,
            itemCount: _filters.length,
            separatorBuilder: (_, __) => const SizedBox(width: 8),
            itemBuilder: (_, i) {
              final f = _filters[i];
              final selected = _statusFilter == f;
              return ChoiceChip(
                label: Text(f),
                selected: selected,
                selectedColor: AppColors.terracotta,
                labelStyle: TextStyle(
                  color: selected ? AppColors.white : AppColors.charcoal,
                  fontWeight: FontWeight.w600,
                  fontSize: 12,
                ),
                onSelected: (_) => setState(() => _statusFilter = f),
              );
            },
          ),
        ),
        const SizedBox(height: 8),
        Expanded(
          child: filtered.isEmpty
              ? const Center(
                  child: Text('No matching orders found.',
                      style: TextStyle(color: AppColors.mutedText)),
                )
              : ListView.separated(
                  padding: const EdgeInsets.fromLTRB(16, 4, 16, 24),
                  itemCount: filtered.length,
                  separatorBuilder: (_, __) => const SizedBox(height: 10),
                  itemBuilder: (_, i) {
                    final order = filtered[i];
                    return InkWell(
                      borderRadius: BorderRadius.circular(18),
                      onTap: () => Navigator.push(
                        context,
                        MaterialPageRoute(
                          builder: (_) => OrderDetailScreen(orderId: order.id),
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
                          children: [
                            Row(
                              children: [
                                BoutiqueImage(
                                  assetPath: order.items.first.imageAsset,
                                  width: 56,
                                  height: 68,
                                  borderRadius: BorderRadius.circular(12),
                                ),
                                const SizedBox(width: 12),
                                Expanded(
                                  child: Column(
                                    crossAxisAlignment:
                                        CrossAxisAlignment.start,
                                    children: [
                                      Row(
                                        mainAxisAlignment:
                                            MainAxisAlignment.spaceBetween,
                                        children: [
                                          Text(order.id,
                                              style: const TextStyle(
                                                  fontWeight: FontWeight.w700,
                                                  fontSize: 13)),
                                          StatusBadge(label: order.status),
                                        ],
                                      ),
                                      const SizedBox(height: 4),
                                      Text(
                                        '${order.customerName} (${order.city})',
                                        style: const TextStyle(
                                            fontWeight: FontWeight.w600,
                                            fontSize: 13),
                                      ),
                                      const SizedBox(height: 2),
                                      Text(
                                        '${order.items.length} item(s) • ${order.date}',
                                        style: const TextStyle(
                                            fontSize: 11,
                                            color: AppColors.mutedText),
                                      ),
                                    ],
                                  ),
                                ),
                              ],
                            ),
                            const Divider(height: 18),
                            Row(
                              mainAxisAlignment: MainAxisAlignment.spaceBetween,
                              children: [
                                Row(
                                  children: [
                                    StatusBadge(
                                      label: order.paymentMethod ==
                                              'Cash on Delivery'
                                          ? 'COD • ${order.codCollectionStatus}'
                                          : 'Paid Online',
                                    ),
                                  ],
                                ),
                                Text(
                                  formatInr(order.total),
                                  style: const TextStyle(
                                    fontWeight: FontWeight.w800,
                                    fontSize: 15,
                                    color: AppColors.terracotta,
                                  ),
                                ),
                              ],
                            ),
                          ],
                        ),
                      ),
                    );
                  },
                ),
        ),
      ],
    );
  }
}
