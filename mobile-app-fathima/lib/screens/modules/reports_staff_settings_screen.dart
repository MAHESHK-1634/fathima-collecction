import 'package:flutter/material.dart';
import '../../data/seed_data.dart';
import '../../models/admin_models.dart';
import '../../state/admin_store.dart';
import '../../theme/app_theme.dart';
import '../../widgets/common_widgets.dart';

class ReportsScreen extends StatelessWidget {
  const ReportsScreen({super.key});

  @override
  Widget build(BuildContext context) {
    final store = AdminScope.of(context);
    final totalUnits =
        store.products.fold<int>(0, (sum, p) => sum + p.totalStock);
    final stockValue = store.products.fold<int>(
        0, (sum, p) => sum + (p.totalStock * p.sellingPrice));

    return Scaffold(
      appBar: AppBar(title: const Text('Business Reports')),
      body: ListView(
        padding: const EdgeInsets.all(16),
        children: [
          GridView.count(
            crossAxisCount: 2,
            mainAxisSpacing: 10,
            crossAxisSpacing: 10,
            childAspectRatio: 1.38,
            shrinkWrap: true,
            physics: const NeverScrollableScrollPhysics(),
            children: [
              StatKpiCard(
                title: 'Gross Sales',
                value: formatInr(store.totalRevenue),
                subtitle: 'Demo period total',
                icon: Icons.trending_up,
              ),
              StatKpiCard(
                title: 'Avg Order Value',
                value: formatInr(store.orders.isEmpty
                    ? 0
                    : store.totalRevenue / store.orders.length),
                subtitle: '${store.orders.length} sample orders',
                icon: Icons.analytics_outlined,
                accent: AppColors.deepBrown,
              ),
              StatKpiCard(
                title: 'Inventory Units',
                value: '$totalUnits pcs',
                subtitle: '${store.lowStockVariantsCount} low-stock alerts',
                icon: Icons.inventory,
                accent: AppColors.festiveGold,
              ),
              StatKpiCard(
                title: 'Stock Valuation',
                value: formatInr(stockValue),
                subtitle: 'At selling price',
                icon: Icons.account_balance_wallet_outlined,
                accent: AppColors.successGreen,
              ),
            ],
          ),
          const SizedBox(height: 14),
          const SalesMiniChart(series: SeedData.dailySalesSeries),
          const SizedBox(height: 16),
          const SectionHeader(title: 'Recent Stock Movements'),
          const SizedBox(height: 8),
          ...store.stockMovements.map((m) => Padding(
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
                            Text(m.productName,
                                style: const TextStyle(
                                    fontWeight: FontWeight.w700, fontSize: 13)),
                            Text('${m.sku} • ${m.reason} (${m.by})',
                                style: const TextStyle(
                                    fontSize: 11.5, color: AppColors.mutedText)),
                          ],
                        ),
                      ),
                      StatusBadge(
                        label: m.delta >= 0 ? '+${m.delta}' : '${m.delta}',
                      ),
                    ],
                  ),
                ),
              )),
        ],
      ),
    );
  }
}

class StaffRolesScreen extends StatelessWidget {
  const StaffRolesScreen({super.key});

