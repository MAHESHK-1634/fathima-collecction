import 'package:flutter/material.dart';
import '../../state/admin_store.dart';
import '../../theme/app_theme.dart';
import '../../widgets/common_widgets.dart';

class FinanceScreen extends StatefulWidget {
  final int initialTab;
  const FinanceScreen({super.key, this.initialTab = 0});

  @override
  State<FinanceScreen> createState() => _FinanceScreenState();
}

class _FinanceScreenState extends State<FinanceScreen> {
  late TextEditingController _baseCtrl;
  late TextEditingController _freeCtrl;
  late TextEditingController _codFeeCtrl;
  late TextEditingController _etaCtrl;
  bool _codEnabled = true;
  bool _initialized = false;

  @override
  void didChangeDependencies() {
    super.didChangeDependencies();
    if (!_initialized) {
      final s = AdminScope.of(context).shipping;
      _baseCtrl = TextEditingController(text: '${s.baseCharge}');
      _freeCtrl = TextEditingController(text: '${s.freeShippingThreshold}');
      _codFeeCtrl = TextEditingController(text: '${s.codFee}');
      _etaCtrl = TextEditingController(text: s.standardEta);
      _codEnabled = s.codEnabled;
      _initialized = true;
    }
  }

  @override
  void dispose() {
    _baseCtrl.dispose();
    _freeCtrl.dispose();
    _codFeeCtrl.dispose();
    _etaCtrl.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final store = AdminScope.of(context);
    final codOrders = store.orders
        .where((o) => o.paymentMethod == 'Cash on Delivery')
        .toList();

    return DefaultTabController(
      length: 3,
      initialIndex: widget.initialTab,
      child: Scaffold(
        appBar: AppBar(
          title: const Text('Payments, COD & Shipping'),
          bottom: const TabBar(
            labelColor: AppColors.terracotta,
            indicatorColor: AppColors.terracotta,
            tabs: [
              Tab(text: 'Payments'),
              Tab(text: 'COD Tracker'),
              Tab(text: 'Shipping'),
            ],
          ),
        ),
        body: TabBarView(
          children: [
            // Payments List
            ListView.separated(
              padding: const EdgeInsets.all(16),
              itemCount: store.orders.length,
              separatorBuilder: (_, __) => const SizedBox(height: 10),
              itemBuilder: (_, i) {
                final o = store.orders[i];
                return Container(
                  padding: const EdgeInsets.all(14),
                  decoration: BoxDecoration(
                    color: AppColors.white,
                    borderRadius: BorderRadius.circular(18),
                    border: Border.all(color: AppColors.cardBorder),
                  ),
                  child: Row(
                    mainAxisAlignment: MainAxisAlignment.spaceBetween,
                    children: [
                      Expanded(
                        child: Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            Text('${o.id} • ${o.customerName}',
                                style: const TextStyle(
                                    fontWeight: FontWeight.w700, fontSize: 13)),
                            const SizedBox(height: 3),
                            Text('${o.paymentMethod} • ${o.date}',
                                style: const TextStyle(
                                    fontSize: 11.5, color: AppColors.mutedText)),
                          ],
                        ),
                      ),
                      Column(
                        crossAxisAlignment: CrossAxisAlignment.end,
                        children: [
                          Text(formatInr(o.total),
                              style: const TextStyle(
                                  fontWeight: FontWeight.w800,
                                  color: AppColors.charcoal)),
                          const SizedBox(height: 4),
                          StatusBadge(label: o.paymentStatus),
                        ],
                      ),
                    ],
                  ),
                );
              },
            ),
            // COD Collection Tracker
            ListView(
              padding: const EdgeInsets.all(16),
              children: [
                Row(
                  children: [
                    Expanded(
                      child: StatKpiCard(
                        title: 'COD Pending',
                        value: formatInr(store.pendingCodAmount),
                        subtitle: 'To collect on delivery',
                        icon: Icons.hourglass_bottom,
                        accent: AppColors.festiveGold,
                      ),
                    ),
                    const SizedBox(width: 10),
                    Expanded(
                      child: StatKpiCard(
                        title: 'COD Collected',
                        value: formatInr(store.collectedCodAmount),
                        subtitle: 'Settled COD orders',
                        icon: Icons.check_circle_outline,
                        accent: AppColors.successGreen,
                      ),
                    ),
                  ],
                ),
                const SizedBox(height: 14),
                ...codOrders.map((o) => Padding(
                      padding: const EdgeInsets.only(bottom: 10),
                      child: Container(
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
                                  Text('${o.id} • ${o.customerName}',
                                      style: const TextStyle(
                                          fontWeight: FontWeight.w700,
                                          fontSize: 13)),
                                  const SizedBox(height: 4),
                                  StatusBadge(label: o.codCollectionStatus),
                                ],
                              ),
                            ),
                            Column(
                              crossAxisAlignment: CrossAxisAlignment.end,
                              children: [
                                Text(formatInr(o.total),
                                    style: const TextStyle(
                                        fontWeight: FontWeight.w800)),
                                if (o.codCollectionStatus ==
                                    'Pending Collection')
                                  TextButton(
                                    onPressed: () {
                                      store.updateCodStatus(o.id, 'Collected');
                                      showAppSnackBar(context,
                                          '${o.id} COD marked collected');
                                    },
                                    child: const Text('Mark Collected'),
                                  ),
                              ],
                            ),
                          ],
                        ),
                      ),
                    )),
              ],
            ),
            // Shipping Rules
            ListView(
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
                    children: [
                      TextField(
                        controller: _baseCtrl,
                        keyboardType: TextInputType.number,
                        decoration: const InputDecoration(
                            labelText: 'Standard Shipping Charge (₹)'),
                      ),
                      const SizedBox(height: 12),
                      TextField(
                        controller: _freeCtrl,
                        keyboardType: TextInputType.number,
                        decoration: const InputDecoration(
                            labelText: 'Free Shipping Threshold (₹)'),
                      ),
                      const SizedBox(height: 12),
                      TextField(
                        controller: _codFeeCtrl,
                        keyboardType: TextInputType.number,
                        decoration:
                            const InputDecoration(labelText: 'COD Extra Fee (₹)'),
                      ),
                      const SizedBox(height: 12),
                      TextField(
                        controller: _etaCtrl,
                        decoration: const InputDecoration(
                            labelText: 'Delivery Estimate Window'),
                      ),
                      const SizedBox(height: 6),
                      SwitchListTile(
                        title: const Text('Enable Cash on Delivery (COD)'),
                        activeThumbColor: AppColors.terracotta,
                        value: _codEnabled,
                        onChanged: (v) => setState(() => _codEnabled = v),
                      ),
                      const SizedBox(height: 12),
                      SizedBox(
                        width: double.infinity,
                        child: ElevatedButton(
                          onPressed: () {
                            store.updateShippingSettings(
                              store.shipping.copyWith(
                                baseCharge:
                                    int.tryParse(_baseCtrl.text.trim()) ?? 99,
                                freeShippingThreshold:
                                    int.tryParse(_freeCtrl.text.trim()) ?? 999,
                                codFee:
                                    int.tryParse(_codFeeCtrl.text.trim()) ?? 0,
                                standardEta: _etaCtrl.text.trim(),
                                codEnabled: _codEnabled,
                              ),
                            );
                            showAppSnackBar(
                                context, 'Shipping configuration saved');
                          },
                          child: const Text('Save Shipping Settings'),
                        ),
                      ),
                    ],
                  ),
                ),
              ],
            ),
          ],
        ),
      ),
    );
  }
}
