import 'package:flutter/material.dart';
import '../../models/admin_models.dart';
import '../../state/admin_store.dart';
import '../../theme/app_theme.dart';
import '../../widgets/common_widgets.dart';

class ShippingScreen extends StatefulWidget {
  const ShippingScreen({super.key});

  @override
  State<ShippingScreen> createState() => _ShippingScreenState();
}

class _ShippingScreenState extends State<ShippingScreen> {
  late TextEditingController _baseCtrl;
  late TextEditingController _freeCtrl;
  late TextEditingController _codFeeCtrl;
  late TextEditingController _etaCtrl;
  late List<ShippingZoneModel> _zones;
  bool _codEnabled = true;
  int _simCart = 750;
  String _simZoneId = '';
  bool _init = false;

  @override
  void didChangeDependencies() {
    super.didChangeDependencies();
    if (!_init) {
      final s = AdminScope.of(context).shipping;
      _baseCtrl = TextEditingController(text: '${s.baseCharge}');
      _freeCtrl = TextEditingController(text: '${s.freeShippingThreshold}');
      _codFeeCtrl = TextEditingController(text: '${s.codFee}');
      _etaCtrl = TextEditingController(text: s.standardEta);
      _codEnabled = s.codEnabled;
      _zones = List.of(s.zones);
      _simZoneId = _zones.isNotEmpty ? _zones.first.id : '';
      _init = true;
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

  void _openEditZoneSheet({ShippingZoneModel? existing, int? index}) {
    final nameCtrl = TextEditingController(text: existing?.name ?? '');
    final feeCtrl = TextEditingController(text: '${existing?.fee ?? 79}');
    final daysCtrl = TextEditingController(text: existing?.days ?? '3–5 days');

    showModalBottomSheet(
      context: context,
      isScrollControlled: true,
      backgroundColor: AppColors.white,
      shape: const RoundedRectangleBorder(
        borderRadius: BorderRadius.vertical(top: Radius.circular(24)),
      ),
      builder: (ctx) => SafeArea(
        child: SingleChildScrollView(
          padding: EdgeInsets.fromLTRB(
              20, 20, 20, MediaQuery.of(ctx).viewInsets.bottom + 24),
          child: Column(
            mainAxisSize: MainAxisSize.min,
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
            Text(
              existing == null ? 'Add Regional Zone' : 'Edit Shipping Zone',
              style: const TextStyle(fontSize: 17, fontWeight: FontWeight.w800),
            ),
            const SizedBox(height: 12),
            TextField(
              controller: nameCtrl,
              decoration:
                  const InputDecoration(labelText: 'Zone / Covered States'),
            ),
            const SizedBox(height: 10),
            Row(
              children: [
                Expanded(
                  child: TextField(
                    controller: feeCtrl,
                    keyboardType: TextInputType.number,
                    decoration: const InputDecoration(labelText: 'Fee (₹)'),
                  ),
                ),
                const SizedBox(width: 10),
                Expanded(
                  child: TextField(
                    controller: daysCtrl,
                    decoration:
                        const InputDecoration(labelText: 'Transit Window'),
                  ),
                ),
              ],
            ),
            const SizedBox(height: 14),
            SizedBox(
              width: double.infinity,
              child: ElevatedButton(
                onPressed: () {
                  final name = nameCtrl.text.trim();
                  if (name.isEmpty) return;
                  final fee = int.tryParse(feeCtrl.text.trim()) ?? 79;
                  final days = daysCtrl.text.trim().isEmpty
                      ? '3–5 days'
                      : daysCtrl.text.trim();
                  setState(() {
                    if (index != null) {
                      _zones[index] = _zones[index]
                          .copyWith(name: name, fee: fee, days: days);
                    } else {
                      final newZone = ShippingZoneModel(
                        id: 'z-${DateTime.now().millisecondsSinceEpoch % 1000}',
                        name: name,
                        fee: fee,
                        days: days,
                      );
                      _zones.add(newZone);
                      _simZoneId = newZone.id;
                    }
                  });
                  Navigator.pop(ctx);
                },
                child: const Text('Save Zone'),
              ),
            ),
          ],
        ),
        ),
      ),
    );
  }

  void _saveAll() {
    final store = AdminScope.of(context);
    store.updateShippingSettings(
      store.shipping.copyWith(
        baseCharge: int.tryParse(_baseCtrl.text.trim()) ?? 79,
        freeShippingThreshold: int.tryParse(_freeCtrl.text.trim()) ?? 999,
        codFee: int.tryParse(_codFeeCtrl.text.trim()) ?? 0,
        standardEta: _etaCtrl.text.trim(),
        codEnabled: _codEnabled,
        zones: List.of(_zones),
      ),
    );
    showAppSnackBar(context, 'Shipping configuration saved');
  }

  @override
  Widget build(BuildContext context) {
    final base = int.tryParse(_baseCtrl.text.trim()) ?? 79;
    final freeThresh = int.tryParse(_freeCtrl.text.trim()) ?? 999;
    final activeZone = _zones.firstWhere(
      (z) => z.id == _simZoneId,
      orElse: () => ShippingZoneModel(
          id: 'default', name: 'Standard', fee: base, days: _etaCtrl.text),
    );
    final isFree = freeThresh > 0 && _simCart >= freeThresh;
    final simFee = isFree ? 0 : activeZone.fee;

    return Scaffold(
      appBar: AppBar(title: const Text('Shipping & Delivery Zones')),
      body: ListView(
        padding: const EdgeInsets.fromLTRB(16, 12, 16, 28),
        children: [
          KpiPairRow(
            left: StatKpiCard(
              title: 'Base Rate',
              value: formatInr(base),
              subtitle: 'Default domestic fee',
              icon: Icons.currency_rupee,
            ),
            right: StatKpiCard(
              title: 'Free Above',
              value: formatInr(freeThresh),
              subtitle: 'Threshold subtotal',
              icon: Icons.card_giftcard,
              accent: AppColors.successGreen,
            ),
          ),
          const SizedBox(height: 12),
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
                const Text('Storewide Shipping Rules',
                    style:
                        TextStyle(fontWeight: FontWeight.w700, fontSize: 15)),
                const SizedBox(height: 12),
                Row(
                  children: [
                    Expanded(
                      child: TextField(
                        controller: _baseCtrl,
                        keyboardType: TextInputType.number,
                        onChanged: (_) => setState(() {}),
                        decoration:
                            const InputDecoration(labelText: 'Base Rate (₹)'),
                      ),
                    ),
                    const SizedBox(width: 10),
                    Expanded(
                      child: TextField(
                        controller: _freeCtrl,
                        keyboardType: TextInputType.number,
                        onChanged: (_) => setState(() {}),
                        decoration:
                            const InputDecoration(labelText: 'Free Above (₹)'),
                      ),
                    ),
                  ],
                ),
                const SizedBox(height: 10),
                Row(
                  children: [
                    Expanded(
                      child: TextField(
                        controller: _codFeeCtrl,
                        enabled: _codEnabled,
                        keyboardType: TextInputType.number,
                        decoration: const InputDecoration(
                            labelText: 'COD Handling Fee (₹)'),
                      ),
                    ),
                    const SizedBox(width: 10),
                    Expanded(
                      child: TextField(
                        controller: _etaCtrl,
                        decoration:
                            const InputDecoration(labelText: 'Delivery ETA'),
                      ),
                    ),
                  ],
                ),
                SwitchListTile(
                  contentPadding: EdgeInsets.zero,
                  title: const Text('Enable Cash on Delivery (COD)',
                      style: TextStyle(fontSize: 13.5, fontWeight: FontWeight.w600)),
                  activeThumbColor: AppColors.terracotta,
                  value: _codEnabled,
                  onChanged: (v) => setState(() => _codEnabled = v),
                ),
              ],
            ),
          ),
          const SizedBox(height: 14),
          SectionHeader(
            title: 'Indian Regional Zones (${_zones.length})',
            actionLabel: '+ Add Zone',
            onAction: () => _openEditZoneSheet(),
          ),
          const SizedBox(height: 6),
          ...List.generate(_zones.length, (i) {
            final z = _zones[i];
            return Padding(
              padding: const EdgeInsets.only(bottom: 8),
              child: Container(
                padding: const EdgeInsets.all(14),
                decoration: BoxDecoration(
                  color: AppColors.white,
                  borderRadius: BorderRadius.circular(16),
                  border: Border.all(color: AppColors.cardBorder),
                ),
                child: Row(
                  children: [
                    Expanded(
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Text(z.name,
                              style: const TextStyle(
                                  fontWeight: FontWeight.w700, fontSize: 13.5)),
                          const SizedBox(height: 2),
                          Text(
                            '${formatInr(z.fee)} • Est: ${z.days}',
                            style: const TextStyle(
                                fontSize: 12, color: AppColors.deepBrown),
                          ),
                        ],
                      ),
                    ),
                    IconButton(
                      onPressed: () =>
                          _openEditZoneSheet(existing: z, index: i),
                      icon: const Icon(Icons.edit_outlined,
                          color: AppColors.terracotta, size: 20),
                    ),
                    if (_zones.length > 1)
                      IconButton(
                        onPressed: () => setState(() => _zones.removeAt(i)),
                        icon: const Icon(Icons.delete_outline,
                            color: AppColors.errorRed, size: 20),
                      ),
                  ],
                ),
              ),
            );
          }),
          const SizedBox(height: 12),
          // Checkout Fee Simulator
          Container(
            padding: const EdgeInsets.all(16),
            decoration: BoxDecoration(
              color: AppColors.warmCream,
              borderRadius: BorderRadius.circular(18),
              border: Border.all(color: AppColors.softBorder),
            ),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                const Text('Checkout Fee Simulator',
                    style:
                        TextStyle(fontWeight: FontWeight.w800, fontSize: 14)),
                const SizedBox(height: 8),
                Wrap(
                  spacing: 8,
                  children: [699, 999, 2499]
                      .map((amt) => ChoiceChip(
                            label: Text(formatInr(amt)),
                            selected: _simCart == amt,
                            selectedColor: AppColors.terracotta,
                            labelStyle: TextStyle(
                              color: _simCart == amt
                                  ? Colors.white
                                  : AppColors.charcoal,
                              fontWeight: FontWeight.w600,
                              fontSize: 12,
                            ),
                            onSelected: (_) => setState(() => _simCart = amt),
                          ))
                      .toList(),
                ),
                const SizedBox(height: 10),
                if (_zones.isNotEmpty)
                  BoutiqueDropdown(
                    label: 'Preview Region',
                    value: activeZone.name,
                    options: _zones.map((z) => z.name).toList(),
                    icon: Icons.map_outlined,
                    onChanged: (name) {
                      final z = _zones.firstWhere((item) => item.name == name);
                      setState(() => _simZoneId = z.id);
                    },
                  ),
                const SizedBox(height: 10),
                Row(
                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                  children: [
                    Expanded(
                      child: Text(
                        'Cart ${formatInr(_simCart)}',
                        maxLines: 1,
                        overflow: TextOverflow.ellipsis,
                      ),
                    ),
                    const SizedBox(width: 8),
                    Text(
                      isFree
                          ? 'Shipping: FREE'
                          : 'Shipping: ${formatInr(simFee)}',
                      style: TextStyle(
                        fontWeight: FontWeight.w800,
                        color: isFree
                            ? AppColors.successGreen
                            : AppColors.terracotta,
                      ),
                    ),
                  ],
                ),
              ],
            ),
          ),
          const SizedBox(height: 16),
          SizedBox(
            width: double.infinity,
            child: ElevatedButton.icon(
              onPressed: _saveAll,
              icon: const Icon(Icons.save_outlined),
              label: const Text('Save Shipping Settings'),
            ),
          ),
        ],
      ),
    );
  }
}