  void _openAddStaff(BuildContext context) {
    final nameCtrl = TextEditingController();
    final emailCtrl = TextEditingController();
    final phoneCtrl = TextEditingController(text: '+91 98400 00000');
    String roleId = 'order_manager';

    showModalBottomSheet(
      context: context,
      isScrollControlled: true,
      backgroundColor: AppColors.white,
      shape: const RoundedRectangleBorder(
        borderRadius: BorderRadius.vertical(top: Radius.circular(24)),
      ),
      builder: (ctx) => Padding(
        padding: EdgeInsets.fromLTRB(
          20,
          20,
          20,
          MediaQuery.of(ctx).viewInsets.bottom + 24,
        ),
        child: Column(
          mainAxisSize: MainAxisSize.min,
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            const Text('Add Staff Member',
                style: TextStyle(fontSize: 17, fontWeight: FontWeight.w700)),
            const SizedBox(height: 12),
            TextField(
              controller: nameCtrl,
              decoration: const InputDecoration(labelText: 'Full Name'),
            ),
            const SizedBox(height: 10),
            TextField(
              controller: emailCtrl,
              decoration: const InputDecoration(labelText: 'Work Email'),
            ),
            const SizedBox(height: 10),
            TextField(
              controller: phoneCtrl,
              decoration: const InputDecoration(labelText: 'Mobile Number'),
            ),
            const SizedBox(height: 10),
            DropdownButtonFormField<String>(
              initialValue: roleId,
              decoration: const InputDecoration(labelText: 'Assign Role'),
              items: SeedData.roles
                  .map((r) => DropdownMenuItem(value: r.id, child: Text(r.name)))
                  .toList(),
              onChanged: (v) {
                if (v != null) roleId = v;
              },
            ),
            const SizedBox(height: 14),
            SizedBox(
              width: double.infinity,
              child: ElevatedButton(
                onPressed: () {
                  if (nameCtrl.text.trim().isEmpty) return;
                  final role = SeedData.roles.firstWhere((r) => r.id == roleId);
                  AdminScope.of(context).addStaffMember(
                    StaffModel(
                      id: 'stf-${DateTime.now().millisecondsSinceEpoch % 1000}',
                      name: nameCtrl.text.trim(),
                      email: emailCtrl.text.trim().isEmpty
                          ? 'staff@fathimaladis.demo'
                          : emailCtrl.text.trim(),
                      phone: phoneCtrl.text.trim(),
                      roleId: role.id,
                      roleName: role.name,
                      joined: 'Today',
                      active: true,
                    ),
                  );
                  Navigator.pop(ctx);
                  showAppSnackBar(context, 'Staff account added (Demo)');
                },
                child: const Text('Save Staff'),
              ),
            ),
          ],
        ),
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    final store = AdminScope.of(context);
    return DefaultTabController(
      length: 2,
      child: Scaffold(
        appBar: AppBar(
          title: const Text('Staff & Roles (RBAC)'),
          bottom: const TabBar(
            labelColor: AppColors.terracotta,
            indicatorColor: AppColors.terracotta,
            tabs: [Tab(text: 'Staff Accounts'), Tab(text: 'Roles')],
          ),
        ),
        floatingActionButton: FloatingActionButton(
          backgroundColor: AppColors.terracotta,
          foregroundColor: Colors.white,
          onPressed: () => _openAddStaff(context),
          child: const Icon(Icons.person_add_alt_1),
        ),
        body: TabBarView(
          children: [
            ListView.separated(
              padding: const EdgeInsets.fromLTRB(16, 12, 16, 80),
              itemCount: store.staff.length,
              separatorBuilder: (_, __) => const SizedBox(height: 10),
              itemBuilder: (_, i) {
                final s = store.staff[i];
                return Container(
                  padding: const EdgeInsets.all(14),
                  decoration: BoxDecoration(
                    color: AppColors.white,
                    borderRadius: BorderRadius.circular(18),
                    border: Border.all(color: AppColors.cardBorder),
                  ),
                  child: Row(
                    children: [
                      Expanded(
                        child: Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            Text(s.name,
                                style: const TextStyle(
                                    fontWeight: FontWeight.w700, fontSize: 14)),
                            Text('${s.roleName} • ${s.phone}',
                                style: const TextStyle(
                                    fontSize: 12, color: AppColors.mutedText)),
                          ],
                        ),
                      ),
                      Switch(
                        value: s.active,
                        activeThumbColor: AppColors.terracotta,
                        onChanged: (_) => store.toggleStaffActive(s.id),
                      ),
                    ],
                  ),
                );
              },
            ),
            ListView.separated(
              padding: const EdgeInsets.all(16),
              itemCount: SeedData.roles.length,
              separatorBuilder: (_, __) => const SizedBox(height: 10),
              itemBuilder: (_, i) {
                final r = SeedData.roles[i];
                return Container(
                  padding: const EdgeInsets.all(14),
                  decoration: BoxDecoration(
                    color: AppColors.white,
                    borderRadius: BorderRadius.circular(18),
                    border: Border.all(color: AppColors.cardBorder),
                  ),
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(r.name,
                          style: const TextStyle(
                              fontWeight: FontWeight.w700, fontSize: 15)),
                      const SizedBox(height: 3),
                      Text(r.description,
                          style: const TextStyle(
                              fontSize: 12, color: AppColors.mutedText)),
                      const SizedBox(height: 8),
                      Wrap(
                        spacing: 6,
                        runSpacing: 6,
                        children: r.modules
                            .map((m) => StatusBadge(label: m))
                            .toList(),
                      ),
                    ],
                  ),
                );
              },
            ),
          ],
        ),
      ),
    );
  }
}

class ActivityLogsScreen extends StatelessWidget {
  const ActivityLogsScreen({super.key});

  @override
  Widget build(BuildContext context) {
    final store = AdminScope.of(context);
    return Scaffold(
      appBar: AppBar(title: const Text('Activity Logs')),
      body: ListView.separated(
        padding: const EdgeInsets.all(16),
        itemCount: store.activityLogs.length,
        separatorBuilder: (_, __) => const SizedBox(height: 10),
        itemBuilder: (_, i) {
          final log = store.activityLogs[i];
          return Container(
            padding: const EdgeInsets.all(14),
            decoration: BoxDecoration(
              color: AppColors.white,
              borderRadius: BorderRadius.circular(16),
              border: Border.all(color: AppColors.cardBorder),
            ),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Row(
                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                  children: [
                    StatusBadge(label: log.module),
                    Text(log.timestamp,
                        style: const TextStyle(
                            fontSize: 11, color: AppColors.mutedText)),
                  ],
                ),
                const SizedBox(height: 6),
                Text(log.action,
                    style: const TextStyle(
                        fontWeight: FontWeight.w600, fontSize: 13)),
                const SizedBox(height: 2),
                Text('By ${log.adminName} • Record: ${log.recordId}',
                    style: const TextStyle(
                        fontSize: 11.5, color: AppColors.deepBrown)),
              ],
            ),
          );
        },
      ),
    );
  }
}

