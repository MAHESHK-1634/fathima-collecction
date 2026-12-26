import 'package:flutter/material.dart';
import '../../state/admin_store.dart';
import '../../theme/app_theme.dart';
import '../../widgets/common_widgets.dart';

class SettingsScreen extends StatefulWidget {
  const SettingsScreen({super.key});

  @override
  State<SettingsScreen> createState() => _SettingsScreenState();
}

class _SettingsScreenState extends State<SettingsScreen> {
  late TextEditingController _nameCtrl;
  late TextEditingController _webNameCtrl;
  late TextEditingController _waCtrl;
  late TextEditingController _emailCtrl;
  late TextEditingController _phoneCtrl;
  late TextEditingController _announceCtrl;
  late TextEditingController _addrCtrl;
  late TextEditingController _seoTitleCtrl;
  late TextEditingController _seoDescCtrl;
  String _currency = 'INR (₹)';
  String _timezone = 'Asia/Kolkata (IST)';
  String _language = 'English (Tamil & Malayalam Ready)';
  bool _codEnabled = true;
  bool _onlinePayEnabled = true;
  bool _waAlerts = true;
  bool _lowStockAlerts = true;
  bool _init = false;

  @override
  void didChangeDependencies() {
    super.didChangeDependencies();
    if (!_init) {
      final b = AdminScope.of(context).business;
      _nameCtrl = TextEditingController(text: b.storeName);
      _webNameCtrl = TextEditingController(text: b.websiteName);
      _waCtrl = TextEditingController(text: b.whatsappNumber);
      _emailCtrl = TextEditingController(text: b.supportEmail);
      _phoneCtrl = TextEditingController(text: b.supportPhone);
      _announceCtrl = TextEditingController(text: b.announcementText);
      _addrCtrl = TextEditingController(text: b.storeAddress);
      _seoTitleCtrl = TextEditingController(text: b.seoTitle);
      _seoDescCtrl = TextEditingController(text: b.seoDescription);
      _currency = b.currency;
      _timezone = b.timezone;
      _language = b.language;
      _codEnabled = b.codEnabled;
      _onlinePayEnabled = b.onlinePayEnabled;
      _waAlerts = b.whatsappOrderAlerts;
      _lowStockAlerts = b.lowStockAlerts;
      _init = true;
    }
  }

  @override
  void dispose() {
    _nameCtrl.dispose();
    _webNameCtrl.dispose();
    _waCtrl.dispose();
    _emailCtrl.dispose();
    _phoneCtrl.dispose();
    _announceCtrl.dispose();
    _addrCtrl.dispose();
    _seoTitleCtrl.dispose();
    _seoDescCtrl.dispose();
    super.dispose();
  }

