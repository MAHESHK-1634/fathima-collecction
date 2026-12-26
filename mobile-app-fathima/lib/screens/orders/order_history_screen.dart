import 'package:flutter/material.dart';
import '../../state/admin_store.dart';
import '../../theme/app_theme.dart';
import '../../widgets/common_widgets.dart';
import 'order_detail_screen.dart';

/// Archive screen containing ONLY completed/delivered orders.
/// Mirrors AdminOrderHistoryPage on the web admin panel with a single View action.
class OrderHistoryScreen extends StatefulWidget {
  const OrderHistoryScreen({super.key});

  @override
  State<OrderHistoryScreen> createState() => _OrderHistoryScreenState();
}

class _OrderHistoryScreenState extends State<OrderHistoryScreen> {
  String _query = '';
  String _payFilter = 'All';

  @override
  Widget build(BuildContext context) {
    final store = AdminScope.of(context);
    final completed = store.completedOrders;

    final totalRev = completed.fold<int>(0, (s, o) => s + o.total);
    final totalDisc = completed.fold<int>(0, (s, o) => s + o.discount);
    final avgVal =
        completed.isEmpty ? 0 : (totalRev / completed.length).round();

    final q = _query.trim().toLowerCase();
    final filtered = completed.where((o) {
      final matchPay = _payFilter == 'All'
          ? true
          : _payFilter == 'COD'
              ? o.paymentMethod == 'Cash on Delivery'
              : o.paymentMethod != 'Cash on Delivery';
      final matchQ = q.isEmpty ||
          o.id.toLowerCase().contains(q) ||
          o.customerName.toLowerCase().contains(q) ||
          o.city.toLowerCase().contains(q) ||
          o.items.any((i) => i.name.toLowerCase().contains(q));
      return matchPay && matchQ;
    }).toList();

    return Scaffold(
      appBar: AppBar(
        title: Text('Order History (${filtered.length})'),
      ),
      body: Column(
        children: [
          Padding(
            padding: const EdgeInsets.fromLTRB(16, 12, 16, 8),
            child: Column(
              children: [
                KpiPairRow(
                  left: StatKpiCard(
                    title: 'Completed',
                    value: '${completed.length}',
                    subtitle: 'Delivered orders',
                    icon: Icons.check_circle_outline,
                    accent: AppColors.successGreen,
                  ),
                  right: StatKpiCard(
                    title: 'Revenue',
                    value: formatInr(totalRev),
                    subtitle: 'Avg ${formatInr(avgVal)} • Saved ${formatInr(totalDisc)}',
                    icon: Icons.currency_rupee,
                    accent: AppColors.terracotta,
                  ),
                ),
                const SizedBox(height: 10),
                ResponsiveSearchFilterRow(
                  searchField: TextField(
                    onChanged: (v) => setState(() => _query = v),
                    decoration: const InputDecoration(
                      hintText: 'Search ID, customer, product...',
                      prefixIcon: Icon(Icons.search),
                      isDense: true,
                    ),
                  ),
                  filterField: BoutiqueDropdown(
                    label: 'Payment',
                    value: _payFilter,
                    options: const ['All', 'Online', 'COD'],
                    onChanged: (v) => setState(() => _payFilter = v),
                  ),
                ),
              ],
            ),
          ),
          Expanded(
            child: filtered.isEmpty
                ? const Center(
                    child: Padding(
                      padding: EdgeInsets.all(24),
                      child: Text(
                        'No completed orders match this filter. Delivered orders move here from Active Orders.',
                        textAlign: TextAlign.center,
                        style: TextStyle(color: AppColors.mutedText),
                      ),
                    ),
                  )
                : ListView.separated(
                    padding: const EdgeInsets.fromLTRB(16, 4, 16, 24),
                    itemCount: filtered.length,
                    separatorBuilder: (_, __) => const SizedBox(height: 10),
                    itemBuilder: (_, i) {
                      final order = filtered[i];
                      return Container(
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
                                  width: 52,
                                  height: 64,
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
                                          Expanded(
                                            child: Text('#${order.id}',
                                                maxLines: 1,
                                                overflow: TextOverflow.ellipsis,
                                                style: const TextStyle(
                                                    fontWeight: FontWeight.w800,
                                                    fontSize: 13,
                                                    color: AppColors.terracotta)),
                                          ),
                                          const SizedBox(width: 8),
                                          StatusBadge(label: order.status),
                                        ],
                                      ),
                                      const SizedBox(height: 3),
                                      Text(
                                        '${order.customerName} • ${order.city}',
                                        style: const TextStyle(
                                            fontWeight: FontWeight.w700,
                                            fontSize: 13),
                                      ),
                                      const SizedBox(height: 2),
                                      Text(
                                        '${order.items.first.name}${order.items.length > 1 ? ' (+${order.items.length - 1} more)' : ''} • ${order.date}',
                                        maxLines: 1,
                                        overflow: TextOverflow.ellipsis,
                                        style: const TextStyle(
                                            fontSize: 11.5,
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
                                Column(
                                  crossAxisAlignment: CrossAxisAlignment.start,
                                  children: [
                                    Text(
                                      formatInr(order.total),
                                      style: const TextStyle(
                                          fontWeight: FontWeight.w800,
                                          fontSize: 15),
                                    ),
                                    if (order.discount > 0)
                                      Text(
                                        'Saved ${formatInr(order.discount)}',
                                        style: const TextStyle(
                                          fontSize: 11,
                                          color: AppColors.successGreen,
                                          fontWeight: FontWeight.w600,
                                        ),
                                      ),
                                  ],
                                ),
                                OutlinedButton.icon(
                                  style: OutlinedButton.styleFrom(
                                    minimumSize: const Size(86, 36),
                                    backgroundColor: AppColors.warmCream,
                                  ),
                                  onPressed: () => Navigator.push(
                                    context,
                                    MaterialPageRoute(
                                      builder: (_) =>
                                          OrderDetailScreen(orderId: order.id),
                                    ),
                                  ),
                                  icon: const Icon(Icons.visibility_outlined,
                                      size: 16, color: AppColors.terracotta),
                                  label: const Text('View',
                                      style: TextStyle(
                                          color: AppColors.terracotta,
                                          fontWeight: FontWeight.w700)),
                                ),
                              ],
                            ),
                          ],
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
