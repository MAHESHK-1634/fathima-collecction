import 'package:flutter/material.dart';
import '../../data/seed_data.dart';
import '../../state/admin_store.dart';
import '../../theme/app_theme.dart';
import '../../widgets/common_widgets.dart';
import '../modules/categories_screen.dart';
import '../modules/customers_screen.dart';
import '../modules/invoices_screen.dart';
import '../modules/marketing_screen.dart';
import '../modules/reports_screen.dart';
import '../modules/returns_screen.dart';
import '../modules/settings_screen.dart';
import '../modules/shipping_screen.dart';
import '../orders/order_history_screen.dart';

class MoreTab extends StatelessWidget {
  const MoreTab({super.key});

  @override
  Widget build(BuildContext context) {
    final store = AdminScope.of(context);

    final salesModules = [
      _ModuleItem(
        title: 'Order History',
        subtitle: '${store.completedOrdersCount} completed orders',
        icon: Icons.history_rounded,
        allowed: store.hasModuleAccess('Order History'),
        onTap: () => Navigator.push(context,
            MaterialPageRoute(builder: (_) => const OrderHistoryScreen())),
      ),
      _ModuleItem(
        title: 'Returns & Exchanges',
        subtitle: '${store.pendingReturnsCount} pending',
        icon: Icons.assignment_return_outlined,
        allowed: store.hasModuleAccess('Returns'),
        onTap: () => Navigator.push(
            context, MaterialPageRoute(builder: (_) => const ReturnsScreen())),
      ),
      _ModuleItem(
        title: 'Customers',
        subtitle: '${store.customers.length} profiles & invoices',
        icon: Icons.people_outline,
        allowed: store.hasModuleAccess('Customers'),
        onTap: () => Navigator.push(
            context, MaterialPageRoute(builder: (_) => const CustomersScreen())),
      ),
    ];

    final catalogMarketing = [
      _ModuleItem(
        title: 'Categories',
        subtitle: '${store.categories.length} categories',
        icon: Icons.category_outlined,
        allowed: store.hasModuleAccess('Categories'),
        onTap: () => Navigator.push(context,
            MaterialPageRoute(builder: (_) => const CategoriesScreen())),
      ),
      _ModuleItem(
        title: 'Homepage Banners',
        subtitle: '${store.banners.length} hero slides',
        icon: Icons.view_carousel_outlined,
        allowed: store.hasModuleAccess('Banners'),
        onTap: () => Navigator.push(context,
            MaterialPageRoute(builder: (_) => const MarketingScreen(initialTab: 0))),
      ),
      _ModuleItem(
        title: 'Reviews Moderation',
        subtitle: '${store.reviews.length} customer reviews',
        icon: Icons.rate_review_outlined,
        allowed: store.hasModuleAccess('Reviews'),
        onTap: () => Navigator.push(context,
            MaterialPageRoute(builder: (_) => const MarketingScreen(initialTab: 1))),
      ),
    ];

    final financeAdmin = [
      _ModuleItem(
        title: 'Invoices & Billing',
        subtitle: '${store.orders.length} GST invoices',
        icon: Icons.receipt_long_outlined,
        allowed: store.hasModuleAccess('Invoices'),
        onTap: () => Navigator.push(
            context, MaterialPageRoute(builder: (_) => const InvoicesScreen())),
      ),
      _ModuleItem(
        title: 'Shipping Charges',
        subtitle: 'Free >= ${formatInr(store.shipping.freeShippingThreshold)}',
        icon: Icons.local_shipping_outlined,
        allowed: store.hasModuleAccess('Shipping'),
        onTap: () => Navigator.push(
            context, MaterialPageRoute(builder: (_) => const ShippingScreen())),
      ),
      _ModuleItem(
        title: 'Reports & Analytics',
        subtitle: '5-tab performance metrics',
        icon: Icons.bar_chart_rounded,
        allowed: store.hasModuleAccess('Reports'),
        onTap: () => Navigator.push(
            context, MaterialPageRoute(builder: (_) => const ReportsScreen())),
      ),
      _ModuleItem(
        title: 'Website Settings',
        subtitle: store.business.whatsappNumber,
        icon: Icons.settings_outlined,
        allowed: store.hasModuleAccess('Settings'),
        onTap: () => Navigator.push(
            context, MaterialPageRoute(builder: (_) => const SettingsScreen())),
      ),
    ];

    return ListView(
      padding: const EdgeInsets.fromLTRB(16, 12, 16, 28),
      children: [
        // Admin Profile & Role Preview Card
        Container(
          padding: const EdgeInsets.all(16),
          decoration: BoxDecoration(
            color: AppColors.white,
            borderRadius: BorderRadius.circular(20),
            border: Border.all(color: AppColors.cardBorder),
          ),
          child: Column(
            children: [
              Row(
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
                        store.currentUser.name,
                        maxLines: 1,
                        overflow: TextOverflow.ellipsis,
                        style: const TextStyle(
                            fontWeight: FontWeight.w800, fontSize: 15),
                      ),
                      Text(
                        store.currentUser.email,
                        maxLines: 1,
                        overflow: TextOverflow.ellipsis,
                        style: const TextStyle(
                            fontSize: 12, color: AppColors.mutedText),
                      ),
                    ],
                  ),
                ),
                const SizedBox(width: 6),
                StatusBadge(label: store.currentUser.roleLabel),
                ],
              ),
              const SizedBox(height: 12),
              BoutiqueDropdown(
                label: 'Preview Role (RBAC)',
                value: store.currentRole.name,
                options: SeedData.roles.map((r) => r.name).toList(),
                icon: Icons.verified_user_outlined,
                onChanged: (name) {
                  final role =
                      SeedData.roles.firstWhere((r) => r.name == name);
                  store.switchRolePreview(role.id);
                },
              ),
            ],
          ),
        ),
        const SizedBox(height: 16),
        _ModuleGroup(title: 'Sales & Customers', items: salesModules),
        const SizedBox(height: 14),
        _ModuleGroup(title: 'Catalog & Marketing', items: catalogMarketing),
        const SizedBox(height: 14),
        _ModuleGroup(title: 'Finance, Analytics & Configuration', items: financeAdmin),
        const SizedBox(height: 18),
        OutlinedButton.icon(
          onPressed: store.logout,
          icon: const Icon(Icons.logout, color: AppColors.errorRed),
          label: const Text('Sign Out',
              style: TextStyle(
                  color: AppColors.errorRed, fontWeight: FontWeight.w700)),
        ),
      ],
    );
  }
}