class SettingsScreen extends StatefulWidget {
  const SettingsScreen({super.key});

  @override
  State<SettingsScreen> createState() => _SettingsScreenState();
}

class _SettingsScreenState extends State<SettingsScreen> {
  late TextEditingController _nameCtrl;
  late TextEditingController _waCtrl;
  late TextEditingController _emailCtrl;
  late TextEditingController _announceCtrl;
  late TextEditingController _addrCtrl;
  bool _waAlerts = true;
  bool _lowStockAlerts = true;
  bool _init = false;

  @override
  void didChangeDependencies() {
    super.didChangeDependencies();
    if (!_init) {
      final b = AdminScope.of(context).business;
      _nameCtrl = TextEditingController(text: b.storeName);
      _waCtrl = TextEditingController(text: b.whatsappNumber);
      _emailCtrl = TextEditingController(text: b.supportEmail);
      _announceCtrl = TextEditingController(text: b.announcementText);
      _addrCtrl = TextEditingController(text: b.storeAddress);
      _waAlerts = b.whatsappOrderAlerts;
      _lowStockAlerts = b.lowStockAlerts;
      _init = true;
    }
  }

  @override
  void dispose() {
    _nameCtrl.dispose();
    _waCtrl.dispose();
    _emailCtrl.dispose();
    _announceCtrl.dispose();
    _addrCtrl.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final store = AdminScope.of(context);
    return Scaffold(
      appBar: AppBar(title: const Text('Business & App Settings')),
      body: ListView(
        padding: const EdgeInsets.all(16),
        children: [
          Container(
            padding: const EdgeInsets.all(16),
            decoration: BoxDecoration(
              color: AppColors.white,
              borderRadius: BorderRadius.circular(18),
              border: Border.all(color: AppColors.cardBorder),
            ),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                const Text('Storefront & Contact',
                    style: TextStyle(fontWeight: FontWeight.w700, fontSize: 15)),
                const SizedBox(height: 12),
                TextField(
                  controller: _nameCtrl,
                  decoration: const InputDecoration(labelText: 'Business Name'),
                ),
                const SizedBox(height: 10),
                TextField(
                  controller: _waCtrl,
                  decoration: const InputDecoration(
                      labelText: 'WhatsApp Admin / Support Number'),
                ),
                const SizedBox(height: 10),
                TextField(
                  controller: _emailCtrl,
                  decoration: const InputDecoration(labelText: 'Support Email'),
                ),
                const SizedBox(height: 10),
                TextField(
                  controller: _announceCtrl,
                  maxLines: 2,
                  decoration:
                      const InputDecoration(labelText: 'Website Announcement Bar'),
                ),
                const SizedBox(height: 10),
                TextField(
                  controller: _addrCtrl,
                  maxLines: 2,
                  decoration:
                      const InputDecoration(labelText: 'Boutique Address'),
                ),
              ],
            ),
          ),
          const SizedBox(height: 12),
          Container(
            padding: const EdgeInsets.all(8),
            decoration: BoxDecoration(
              color: AppColors.white,
              borderRadius: BorderRadius.circular(18),
              border: Border.all(color: AppColors.cardBorder),
            ),
            child: Column(
              children: [
                SwitchListTile(
                  title: const Text('WhatsApp Order Alerts (+91 84284 79218)'),
                  activeThumbColor: AppColors.terracotta,
                  value: _waAlerts,
                  onChanged: (v) => setState(() => _waAlerts = v),
                ),
                SwitchListTile(
                  title: const Text('Low-Stock Push Alerts (<= 5 pcs)'),
                  activeThumbColor: AppColors.terracotta,
                  value: _lowStockAlerts,
                  onChanged: (v) => setState(() => _lowStockAlerts = v),
                ),
              ],
            ),
          ),
          const SizedBox(height: 14),
          SizedBox(
            width: double.infinity,
            child: ElevatedButton(
              onPressed: () {
                store.updateBusinessSettings(
                  store.business.copyWith(
                    storeName: _nameCtrl.text.trim(),
                    whatsappNumber: _waCtrl.text.trim(),
                    supportEmail: _emailCtrl.text.trim(),
                    announcementText: _announceCtrl.text.trim(),
                    storeAddress: _addrCtrl.text.trim(),
                    whatsappOrderAlerts: _waAlerts,
                    lowStockAlerts: _lowStockAlerts,
                  ),
                );
                showAppSnackBar(context, 'Business settings saved');
              },
              child: const Text('Save Settings'),
            ),
          ),
        ],
      ),
    );
  }
}