  void _saveSettings() {
    AdminScope.of(context).updateBusinessSettings(
      AdminScope.of(context).business.copyWith(
            storeName: _nameCtrl.text.trim(),
            websiteName: _webNameCtrl.text.trim(),
            whatsappNumber: _waCtrl.text.trim(),
            supportEmail: _emailCtrl.text.trim(),
            supportPhone: _phoneCtrl.text.trim(),
            announcementText: _announceCtrl.text.trim(),
            storeAddress: _addrCtrl.text.trim(),
            currency: _currency,
            timezone: _timezone,
            language: _language,
            seoTitle: _seoTitleCtrl.text.trim(),
            seoDescription: _seoDescCtrl.text.trim(),
            codEnabled: _codEnabled,
            onlinePayEnabled: _onlinePayEnabled,
            whatsappOrderAlerts: _waAlerts,
            lowStockAlerts: _lowStockAlerts,
          ),
    );
    showAppSnackBar(context, 'Website & business settings saved');
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Website & Business Settings')),
      body: ListView(
        padding: const EdgeInsets.fromLTRB(16, 12, 16, 28),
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
                const Text('A. Business Information',
                    style:
                        TextStyle(fontWeight: FontWeight.w700, fontSize: 15)),
                const SizedBox(height: 12),
                TextField(
                  controller: _nameCtrl,
                  decoration: const InputDecoration(labelText: 'Business Name'),
                ),
                const SizedBox(height: 10),
                TextField(
                  controller: _webNameCtrl,
                  decoration:
                      const InputDecoration(labelText: 'Storefront Display Name'),
                ),
                const SizedBox(height: 10),
                TextField(
                  controller: _emailCtrl,
                  decoration:
                      const InputDecoration(labelText: 'Support Email'),
                ),
                const SizedBox(height: 10),
                Row(
                  children: [
                    Expanded(
                      child: TextField(
                        controller: _phoneCtrl,
                        decoration:
                            const InputDecoration(labelText: 'Support Mobile'),
                      ),
                    ),
                    const SizedBox(width: 10),
                    Expanded(
                      child: TextField(
                        controller: _waCtrl,
                        decoration:
                            const InputDecoration(labelText: 'Admin WhatsApp'),
                      ),
                    ),
                  ],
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
            padding: const EdgeInsets.all(16),
            decoration: BoxDecoration(
              color: AppColors.white,
              borderRadius: BorderRadius.circular(18),
              border: Border.all(color: AppColors.cardBorder),
            ),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                const Text('B. Regional & Storefront SEO',
                    style:
                        TextStyle(fontWeight: FontWeight.w700, fontSize: 15)),
                const SizedBox(height: 12),
                Row(
                  children: [
                    Expanded(
                      child: BoutiqueDropdown(
                        label: 'Currency',
                        value: _currency,
                        options: const ['INR (₹)', 'USD (\$)', 'AED (د.إ)'],
                        onChanged: (v) => setState(() => _currency = v),
                      ),
                    ),
                    const SizedBox(width: 10),
                    Expanded(
                      child: BoutiqueDropdown(
                        label: 'Timezone',
                        value: _timezone,
                        options: const [
                          'Asia/Kolkata (IST)',
                          'Asia/Dubai (GST)',
                          'UTC',
                        ],
                        onChanged: (v) => setState(() => _timezone = v),
                      ),
                    ),
                  ],
                ),
                const SizedBox(height: 10),
                BoutiqueDropdown(
                  label: 'Language',
                  value: _language,
                  options: const [
                    'English',
                    'English (Tamil & Malayalam Ready)',
                    'English & Hindi',
                  ],
                  onChanged: (v) => setState(() => _language = v),
                ),
                const SizedBox(height: 10),
                TextField(
                  controller: _announceCtrl,
                  onChanged: (_) => setState(() {}),
                  maxLines: 2,
                  decoration:
                      const InputDecoration(labelText: 'Announcement Bar Copy'),
                ),
                const SizedBox(height: 10),
                TextField(
                  controller: _seoTitleCtrl,
                  onChanged: (_) => setState(() {}),
                  decoration:
                      const InputDecoration(labelText: 'Default SEO Title'),
                ),
                const SizedBox(height: 10),
                TextField(
                  controller: _seoDescCtrl,
                  onChanged: (_) => setState(() {}),
                  maxLines: 2,
                  decoration: const InputDecoration(
                      labelText: 'Default Meta Description'),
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
                  title: const Text('Enable Cash on Delivery (COD)'),
                  activeThumbColor: AppColors.terracotta,
                  value: _codEnabled,
                  onChanged: (v) => setState(() => _codEnabled = v),
                ),
                SwitchListTile(
                  title: const Text('Enable Online Payments'),
                  activeThumbColor: AppColors.terracotta,
                  value: _onlinePayEnabled,
                  onChanged: (v) => setState(() => _onlinePayEnabled = v),
                ),
                SwitchListTile(
                  title: const Text('WhatsApp Alert on New Orders'),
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
          const SizedBox(height: 12),
          // Live Preview Card
          Container(
            padding: const EdgeInsets.all(14),
            decoration: BoxDecoration(
              color: AppColors.warmCream,
              borderRadius: BorderRadius.circular(18),
              border: Border.all(color: AppColors.softBorder),
            ),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                const Text('Storefront Live Preview',
                    style:
                        TextStyle(fontWeight: FontWeight.w800, fontSize: 13.5)),
                const SizedBox(height: 8),
                Container(
                  width: double.infinity,
                  padding:
                      const EdgeInsets.symmetric(horizontal: 12, vertical: 8),
                  decoration: BoxDecoration(
                    color: AppColors.charcoal,
                    borderRadius: BorderRadius.circular(10),
                  ),
                  child: Text(
                    _announceCtrl.text.trim(),
                    textAlign: TextAlign.center,
                    style: const TextStyle(
                        color: AppColors.warmCream, fontSize: 11),
                  ),
                ),
                const SizedBox(height: 10),
                Text(
                  _seoTitleCtrl.text.trim(),
                  style: const TextStyle(
                      fontWeight: FontWeight.w700,
                      color: Color(0xFF1A0DAB),
                      fontSize: 12.5),
                ),
                Text(
                  _seoDescCtrl.text.trim(),
                  maxLines: 2,
                  overflow: TextOverflow.ellipsis,
                  style: const TextStyle(
                      fontSize: 11.5, color: AppColors.deepBrown),
                ),
              ],
            ),
          ),
          const SizedBox(height: 14),
          SizedBox(
            width: double.infinity,
            child: ElevatedButton(
              onPressed: _saveSettings,
              child: const Text('Save Settings'),
            ),
          ),
        ],
      ),
    );
  }
}
