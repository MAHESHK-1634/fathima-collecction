import 'package:flutter/material.dart';
import '../../state/admin_store.dart';
import '../../theme/app_theme.dart';
import '../tabs/alerts_tab.dart';
import '../tabs/catalog_tab.dart';
import '../tabs/dashboard_tab.dart';
import '../tabs/more_tab.dart';
import '../tabs/orders_tab.dart';

class AdminShell extends StatelessWidget {
  const AdminShell({super.key});

  static const _titles = [
    'Fathima Admin',
    'Orders & Sales',
    'Catalog & Stock',
    'Alerts',
    'All Modules',
  ];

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
        titleSpacing: 16,
        title: Row(
          children: [
            Container(
              width: 34,
              height: 34,
              decoration: BoxDecoration(
                color: AppColors.terracotta,
                borderRadius: BorderRadius.circular(10),
              ),
              child: const Center(
                child: Text(
                  'FL',
                  style: TextStyle(
                    color: Colors.white,
                    fontWeight: FontWeight.w800,
                    fontSize: 13,
                  ),
                ),
              ),
            ),
            const SizedBox(width: 10),
            Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(_titles[idx]),
                Text(
                  '${store.currentUser.roleLabel} • Demo',
                  style: const TextStyle(
                    fontSize: 11,
                    color: AppColors.terracotta,
                    fontWeight: FontWeight.w600,
                  ),
                ),
              ],
            ),
          ],
        ),
        actions: [
          IconButton(
            onPressed: () => store.setTab(3),
            icon: Badge(
              isLabelVisible: store.unreadNotificationsCount > 0,
              label: Text('${store.unreadNotificationsCount}'),
              backgroundColor: AppColors.terracotta,
              child: const Icon(Icons.notifications_none_rounded),
            ),
          ),
          const SizedBox(width: 6),
        ],
      ),
      body: pages[idx],
      bottomNavigationBar: NavigationBar(
        selectedIndex: idx,
        backgroundColor: AppColors.white,
        indicatorColor: AppColors.softPeach,
        onDestinationSelected: (v) => store.setTab(v),
        destinations: [
          const NavigationDestination(
            icon: Icon(Icons.dashboard_outlined),
            selectedIcon: Icon(Icons.dashboard_rounded, color: AppColors.terracotta),
            label: 'Home',
          ),
          NavigationDestination(
            icon: Badge(
              isLabelVisible: store.pendingOrdersCount > 0,
              label: Text('${store.pendingOrdersCount}'),
              backgroundColor: AppColors.terracotta,
              child: const Icon(Icons.shopping_bag_outlined),
            ),
            selectedIcon:
                const Icon(Icons.shopping_bag_rounded, color: AppColors.terracotta),
            label: 'Orders',
          ),
          const NavigationDestination(
            icon: Icon(Icons.checkroom_outlined),
            selectedIcon: Icon(Icons.checkroom_rounded, color: AppColors.terracotta),
            label: 'Catalog',
          ),
          NavigationDestination(
            icon: Badge(
              isLabelVisible: store.unreadNotificationsCount > 0,
              label: Text('${store.unreadNotificationsCount}'),
              backgroundColor: AppColors.terracotta,
              child: const Icon(Icons.notifications_outlined),
            ),
            selectedIcon:
                const Icon(Icons.notifications_rounded, color: AppColors.terracotta),
            label: 'Alerts',
          ),
          const NavigationDestination(
            icon: Icon(Icons.grid_view_outlined),
            selectedIcon: Icon(Icons.grid_view_rounded, color: AppColors.terracotta),
            label: 'More',
          ),
        ],
      ),
    );
  }
}
