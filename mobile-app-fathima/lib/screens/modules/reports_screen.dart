import 'package:flutter/material.dart';
import '../../data/seed_data.dart';
import '../../state/admin_store.dart';
import '../../theme/app_theme.dart';
import '../../widgets/common_widgets.dart';

/// 5-tab Analytics & Reports screen matching AdminReportsPage (Sales, Orders, Customers, Products, Stock).
class ReportsScreen extends StatefulWidget {
  const ReportsScreen({super.key});

  @override
  State<ReportsScreen> createState() => _ReportsScreenState();
}

class _ReportsScreenState extends State<ReportsScreen> {
  String _range = 'Last 30 Days';

  @override
  Widget build(BuildContext context) {
    final store = AdminScope.of(context);
    final totalUnits =
        store.products.fold<int>(0, (sum, p) => sum + p.totalStock);
    final stockValue = store.products.fold<int>(
        0, (sum, p) => sum + (p.totalStock * p.sellingPrice));
    final avgOrder = store.orders.isEmpty
        ? 0
        : (store.totalRevenue / store.orders.length).round();

    return DefaultTabController(
      length: 5,
      child: Scaffold(
        appBar: AppBar(
          title: const Text('Reports & Analytics'),
          actions: [
            Padding(
              padding: const EdgeInsets.only(right: 12),
              child: TextButton.icon(
                style: TextButton.styleFrom(
                  backgroundColor: AppColors.white,
                  foregroundColor: AppColors.terracotta,
                  padding:
                      const EdgeInsets.symmetric(horizontal: 10, vertical: 6),
                  shape: RoundedRectangleBorder(
                    borderRadius: BorderRadius.circular(12),
                    side: const BorderSide(color: AppColors.softBorder),
                  ),
                ),
                onPressed: () {
                  const ranges = [
                    'Today',
                    'Last 7 Days',
                    'Last 30 Days',
                    'This Year',
                  ];
                  showModalBottomSheet(
                    context: context,
                    backgroundColor: AppColors.white,
                    shape: const RoundedRectangleBorder(
                      borderRadius:
                          BorderRadius.vertical(top: Radius.circular(24)),
                    ),
                    builder: (ctx) => SafeArea(
                      child: Padding(
                        padding: const EdgeInsets.fromLTRB(16, 12, 16, 18),
                        child: Column(
                          mainAxisSize: MainAxisSize.min,
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            const Padding(
                              padding: EdgeInsets.symmetric(horizontal: 6),
                              child: Text('Reporting Period',
                                  style: TextStyle(
                                      fontSize: 15,
                                      fontWeight: FontWeight.w800)),
                            ),
                            const SizedBox(height: 8),
                            ...ranges.map(
                              (r) => ListTile(
                                title: Text(r,
                                    style: TextStyle(
                                      fontWeight: _range == r
                                          ? FontWeight.w700
                                          : FontWeight.w500,
                                      color: _range == r
                                          ? AppColors.terracotta
                                          : AppColors.charcoal,
                                    )),
                                trailing: _range == r
                                    ? const Icon(Icons.check_rounded,
                                        color: AppColors.terracotta)
                                    : null,
                                onTap: () {
                                  setState(() => _range = r);
                                  Navigator.pop(ctx);
                                },
                              ),
                            ),
                          ],
                        ),
                      ),
                    ),
                  );
                },
                icon: const Icon(Icons.date_range_outlined, size: 15),
                label: Text(_range,
                    style: const TextStyle(
                        fontSize: 12, fontWeight: FontWeight.w700)),
              ),
            ),
          ],
          bottom: const TabBar(
            isScrollable: true,
            labelColor: AppColors.terracotta,
            indicatorColor: AppColors.terracotta,
            tabs: [
              Tab(text: 'Sales'),
              Tab(text: 'Orders'),
              Tab(text: 'Customers'),
              Tab(text: 'Products'),
              Tab(text: 'Stock'),
            ],
          ),
        ),
        body: TabBarView(
          children: [
            // Sales
            ListView(
              padding: const EdgeInsets.all(16),
              children: [
                KpiPairRow(
                  left: StatKpiCard(
                    title: 'Gross Revenue',
                    value: formatInr(store.totalRevenue),
                    subtitle: _range,
                    icon: Icons.trending_up,
                  ),
                  right: StatKpiCard(
                    title: 'Avg Order Value',
                    value: formatInr(avgOrder),
                    subtitle: '${store.orders.length} orders',
                    icon: Icons.analytics_outlined,
                    accent: AppColors.deepBrown,
                  ),
                ),
                const SizedBox(height: 14),
                const SalesMiniChart(series: SeedData.dailySalesSeries),
              ],
            ),
            // Orders
            ListView(
              padding: const EdgeInsets.all(16),
              children: [
                KpiPairRow(
                  left: StatKpiCard(
                    title: 'Active Orders',
                    value: '${store.activeOrders.length}',
                    subtitle: 'In fulfilment',
                    icon: Icons.local_shipping_outlined,
                  ),
                  right: StatKpiCard(
                    title: 'Completed',
                    value: '${store.completedOrdersCount}',
                    subtitle: 'Delivered archive',
                    icon: Icons.check_circle_outline,
                    accent: AppColors.successGreen,
                  ),
                ),
              ],
            ),
            // Customers
            ListView(
              padding: const EdgeInsets.all(16),
              children: store.customers
                  .map((c) => Padding(
                        padding: const EdgeInsets.only(bottom: 10),
                        child: Container(
                          padding: const EdgeInsets.all(14),
                          decoration: BoxDecoration(
                            color: AppColors.white,
                            borderRadius: BorderRadius.circular(16),
                            border: Border.all(color: AppColors.cardBorder),
                          ),
                          child: Row(
                            mainAxisAlignment: MainAxisAlignment.spaceBetween,
                            children: [
                              Expanded(
                                child: Column(
                                  crossAxisAlignment: CrossAxisAlignment.start,
                                  children: [
                                    Text(c.name,
                                        maxLines: 1,
                                        overflow: TextOverflow.ellipsis,
                                        style: const TextStyle(
                                            fontWeight: FontWeight.w700)),
                                    Text(
                                        '${c.totalOrders} orders • ${c.loyaltyTier}',
                                        maxLines: 1,
                                        overflow: TextOverflow.ellipsis,
                                        style: const TextStyle(
                                            fontSize: 11.5,
                                            color: AppColors.mutedText)),
                                  ],
                                ),
                              ),
                              const SizedBox(width: 8),
                              Text(formatInr(c.totalSpend),
                                  style: const TextStyle(
                                      fontWeight: FontWeight.w800,
                                      color: AppColors.terracotta)),
                            ],
                          ),
                        ),
                      ))
                  .toList(),
            ),
            // Products
            ListView(
              padding: const EdgeInsets.all(16),
              children: store.products
                  .map((p) => Padding(
                        padding: const EdgeInsets.only(bottom: 10),
                        child: Container(
                          padding: const EdgeInsets.all(12),
                          decoration: BoxDecoration(
                            color: AppColors.white,
                            borderRadius: BorderRadius.circular(16),
                            border: Border.all(color: AppColors.cardBorder),
                          ),
                          child: Row(
                            children: [
                              BoutiqueImage(
                                assetPath: p.primaryImage,
                                width: 46,
                                height: 56,
                                borderRadius: BorderRadius.circular(10),
                              ),
                              const SizedBox(width: 12),
                              Expanded(
                                child: Column(
                                  crossAxisAlignment: CrossAxisAlignment.start,
                                  children: [
                                    Text(p.name,
                                        maxLines: 1,
                                        overflow: TextOverflow.ellipsis,
                                        style: const TextStyle(
                                            fontWeight: FontWeight.w700,
                                            fontSize: 13)),
                                    Text(
                                      '${p.category} • ${p.discountPercent}% OFF',
                                      style: const TextStyle(
                                          fontSize: 11.5,
                                          color: AppColors.mutedText),
                                    ),
                                  ],
                                ),
                              ),
                              const SizedBox(width: 8),
                              Text(formatInr(p.sellingPrice),
                                  style: const TextStyle(
                                      fontWeight: FontWeight.w800)),
                            ],
                          ),
                        ),
                      ))
                  .toList(),
            ),
            // Stock
            ListView(
              padding: const EdgeInsets.all(16),
              children: [
                KpiPairRow(
                  left: StatKpiCard(
                    title: 'Total Units',
                    value: '$totalUnits pcs',
                    subtitle: '${store.lowStockVariantsCount} low alerts',
                    icon: Icons.inventory,
                    accent: AppColors.festiveGold,
                  ),
                  right: StatKpiCard(
                    title: 'Valuation',
                    value: formatInr(stockValue),
                    subtitle: 'At selling price',
                    icon: Icons.account_balance_wallet_outlined,
                    accent: AppColors.successGreen,
                  ),
                ),
                const SizedBox(height: 14),
                const SectionHeader(title: 'Low & Out of Stock Alerts'),
                const SizedBox(height: 8),
                ...store.products
                    .expand((p) => p.variants.map((v) => (p, v)))
                    .where((pair) => pair.$2.available <= 5)
                    .map((pair) {
                  final (prod, variant) = pair;
                  return Padding(
                    padding: const EdgeInsets.only(bottom: 8),
                    child: Container(
                      padding: const EdgeInsets.all(12),
                      decoration: BoxDecoration(
                        color: AppColors.white,
                        borderRadius: BorderRadius.circular(14),
                        border: Border.all(color: AppColors.cardBorder),
                      ),
                      child: Row(
                        mainAxisAlignment: MainAxisAlignment.spaceBetween,
                        children: [
                          Expanded(
                            child: Column(
                              crossAxisAlignment: CrossAxisAlignment.start,
                              children: [
                                Text(prod.name,
                                    maxLines: 1,
                                    overflow: TextOverflow.ellipsis,
                                    style: const TextStyle(
                                        fontWeight: FontWeight.w700,
                                        fontSize: 13)),
                                Text(
                                    '${variant.sku} • ${variant.size} • ${variant.colorName}',
                                    maxLines: 1,
                                    overflow: TextOverflow.ellipsis,
                                    style: const TextStyle(
                                        fontSize: 11.5,
                                        color: AppColors.mutedText)),
                              ],
                            ),
                          ),
                          const SizedBox(width: 8),
                          StatusBadge(label: '${variant.available} left'),
                        ],
                      ),
                    ),
                  );
                }),
              ],
            ),
          ],
        ),
      ),
    );
  }
}