class _ModuleItem {
  final String title;
  final String subtitle;
  final IconData icon;
  final bool allowed;
  final VoidCallback onTap;

  const _ModuleItem({
    required this.title,
    required this.subtitle,
    required this.icon,
    required this.allowed,
    required this.onTap,
  });
}

class _ModuleGroup extends StatelessWidget {
  final String title;
  final List<_ModuleItem> items;
  const _ModuleGroup({required this.title, required this.items});

  @override
  Widget build(BuildContext context) {
    final visible = items.where((i) => i.allowed).toList();
    if (visible.isEmpty) return const SizedBox.shrink();

    final rows = <Widget>[];
    for (int i = 0; i < visible.length; i += 2) {
      final leftItem = visible[i];
      final rightItem = i + 1 < visible.length ? visible[i + 1] : null;
      rows.add(
        Padding(
          padding: EdgeInsets.only(bottom: i + 2 < visible.length ? 10 : 0),
          child: IntrinsicHeight(
            child: Row(
              crossAxisAlignment: CrossAxisAlignment.stretch,
              children: [
                Expanded(child: _ModuleTileCard(item: leftItem)),
                const SizedBox(width: 10),
                Expanded(
                  child: rightItem != null
                      ? _ModuleTileCard(item: rightItem)
                      : const SizedBox.shrink(),
                ),
              ],
            ),
          ),
        ),
      );
    }

    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Text(
          title,
          style: const TextStyle(
            fontSize: 13,
            fontWeight: FontWeight.w800,
            color: AppColors.deepBrown,
          ),
        ),
        const SizedBox(height: 8),
        ...rows,
      ],
    );
  }
}

class _ModuleTileCard extends StatelessWidget {
  final _ModuleItem item;
  const _ModuleTileCard({required this.item});

  @override
  Widget build(BuildContext context) {
    return InkWell(
      onTap: item.onTap,
      borderRadius: BorderRadius.circular(18),
      child: Container(
        padding: const EdgeInsets.all(14),
        decoration: BoxDecoration(
          color: AppColors.white,
          borderRadius: BorderRadius.circular(18),
          border: Border.all(color: AppColors.cardBorder),
        ),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          mainAxisAlignment: MainAxisAlignment.spaceBetween,
          children: [
            Container(
              width: 36,
              height: 36,
              decoration: BoxDecoration(
                color: AppColors.warmCream,
                borderRadius: BorderRadius.circular(12),
              ),
              child: Icon(item.icon, color: AppColors.terracotta, size: 20),
            ),
            const SizedBox(height: 12),
            Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  item.title,
                  maxLines: 2,
                  overflow: TextOverflow.ellipsis,
                  style: const TextStyle(
                      fontWeight: FontWeight.w700, fontSize: 13.5),
                ),
                const SizedBox(height: 2),
                Text(
                  item.subtitle,
                  maxLines: 1,
                  overflow: TextOverflow.ellipsis,
                  style: const TextStyle(
                      fontSize: 11.5, color: AppColors.mutedText),
                ),
              ],
            ),
          ],
        ),
      ),
    );
  }
}
