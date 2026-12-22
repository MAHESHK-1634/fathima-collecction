import 'package:flutter/material.dart';
import '../../models/admin_models.dart';
import '../../state/admin_store.dart';
import '../../theme/app_theme.dart';
import '../../widgets/common_widgets.dart';

class MarketingScreen extends StatelessWidget {
  final int initialTab;
  const MarketingScreen({super.key, this.initialTab = 0});

  void _openAddCoupon(BuildContext context) {
    final codeCtrl = TextEditingController();
    final titleCtrl = TextEditingController();
    final valCtrl = TextEditingController(text: '15');
    final minCtrl = TextEditingController(text: '1999');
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
            const Text('Create Promo Coupon',
                style: TextStyle(fontSize: 17, fontWeight: FontWeight.w700)),
            const SizedBox(height: 12),
            TextField(
              controller: codeCtrl,
              textCapitalization: TextCapitalization.characters,
              decoration:
                  const InputDecoration(labelText: 'Coupon Code (e.g. EID15)'),
            ),
            const SizedBox(height: 10),
            TextField(
              controller: titleCtrl,
              decoration: const InputDecoration(labelText: 'Offer Title'),
            ),
            const SizedBox(height: 10),
            Row(
              children: [
                Expanded(
                  child: TextField(
                    controller: valCtrl,
                    keyboardType: TextInputType.number,
                    decoration:
                        const InputDecoration(labelText: 'Discount %'),
                  ),
                ),
                const SizedBox(width: 10),
                Expanded(
                  child: TextField(
                    controller: minCtrl,
                    keyboardType: TextInputType.number,
                    decoration:
                        const InputDecoration(labelText: 'Min Order ₹'),
                  ),
                ),
              ],
            ),
            const SizedBox(height: 14),
            SizedBox(
              width: double.infinity,
              child: ElevatedButton(
                onPressed: () {
                  final code = codeCtrl.text.trim().toUpperCase();
                  if (code.isEmpty) return;
                  AdminScope.of(context).addCoupon(
                    CouponModel(
                      id: 'cpn-${DateTime.now().millisecondsSinceEpoch % 1000}',
                      code: code,
                      title: titleCtrl.text.trim().isEmpty
                          ? '$code Boutique Offer'
                          : titleCtrl.text.trim(),
                      type: 'Percentage',
                      value: int.tryParse(valCtrl.text.trim()) ?? 15,
                      minOrder: int.tryParse(minCtrl.text.trim()) ?? 1499,
                      maxDiscount: 750,
                      usedCount: 0,
                      expiryDate: '31 May 2027',
                      active: true,
                    ),
                  );
                  Navigator.pop(ctx);
                  showAppSnackBar(context, 'Created coupon $code');
                },
                child: const Text('Save Coupon'),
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
      length: 3,
      initialIndex: initialTab,
      child: Scaffold(
        appBar: AppBar(
          title: const Text('Marketing & Storefront'),
          bottom: const TabBar(
            labelColor: AppColors.terracotta,
            indicatorColor: AppColors.terracotta,
            tabs: [
              Tab(text: 'Coupons'),
              Tab(text: 'Banners'),
              Tab(text: 'Reviews'),
            ],
          ),
        ),
        floatingActionButton: FloatingActionButton(
          backgroundColor: AppColors.terracotta,
          foregroundColor: Colors.white,
          onPressed: () => _openAddCoupon(context),
          child: const Icon(Icons.add),
        ),
        body: TabBarView(
          children: [
            // Coupons Tab
            ListView.separated(
              padding: const EdgeInsets.fromLTRB(16, 12, 16, 80),
              itemCount: store.coupons.length,
              separatorBuilder: (_, __) => const SizedBox(height: 10),
              itemBuilder: (_, i) {
                final c = store.coupons[i];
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
                            Row(
                              children: [
                                Container(
                                  padding: const EdgeInsets.symmetric(
                                      horizontal: 10, vertical: 4),
                                  decoration: BoxDecoration(
                                    color: AppColors.warmCream,
                                    borderRadius: BorderRadius.circular(8),
                                    border: Border.all(
                                        color: AppColors.terracotta),
                                  ),
                                  child: Text(
                                    c.code,
                                    style: const TextStyle(
                                      fontWeight: FontWeight.w800,
                                      color: AppColors.terracotta,
                                      fontSize: 12.5,
                                    ),
                                  ),
                                ),
                                const SizedBox(width: 8),
                                Text('${c.usedCount} uses',
                                    style: const TextStyle(
                                        fontSize: 11.5,
                                        color: AppColors.mutedText)),
                              ],
                            ),
                            const SizedBox(height: 6),
                            Text(c.title,
                                style: const TextStyle(
                                    fontWeight: FontWeight.w600, fontSize: 13)),
                            Text(
                              'Min order ${formatInr(c.minOrder)} • Expires ${c.expiryDate}',
                              style: const TextStyle(
                                  fontSize: 11.5, color: AppColors.mutedText),
                            ),
                          ],
                        ),
                      ),
                      Switch(
                        value: c.active,
                        activeThumbColor: AppColors.terracotta,
                        onChanged: (_) => store.toggleCouponActive(c.id),
                      ),
                    ],
                  ),
                );
              },
            ),
            // Banners Tab
            ListView.separated(
              padding: const EdgeInsets.fromLTRB(16, 12, 16, 80),
              itemCount: store.banners.length,
              separatorBuilder: (_, __) => const SizedBox(height: 12),
              itemBuilder: (_, i) {
                final b = store.banners[i];
                return Container(
                  decoration: BoxDecoration(
                    color: AppColors.white,
                    borderRadius: BorderRadius.circular(18),
                    border: Border.all(color: AppColors.cardBorder),
                  ),
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      BoutiqueImage(
                        assetPath: b.imageAsset,
                        width: double.infinity,
                        height: 130,
                        borderRadius: const BorderRadius.vertical(
                            top: Radius.circular(18)),
                      ),
                      Padding(
                        padding: const EdgeInsets.all(14),
                        child: Row(
                          children: [
                            Expanded(
                              child: Column(
                                crossAxisAlignment: CrossAxisAlignment.start,
                                children: [
                                  Text(b.eyebrow,
                                      style: const TextStyle(
                                          fontSize: 10.5,
                                          fontWeight: FontWeight.w800,
                                          color: AppColors.terracotta)),
                                  Text(b.title,
                                      style: const TextStyle(
                                          fontSize: 16,
                                          fontWeight: FontWeight.w700)),
                                  Text(b.subtitle,
                                      style: const TextStyle(
                                          fontSize: 12,
                                          color: AppColors.mutedText)),
                                ],
                              ),
                            ),
                            Switch(
                              value: b.active,
                              activeThumbColor: AppColors.terracotta,
                              onChanged: (_) => store.toggleBannerActive(b.id),
                            ),
                          ],
                        ),
                      ),
                    ],
                  ),
                );
              },
            ),
            // Reviews Moderation Tab
            ListView.separated(
              padding: const EdgeInsets.fromLTRB(16, 12, 16, 24),
              itemCount: store.reviews.length,
              separatorBuilder: (_, __) => const SizedBox(height: 10),
              itemBuilder: (_, i) {
                final rv = store.reviews[i];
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
                      Row(
                        mainAxisAlignment: MainAxisAlignment.spaceBetween,
                        children: [
                          Expanded(
                            child: Text(rv.productName,
                                maxLines: 1,
                                overflow: TextOverflow.ellipsis,
                                style: const TextStyle(
                                    fontWeight: FontWeight.w700, fontSize: 13)),
                          ),
                          const SizedBox(width: 8),
                          StatusBadge(label: rv.status),
                        ],
                      ),
                      const SizedBox(height: 4),
                      Text('${rv.customerName} • ${'★' * rv.rating} • ${rv.date}',
                          style: const TextStyle(
                              fontSize: 11.5,
                              color: AppColors.festiveGold,
                              fontWeight: FontWeight.w700)),
                      const SizedBox(height: 6),
                      Text(rv.title,
                          style: const TextStyle(
                              fontWeight: FontWeight.w600, fontSize: 13)),
                      Text(rv.comment,
                          style: const TextStyle(
                              fontSize: 12, color: AppColors.mutedText)),
                      const SizedBox(height: 10),
                      Wrap(
                        spacing: 8,
                        children: [
                          if (rv.status != 'Approved')
                            ElevatedButton(
                              style: ElevatedButton.styleFrom(
                                backgroundColor: AppColors.successGreen,
                                minimumSize: const Size(86, 36),
                              ),
                              onPressed: () {
                                store.updateReviewStatus(rv.id, 'Approved');
                                showAppSnackBar(
                                    context, 'Review approved for storefront');
                              },
                              child: const Text('Approve'),
                            ),
                          if (rv.status != 'Rejected')
                            OutlinedButton(
                              style: OutlinedButton.styleFrom(
                                  minimumSize: const Size(80, 36)),
                              onPressed: () {
                                store.updateReviewStatus(rv.id, 'Rejected');
                                showAppSnackBar(context, 'Review rejected');
                              },
                              child: const Text('Reject',
                                  style: TextStyle(color: AppColors.errorRed)),
                            ),
                        ],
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
