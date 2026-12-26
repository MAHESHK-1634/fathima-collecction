import 'package:flutter/material.dart';
import '../../state/admin_store.dart';
import '../../theme/app_theme.dart';
import '../../widgets/common_widgets.dart';
import '../orders/order_detail_screen.dart';
import '../orders/order_history_screen.dart';

class OrdersTab extends StatefulWidget {
  const OrdersTab({super.key});

  @override
  State<OrdersTab> createState() => _OrdersTabState();
}

class _OrdersTabState extends State<OrdersTab> {
  String _query = '';
  String _statusFilter = 'All';
  String _sortBy = 'Default';

  static const _filters = [
    'All',
    'Confirmed',
    'Processing',
    'Packed',
    'Shipped',
    'Out for Delivery',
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
    var filtered = store.activeOrders.where((o) {
      final matchesStatus =
          _statusFilter == 'All' || o.status == _statusFilter;
      final q = _query.trim().toLowerCase();
      final matchesQuery = q.isEmpty ||
          o.id.toLowerCase().contains(q) ||
          o.customerName.toLowerCase().contains(q) ||
          o.city.toLowerCase().contains(q);
      return matchesStatus && matchesQuery;
    }).toList();

    if (_sortBy == 'High–Low') {
      filtered.sort((a, b) => b.total.compareTo(a.total));
    } else if (_sortBy == 'Low–High') {
      filtered.sort((a, b) => a.total.compareTo(b.total));
    }

    return Column(
      children: [
        Padding(
          padding: const EdgeInsets.fromLTRB(16, 12, 16, 8),
          child: Column(
            children: [
              Row(
                children: [
                  Expanded(
                    child: Text(
                      'Active Orders (${filtered.length})',
                      maxLines: 1,
                      overflow: TextOverflow.ellipsis,
                      style: const TextStyle(
                        fontWeight: FontWeight.w800,
                        fontSize: 15,
                      ),
                    ),
                  ),
                  const SizedBox(width: 8),
                  OutlinedButton.icon(
                    style: OutlinedButton.styleFrom(
                      minimumSize: const Size(0, 38),
                      padding: const EdgeInsets.symmetric(
                          horizontal: 12, vertical: 6),
                      backgroundColor: AppColors.white,
                    ),
                    onPressed: () => Navigator.push(
                      context,
                      MaterialPageRoute(
                          builder: (_) => const OrderHistoryScreen()),
                    ),
                    icon: const Icon(Icons.history_rounded,
                        size: 16, color: AppColors.terracotta),
                    label: Text(
                      'History (${store.completedOrdersCount})',
                      style: const TextStyle(
                          fontSize: 12, fontWeight: FontWeight.w700),
                    ),
                  ),
                ],
              ),
              const SizedBox(height: 8),
              ResponsiveSearchFilterRow(
                searchField: TextField(
                  onChanged: (v) => setState(() => _query = v),
                  decoration: const InputDecoration(
                    hintText: 'Search Order ID or customer...',
                    prefixIcon: Icon(Icons.search),
                    isDense: true,
                  ),
                ),
                filterField: BoutiqueDropdown(
                  label: 'Sort',
                  value: _sortBy,
                  options: const ['Default', 'High–Low', 'Low–High'],
                  onChanged: (v) => setState(() => _sortBy = v),
                ),
              ),
            ],
          ),
        ),
        HorizontalChipBar(
          items: _filters,
          selected: _statusFilter,
          onSelected: (f) => setState(() => _statusFilter = f),
        ),
        const SizedBox(height: 8),
        Expanded(
          child: filtered.isEmpty
              ? const Center(
                  child: Text('No active orders matching this filter.',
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
                                          Expanded(
                                            child: Text(
                                              '#${order.id}',
                                              maxLines: 1,
                                              overflow: TextOverflow.ellipsis,
                                              style: const TextStyle(
                                                  fontWeight: FontWeight.w700,
                                                  fontSize: 13),
                                            ),
                                          ),
                                          const SizedBox(width: 8),
                                          StatusBadge(label: order.status),
                                        ],
                                      ),
                                      const SizedBox(height: 4),
                                      Text(
                                        '${order.customerName} (${order.city})',
                                        maxLines: 1,
                                        overflow: TextOverflow.ellipsis,
                                        style: const TextStyle(
                                            fontWeight: FontWeight.w600,
                                            fontSize: 13),
                                      ),
                                      const SizedBox(height: 2),
                                      Text(
                                        '${order.items.length} item(s) • ${order.date}',
                                        maxLines: 1,
                                        overflow: TextOverflow.ellipsis,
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
                                Expanded(
                                  child: Align(
                                    alignment: Alignment.centerLeft,
                                    child: StatusBadge(
                                      label:
                                          '${order.paymentMethod == 'Cash on Delivery' ? 'COD' : 'Online'} • ${order.paymentStatus}',
                                    ),
                                  ),
                                ),
                                const SizedBox(width: 8),
                                Column(
                                  crossAxisAlignment: CrossAxisAlignment.end,
                                  children: [
                                    Text(
                                      formatInr(order.total),
                                      style: const TextStyle(
                                        fontWeight: FontWeight.w800,
                                        fontSize: 15.5,
                                        color: AppColors.terracotta,
                                      ),
                                    ),
                                    if (order.discount > 0)
                                      Text(
                                        'Saved ${formatInr(order.discount)}',
                                        style: const TextStyle(
                                          fontSize: 10.5,
                                          color: AppColors.successGreen,
                                          fontWeight: FontWeight.w600,
                                        ),
                                      ),
                                  ],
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
