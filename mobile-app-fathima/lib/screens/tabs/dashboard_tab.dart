import 'package:flutter/material.dart';
import '../../data/seed_data.dart';
import '../../state/admin_store.dart';
import '../../theme/app_theme.dart';
import '../../widgets/common_widgets.dart';
import '../catalog/add_edit_product_screen.dart';
import '../modules/invoices_screen.dart';
import '../modules/returns_screen.dart';
import '../orders/order_detail_screen.dart';
import '../orders/order_history_screen.dart';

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
    final recentOrders = store.activeOrders.take(4).toList();
    final multiplier = _period == 'Today'
        ? 0.22
        : _period == 'Last 7 Days'
            ? 1.0
            : 3.4;

    return RefreshIndicator(
      color: AppColors.terracotta,
      onRefresh: () async {
        await Future<void>.delayed(const Duration(milliseconds: 300));
        if (context.mounted) {
          showAppSnackBar(context, 'Store dashboard refreshed');
        }
      },
      child: ListView(
        padding: const EdgeInsets.fromLTRB(16, 12, 16, 28),
        children: [
          // Executive Deep Espresso Hero Banner
          Container(
            padding: const EdgeInsets.all(16),
            decoration: BoxDecoration(
              color: AppColors.espresso,
              borderRadius: BorderRadius.circular(20),
              boxShadow: [
                BoxShadow(
                  color: AppColors.espresso.withAlpha(28),
                  blurRadius: 14,
                  offset: const Offset(0, 5),
                ),
              ],
            ),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Row(
                  children: [
                    BoutiqueImage(
                      assetPath: store.currentUser.avatarAsset,
                      width: 46,
                      height: 46,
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
                              fontSize: 16.5,
                              fontWeight: FontWeight.w800,
                              color: AppColors.white,
                            ),
                          ),
                          const SizedBox(height: 2),
                          Text(
                            '${store.pendingOrdersCount} active orders • ${store.pendingReturnsCount} returns open',
                            style: const TextStyle(
                              fontSize: 12,
                              color: AppColors.goldAccent,
                              fontWeight: FontWeight.w600,
                            ),
                          ),
                        ],
                      ),
                    ),
                  ],
                ),
                const SizedBox(height: 12),
                Row(
                  children: [
                    Expanded(
                      child: ElevatedButton.icon(
                        style: ElevatedButton.styleFrom(
                          minimumSize: const Size(0, 40),
                        ),
                        onPressed: () => Navigator.push(
                          context,
                          MaterialPageRoute(
                            builder: (_) => const AddEditProductScreen(),
                          ),
                        ),
                        icon: const Icon(Icons.add, size: 17),
                        label: const Text('Add Product',
                            style: TextStyle(fontSize: 12.5)),
                      ),
                    ),
                    const SizedBox(width: 8),
                    Expanded(
                      child: OutlinedButton.icon(
                        style: OutlinedButton.styleFrom(
                          minimumSize: const Size(0, 40),
                          foregroundColor: AppColors.warmCream,
                          side: BorderSide(
                              color: AppColors.warmCream.withAlpha(65)),
                        ),
                        onPressed: () => Navigator.push(
                          context,
                          MaterialPageRoute(
                              builder: (_) => const InvoicesScreen()),
                        ),
                        icon: const Icon(Icons.receipt_long_outlined, size: 16),
                        label: const Text('Invoices',
                            style: TextStyle(fontSize: 12.5)),
                      ),
                    ),
                  ],
                ),
              ],
            ),
          ),
          const SizedBox(height: 14),
          // Period Selector Pills
          HorizontalChipBar(
            items: _periods,
            selected: _period,
            padding: EdgeInsets.zero,
            onSelected: (p) => setState(() => _period = p),
          ),
          const SizedBox(height: 14),
          // Overflow-Safe KPI Pairs
          KpiPairRow(
            left: StatKpiCard(
              title: 'Net Revenue',
              value: formatInr(store.totalRevenue * multiplier),
              subtitle: '+14.2% vs last period',
              icon: Icons.currency_rupee,
              accent: AppColors.terracotta,
              onTap: () => store.setTab(1),
            ),
            right: StatKpiCard(
              title: 'Active Orders',
              value: '${store.activeOrders.length}',
              subtitle: '${store.pendingOrdersCount} to fulfill',
              icon: Icons.shopping_bag_outlined,
              accent: AppColors.deepBrown,
              onTap: () => store.setTab(1),
            ),
          ),
          const SizedBox(height: 10),
          KpiPairRow(
            left: StatKpiCard(
              title: 'Order History',
              value: '${store.completedOrdersCount}',
              subtitle: 'Delivered & closed',
              icon: Icons.history_rounded,
              accent: AppColors.successGreen,
              onTap: () => Navigator.push(
                context,
                MaterialPageRoute(
                    builder: (_) => const OrderHistoryScreen()),
              ),
            ),
            right: StatKpiCard(
              title: 'Low / Out Stock',
              value: '${store.lowStockVariantsCount} SKUs',
              subtitle: 'Tap to restock now',
              icon: Icons.inventory_2_outlined,
              accent: AppColors.errorRed,
              onTap: () => store.setTab(2),
            ),
          ),
          const SizedBox(height: 10),
          KpiPairRow(
            left: StatKpiCard(
              title: 'Customers',
              value: '${store.customers.length}',
              subtitle: 'Registered shoppers',
              icon: Icons.people_outline,
              accent: AppColors.deepBrown,
              onTap: () => store.setTab(4),
            ),
            right: StatKpiCard(
              title: 'Open Returns',
              value: '${store.pendingReturnsCount}',
              subtitle: 'Refund & size swaps',
              icon: Icons.assignment_return_outlined,
              accent: AppColors.festiveGold,
              onTap: () => Navigator.push(
                context,
                MaterialPageRoute(builder: (_) => const ReturnsScreen()),
              ),
            ),
          ),
          const SizedBox(height: 16),
          const SalesMiniChart(series: SeedData.dailySalesSeries),
          const SizedBox(height: 16),
          SectionHeader(
            title: 'Active Orders',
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
                                  Expanded(
                                    child: Text(
                                      '#${order.id}',
                                      maxLines: 1,
                                      overflow: TextOverflow.ellipsis,
                                      style: const TextStyle(
                                        fontWeight: FontWeight.w800,
                                        fontSize: 13,
                                      ),
                                    ),
                                  ),
                                  const SizedBox(width: 8),
                                  StatusBadge(label: order.status),
                                ],
                              ),
                              const SizedBox(height: 4),
                              Text(
                                '${order.customerName} • ${order.city}',
                                maxLines: 1,
                                overflow: TextOverflow.ellipsis,
                                style: const TextStyle(
                                  fontSize: 12.5,
                                  color: AppColors.mutedText,
                                ),
                              ),
                              const SizedBox(height: 4),
                              Row(
                                mainAxisAlignment:
                                    MainAxisAlignment.spaceBetween,
                                children: [
                                  Expanded(
                                    child: Text(
                                      formatInr(order.total),
                                      maxLines: 1,
                                      overflow: TextOverflow.ellipsis,
                                      style: const TextStyle(
                                        fontWeight: FontWeight.w800,
                                        color: AppColors.terracotta,
                                        fontSize: 14.5,
                                      ),
                                    ),
                                  ),
                                  Text(
                                    order.paymentMethod == 'Cash on Delivery'
                                        ? 'COD'
                                        : 'Online Paid',
                                    style: const TextStyle(
                                      fontSize: 11,
                                      fontWeight: FontWeight.w700,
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
