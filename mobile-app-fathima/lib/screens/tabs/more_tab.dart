import 'package:flutter/material.dart';
import '../../data/seed_data.dart';
import '../../state/admin_store.dart';
import '../../theme/app_theme.dart';
import '../../widgets/common_widgets.dart';
import '../modules/categories_sku_screen.dart';
import '../modules/customers_screen.dart';
import '../modules/delivery_screen.dart';
import '../modules/finance_screen.dart';
import '../modules/marketing_screen.dart';
import '../modules/reports_staff_settings_screen.dart';
import '../modules/returns_screen.dart';

class MoreTab extends StatelessWidget {
  const MoreTab({super.key});

  @override
  Widget build(BuildContext context) {
    final store = AdminScope.of(context);

    final salesModules = [
      _ModuleItem(
        title: 'Returns & Exchanges',
        subtitle: '${store.pendingReturnsCount} pending',
        icon: Icons.assignment_return_outlined,
        allowed: store.hasModuleAccess('Returns'),
        onTap: () => Navigator.push(
            context, MaterialPageRoute(builder: (_) => const ReturnsScreen())),
      ),
      _ModuleItem(
        title: 'Delivery Tracker',
        subtitle: 'Couriers & dispatch',
        icon: Icons.local_shipping_outlined,
        allowed: store.hasModuleAccess('Delivery'),
        onTap: () => Navigator.push(
            context, MaterialPageRoute(builder: (_) => const DeliveryScreen())),
      ),
      _ModuleItem(
        title: 'Customers',
        subtitle: '${store.customers.length} shoppers',
        icon: Icons.people_outline,
        allowed: store.hasModuleAccess('Customers'),
        onTap: () => Navigator.push(
            context, MaterialPageRoute(builder: (_) => const CustomersScreen())),
      ),
    ];

    final catalogMarketing = [
      _ModuleItem(
        title: 'Categories & SKUs',
        subtitle: '${store.categories.length} categories',
        icon: Icons.category_outlined,
        allowed: store.hasModuleAccess('Categories'),
        onTap: () => Navigator.push(context,
            MaterialPageRoute(builder: (_) => const CategoriesSkuScreen())),
      ),
      _ModuleItem(
        title: 'Coupons & Offers',
        subtitle: '${store.coupons.length} promo codes',
        icon: Icons.local_offer_outlined,
        allowed: store.hasModuleAccess('Coupons'),
        onTap: () => Navigator.push(context,
            MaterialPageRoute(builder: (_) => const MarketingScreen(initialTab: 0))),
      ),
      _ModuleItem(
        title: 'Homepage Banners',
        subtitle: '${store.banners.length} hero slides',
        icon: Icons.view_carousel_outlined,
        allowed: store.hasModuleAccess('Banners'),
        onTap: () => Navigator.push(context,
            MaterialPageRoute(builder: (_) => const MarketingScreen(initialTab: 1))),
      ),
      _ModuleItem(
        title: 'Reviews Moderation',
        subtitle: '${store.reviews.length} reviews',
        icon: Icons.rate_review_outlined,
        allowed: store.hasModuleAccess('Reviews'),
        onTap: () => Navigator.push(context,
            MaterialPageRoute(builder: (_) => const MarketingScreen(initialTab: 2))),
      ),
    ];

    final financeAdmin = [
      _ModuleItem(
        title: 'Payments & COD',
        subtitle: 'Pending ${formatInr(store.pendingCodAmount)}',
        icon: Icons.account_balance_wallet_outlined,
        allowed: store.hasModuleAccess('Payments') || store.hasModuleAccess('COD'),
        onTap: () => Navigator.push(context,
            MaterialPageRoute(builder: (_) => const FinanceScreen(initialTab: 0))),
      ),
      _ModuleItem(
        title: 'Shipping Charges',
        subtitle: 'Free >= ${formatInr(store.shipping.freeShippingThreshold)}',
        icon: Icons.price_change_outlined,
        allowed: store.hasModuleAccess('Shipping'),
        onTap: () => Navigator.push(context,
            MaterialPageRoute(builder: (_) => const FinanceScreen(initialTab: 2))),
      ),
      _ModuleItem(
        title: 'Reports & Stock Log',
        subtitle: 'Sales & valuation',
        icon: Icons.bar_chart_rounded,
        allowed: store.hasModuleAccess('Reports'),
        onTap: () => Navigator.push(
            context, MaterialPageRoute(builder: (_) => const ReportsScreen())),
      ),
      _ModuleItem(
        title: 'Staff & Roles',
        subtitle: '${store.staff.length} team members',
        icon: Icons.admin_panel_settings_outlined,
        allowed: store.hasModuleAccess('Staff'),
        onTap: () => Navigator.push(
            context, MaterialPageRoute(builder: (_) => const StaffRolesScreen())),
      ),
      _ModuleItem(
        title: 'Activity Logs',
        subtitle: '${store.activityLogs.length} audit events',
        icon: Icons.history_rounded,
        allowed: store.hasModuleAccess('Logs'),
        onTap: () => Navigator.push(context,
            MaterialPageRoute(builder: (_) => const ActivityLogsScreen())),
      ),
      _ModuleItem(
        title: 'Store & WhatsApp',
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
                        Text(store.currentUser.name,
                            style: const TextStyle(
                                fontWeight: FontWeight.w800, fontSize: 15)),
                        Text(store.currentUser.email,
                            style: const TextStyle(
                                fontSize: 12, color: AppColors.mutedText)),
                      ],
                    ),
                  ),
                  StatusBadge(label: store.currentUser.roleLabel),
                ],
              ),
              const SizedBox(height: 12),
              DropdownButtonFormField<String>(
                initialValue: store.currentUser.roleId,
                decoration: const InputDecoration(
                  labelText: 'Switch Role Preview (RBAC Demo)',
                  isDense: true,
                ),
                items: SeedData.roles
                    .map((r) => DropdownMenuItem(value: r.id, child: Text(r.name)))
                    .toList(),
                onChanged: (v) {
                  if (v != null) store.switchRolePreview(v);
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
        _ModuleGroup(title: 'Finance, Analytics & Management', items: financeAdmin),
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
        GridView.builder(
          itemCount: visible.length,
          shrinkWrap: true,
          physics: const NeverScrollableScrollPhysics(),
          gridDelegate: const SliverGridDelegateWithFixedCrossAxisCount(
            crossAxisCount: 2,
            mainAxisSpacing: 10,
            crossAxisSpacing: 10,
            childAspectRatio: 1.52,
          ),
          itemBuilder: (_, i) {
            final item = visible[i];
            return InkWell(
              onTap: item.onTap,
              borderRadius: BorderRadius.circular(18),
              child: Container(
                padding: const EdgeInsets.all(13),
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
                      width: 34,
                      height: 34,
                      decoration: BoxDecoration(
                        color: AppColors.warmCream,
                        borderRadius: BorderRadius.circular(10),
                      ),
                      child: Icon(item.icon,
                          color: AppColors.terracotta, size: 19),
                    ),
                    Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text(
                          item.title,
                          maxLines: 1,
                          overflow: TextOverflow.ellipsis,
                          style: const TextStyle(
                            fontWeight: FontWeight.w700,
                            fontSize: 13,
                            color: AppColors.charcoal,
                          ),
                        ),
                        Text(
                          item.subtitle,
                          maxLines: 1,
                          overflow: TextOverflow.ellipsis,
                          style: const TextStyle(
                            fontSize: 11,
                            color: AppColors.mutedText,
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
      ],
    );
  }
}
