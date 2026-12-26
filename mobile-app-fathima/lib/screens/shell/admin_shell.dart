import 'package:flutter/material.dart';
import '../../data/seed_data.dart';
import '../../state/admin_store.dart';
import '../../theme/app_theme.dart';
import '../../widgets/common_widgets.dart';
import '../tabs/alerts_tab.dart';
import '../tabs/catalog_tab.dart';
import '../tabs/dashboard_tab.dart';
import '../tabs/more_tab.dart';
import '../tabs/orders_tab.dart';

class AdminShell extends StatelessWidget {
  const AdminShell({super.key});

  static const _titles = [
    'Fathima Admin',
    'Active Orders',
    'Catalog & Stock',
    'Alerts',
    'All Modules',
  ];

  void _openQuickAccountSheet(BuildContext context) {
    final store = AdminScope.of(context);
    showModalBottomSheet(
      context: context,
      isScrollControlled: true,
      backgroundColor: AppColors.white,
      shape: const RoundedRectangleBorder(
        borderRadius: BorderRadius.vertical(top: Radius.circular(24)),
      ),
      builder: (ctx) => SafeArea(
        child: SingleChildScrollView(
          padding: const EdgeInsets.fromLTRB(20, 14, 20, 20),
          child: Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              Container(
                width: 38,
                height: 4,
                decoration: BoxDecoration(
                  color: AppColors.softBorder,
                  borderRadius: BorderRadius.circular(10),
                ),
              ),
              const SizedBox(height: 14),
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
              const SizedBox(height: 14),
              BoutiqueDropdown(
                label: 'Preview Role',
                value: store.currentRole.name,
                options: SeedData.roles.map((r) => r.name).toList(),
                icon: Icons.verified_user_outlined,
                onChanged: (name) {
                  final role = SeedData.roles.firstWhere((r) => r.name == name);
                  store.switchRolePreview(role.id);
                },
              ),
              const SizedBox(height: 14),
              SizedBox(
                width: double.infinity,
                child: OutlinedButton.icon(
                  onPressed: () {
                    Navigator.pop(ctx);
                    store.logout();
                  },
                  icon: const Icon(Icons.logout_rounded,
                      color: AppColors.errorRed, size: 18),
                  label: const Text('Sign Out',
                      style: TextStyle(
                          color: AppColors.errorRed,
                          fontWeight: FontWeight.w700)),
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    final store = AdminScope.of(context);
    final idx = store.selectedTabIndex;

    const pages = [
      DashboardTab(),
      OrdersTab(),
      CatalogTab(),
      AlertsTab(),
      MoreTab(),
    ];

    return Scaffold(
      appBar: AppBar(
        titleSpacing: 12,
        title: Row(
          children: [
            const BrandCrest(size: 38),
            const SizedBox(width: 10),
            Expanded(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    _titles[idx],
                    maxLines: 1,
                    overflow: TextOverflow.ellipsis,
                  ),
                  Text(
                    store.currentUser.roleLabel,
                    maxLines: 1,
                    overflow: TextOverflow.ellipsis,
                    style: const TextStyle(
                      fontSize: 11,
                      color: AppColors.terracotta,
                      fontWeight: FontWeight.w700,
                    ),
                  ),
                ],
              ),
            ),
          ],
        ),
        actions: [
          IconButton(
            onPressed: () => store.setTab(3),
            icon: Container(
              width: 38,
              height: 38,
              decoration: BoxDecoration(
                color: AppColors.white,
                borderRadius: BorderRadius.circular(12),
                border: Border.all(color: AppColors.softBorder),
              ),
              child: Center(
                child: Badge(
                  isLabelVisible: store.unreadNotificationsCount > 0,
                  label: Text('${store.unreadNotificationsCount}'),
                  backgroundColor: AppColors.terracotta,
                  child: const Icon(Icons.notifications_none_rounded, size: 20),
                ),
              ),
            ),
          ),
          Padding(
            padding: const EdgeInsets.only(right: 12),
            child: InkWell(
              onTap: () => _openQuickAccountSheet(context),
              borderRadius: BorderRadius.circular(12),
              child: Container(
                padding: const EdgeInsets.all(2),
                decoration: BoxDecoration(
                  color: AppColors.white,
                  borderRadius: BorderRadius.circular(12),
                  border: Border.all(color: AppColors.softBorder),
                ),
                child: BoutiqueImage(
                  assetPath: store.currentUser.avatarAsset,
                  width: 32,
                  height: 32,
                  borderRadius: BorderRadius.circular(9),
                ),
              ),
            ),
          ),
        ],
      ),
      body: pages[idx],
      bottomNavigationBar: Container(
        decoration: const BoxDecoration(
          border: Border(top: BorderSide(color: AppColors.cardBorder)),
        ),
        child: NavigationBar(
          selectedIndex: idx,
          height: 68,
          backgroundColor: AppColors.white,
          surfaceTintColor: Colors.transparent,
          indicatorColor: AppColors.warmCream,
          onDestinationSelected: (v) => store.setTab(v),
          destinations: [
            const NavigationDestination(
              icon: Icon(Icons.dashboard_outlined),
              selectedIcon:
                  Icon(Icons.dashboard_rounded, color: AppColors.terracotta),
              label: 'Home',
            ),
            NavigationDestination(
              icon: Badge(
                isLabelVisible: store.pendingOrdersCount > 0,
                label: Text('${store.pendingOrdersCount}'),
                backgroundColor: AppColors.terracotta,
                child: const Icon(Icons.shopping_bag_outlined),
              ),
              selectedIcon: const Icon(Icons.shopping_bag_rounded,
                  color: AppColors.terracotta),
              label: 'Orders',
            ),
            const NavigationDestination(
              icon: Icon(Icons.checkroom_outlined),
              selectedIcon:
                  Icon(Icons.checkroom_rounded, color: AppColors.terracotta),
              label: 'Catalog',
            ),
            NavigationDestination(
              icon: Badge(
                isLabelVisible: store.unreadNotificationsCount > 0,
                label: Text('${store.unreadNotificationsCount}'),
                backgroundColor: AppColors.terracotta,
                child: const Icon(Icons.notifications_outlined),
              ),
              selectedIcon: const Icon(Icons.notifications_rounded,
                  color: AppColors.terracotta),
              label: 'Alerts',
            ),
            const NavigationDestination(
              icon: Icon(Icons.grid_view_outlined),
              selectedIcon:
                  Icon(Icons.grid_view_rounded, color: AppColors.terracotta),
              label: 'More',
            ),
          ],
        ),
      ),
    );
  }
}
