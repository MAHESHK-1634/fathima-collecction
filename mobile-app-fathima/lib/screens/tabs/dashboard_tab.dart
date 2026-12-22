import 'package:flutter/material.dart';
import '../../data/seed_data.dart';
import '../../state/admin_store.dart';
import '../../theme/app_theme.dart';
import '../../widgets/common_widgets.dart';
import '../catalog/add_edit_product_screen.dart';
import '../modules/returns_screen.dart';
import '../orders/order_detail_screen.dart';

class DashboardTab extends StatefulWidget {
  const DashboardTab({super.key});

  @override
  State<DashboardTab> createState() => _DashboardTabState();
}

class _DashboardTabState extends State<DashboardTab> {
  String _period = 'Last 7 Days';
  final _periods = const ['Today', 'Last 7 Days', 'This Month'];

  @override
  Widget build(BuildContext context) {
    final store = AdminScope.of(context);
    final recentOrders = store.orders.take(4).toList();
    final multiplier = _period == 'Today'
        ? 0.22
        : _period == 'Last 7 Days'
            ? 1.0
            : 3.4;

    return RefreshIndicator(
      color: AppColors.terracotta,
      onRefresh: () async {
        await Future<void>.delayed(const Duration(milliseconds: 350));
        if (context.mounted) {
          showAppSnackBar(context, 'Dashboard synced (Demo Data)');
        }
      },
      child: ListView(
        padding: const EdgeInsets.fromLTRB(16, 12, 16, 28),
        children: [
          // Greeting banner
          Container(
            padding: const EdgeInsets.all(16),
            decoration: BoxDecoration(
              gradient: const LinearGradient(
                colors: [AppColors.warmCream, AppColors.softPeach],
                begin: Alignment.topLeft,
                end: Alignment.bottomRight,
              ),
              borderRadius: BorderRadius.circular(20),
              border: Border.all(color: AppColors.softBorder),
            ),
            child: Row(
              children: [
                BoutiqueImage(
                  assetPath: store.currentUser.avatarAsset,
                  width: 48,
                  height: 48,
                  borderRadius: BorderRadius.circular(14),
                ),
                const SizedBox(width: 12),
                Expanded(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(
                        'Salaam, ${store.currentUser.name.split(' ').first}',
                        style: const TextStyle(
                          fontSize: 17,
                          fontWeight: FontWeight.w800,
                          color: AppColors.charcoal,
                        ),
                      ),
                      const SizedBox(height: 2),
                      Text(
                        '${store.pendingOrdersCount} orders need packing • ${store.pendingReturnsCount} returns open',
                        style: const TextStyle(
                          fontSize: 12,
                          color: AppColors.deepBrown,
                          fontWeight: FontWeight.w600,
                        ),
                      ),
                    ],
                  ),
                ),
              ],
            ),
          ),
          const SizedBox(height: 14),
          // Period Chips
          SizedBox(
            height: 36,
            child: ListView.separated(
              scrollDirection: Axis.horizontal,
              itemCount: _periods.length,
              separatorBuilder: (_, __) => const SizedBox(width: 8),
              itemBuilder: (_, i) {
                final p = _periods[i];
                final selected = _period == p;
                return ChoiceChip(
                  label: Text(p),
                  selected: selected,
                  selectedColor: AppColors.terracotta,
                  labelStyle: TextStyle(
                    color: selected ? AppColors.white : AppColors.charcoal,
                    fontWeight: FontWeight.w600,
                    fontSize: 12,
                  ),
                  onSelected: (_) => setState(() => _period = p),
                );
              },
            ),
          ),
          const SizedBox(height: 14),
          // 2x3 KPI Grid
          GridView.count(
            crossAxisCount: 2,
            mainAxisSpacing: 10,
            crossAxisSpacing: 10,
            childAspectRatio: 1.38,
            shrinkWrap: true,
            physics: const NeverScrollableScrollPhysics(),
            children: [
              StatKpiCard(
                title: 'Net Revenue',
                value: formatInr(store.totalRevenue * multiplier),
                subtitle: '+14.2% vs last period',
                icon: Icons.currency_rupee,
                accent: AppColors.terracotta,
                onTap: () => store.setTab(1),
              ),
              StatKpiCard(
                title: 'Total Orders',
                value: '${(store.orders.length * multiplier).ceil()}',
                subtitle: '${store.pendingOrdersCount} to fulfill',
                icon: Icons.shopping_bag_outlined,
                accent: AppColors.deepBrown,
                onTap: () => store.setTab(1),
              ),
              StatKpiCard(
                title: 'Pending COD',
                value: formatInr(store.pendingCodAmount),
                subtitle: 'Collected ${formatInr(store.collectedCodAmount)}',
                icon: Icons.payments_outlined,
                accent: AppColors.festiveGold,
                onTap: () => store.setTab(1, ordersFilter: 'Confirmed'),
              ),
              StatKpiCard(
                title: 'Low / Out Stock',
                value: '${store.lowStockVariantsCount} SKUs',
                subtitle: 'Tap to restock now',
                icon: Icons.inventory_2_outlined,
                accent: AppColors.errorRed,
                onTap: () => store.setTab(2),
              ),
              StatKpiCard(
                title: 'Customers',
                value: '${store.customers.length}',
                subtitle: 'Active Indian shoppers',
                icon: Icons.people_outline,
                accent: AppColors.successGreen,
              ),
              StatKpiCard(
                title: 'Open Returns',
                value: '${store.pendingReturnsCount}',
                subtitle: 'Refund & size exchanges',
                icon: Icons.assignment_return_outlined,
                accent: AppColors.terracotta,
                onTap: () => Navigator.push(
                  context,
                  MaterialPageRoute(builder: (_) => const ReturnsScreen()),
                ),
              ),
            ],
          ),
          const SizedBox(height: 14),
          // Quick Action Row
          Row(
            children: [
              Expanded(
                child: ElevatedButton.icon(
                  onPressed: () => Navigator.push(
                    context,
                    MaterialPageRoute(
                      builder: (_) => const AddEditProductScreen(),
                    ),
                  ),
                  icon: const Icon(Icons.add_a_photo_outlined, size: 18),
                  label: const Text('Add Product'),
                ),
              ),
              const SizedBox(width: 10),
              Expanded(
                child: OutlinedButton.icon(
                  onPressed: () => store.setTab(2),
                  icon: const Icon(Icons.tune, size: 18),
                  label: const Text('Update Stock'),
                ),
              ),
            ],
          ),
          const SizedBox(height: 16),
          const SalesMiniChart(series: SeedData.dailySalesSeries),
          const SizedBox(height: 16),
          SectionHeader(
            title: 'Recent Orders',
            actionLabel: 'View All',
            onAction: () => store.setTab(1),
          ),
          const SizedBox(height: 8),
          ...recentOrders.map((order) => Padding(
                padding: const EdgeInsets.only(bottom: 10),
                child: InkWell(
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
                    child: Row(
                      children: [
                        BoutiqueImage(
                          assetPath: order.items.first.imageAsset,
                          width: 52,
                          height: 62,
                          borderRadius: BorderRadius.circular(12),
                        ),
                        const SizedBox(width: 12),
                        Expanded(
                          child: Column(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              Row(
                                mainAxisAlignment:
                                    MainAxisAlignment.spaceBetween,
                                children: [
                                  Text(
                                    order.id,
                                    style: const TextStyle(
                                      fontWeight: FontWeight.w700,
                                      fontSize: 13,
                                    ),
                                  ),
                                  StatusBadge(label: order.status),
                                ],
                              ),
                              const SizedBox(height: 4),
                              Text(
                                '${order.customerName} • ${order.city}',
                                style: const TextStyle(
                                  fontSize: 13,
                                  color: AppColors.mutedText,
                                ),
                              ),
                              const SizedBox(height: 4),
                              Row(
                                mainAxisAlignment:
                                    MainAxisAlignment.spaceBetween,
                                children: [
                                  Text(
                                    formatInr(order.total),
                                    style: const TextStyle(
                                      fontWeight: FontWeight.w800,
                                      color: AppColors.terracotta,
                                      fontSize: 14,
                                    ),
                                  ),
                                  Text(
                                    order.paymentMethod == 'Cash on Delivery'
                                        ? 'COD'
                                        : 'Paid Online',
                                    style: const TextStyle(
                                      fontSize: 11,
                                      fontWeight: FontWeight.w600,
                                      color: AppColors.deepBrown,
                                    ),
                                  ),
                                ],
                              ),
                            ],
                          ),
                        ),
                      ],
                    ),
                  ),
                ),
              )),
        ],
      ),
    );
  }
}
