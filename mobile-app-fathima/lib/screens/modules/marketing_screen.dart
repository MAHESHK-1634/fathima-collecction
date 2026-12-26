import 'package:flutter/material.dart';
import '../../models/admin_models.dart';
import '../../state/admin_store.dart';
import '../../theme/app_theme.dart';
import '../../widgets/common_widgets.dart';
import '../catalog/add_edit_product_screen.dart';
import 'customers_screen.dart';

class MarketingScreen extends StatefulWidget {
  final int initialTab;
  const MarketingScreen({super.key, this.initialTab = 0});

  @override
  State<MarketingScreen> createState() => _MarketingScreenState();
}

class _MarketingScreenState extends State<MarketingScreen>
    with SingleTickerProviderStateMixin {
  late TabController _tabCtrl;

  // Reviews filters
  String _revQuery = '';
  String _revStatus = 'All';
  String _revProduct = 'All';
  String _revRating = 'All';

  static const _heroImages = [
    'assets/images/hero-festive.jpg',
    'assets/images/hero-silk-saree.jpg',
    'assets/images/hero-bridal-ethnic.jpg',
  ];

  @override
  void initState() {
    super.initState();
    _tabCtrl = TabController(
      length: 2,
      vsync: this,
      initialIndex: widget.initialTab.clamp(0, 1),
    );
    _tabCtrl.addListener(() => setState(() {}));
  }

  @override
  void dispose() {
    _tabCtrl.dispose();
    super.dispose();
  }

  void _openBannerSheet(BuildContext context, {BannerModel? existing}) {
    final eyebrowCtrl =
        TextEditingController(text: existing?.eyebrow ?? 'NEW SEASON');
    final titleCtrl = TextEditingController(text: existing?.title ?? '');
    final subCtrl = TextEditingController(text: existing?.subtitle ?? '');
    String pickedImage = existing?.imageAsset ?? _heroImages.first;
    bool active = existing?.active ?? true;

    showModalBottomSheet(
      context: context,
      isScrollControlled: true,
      backgroundColor: AppColors.white,
      shape: const RoundedRectangleBorder(
        borderRadius: BorderRadius.vertical(top: Radius.circular(24)),
      ),
      builder: (ctx) => StatefulBuilder(
        builder: (ctx, setSheetState) => Padding(
          padding: EdgeInsets.fromLTRB(
            20,
            20,
            20,
            MediaQuery.of(ctx).viewInsets.bottom + 24,
          ),
          child: SingleChildScrollView(
            child: Column(
              mainAxisSize: MainAxisSize.min,
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  existing == null ? 'Add Banner Slide' : 'Edit Hero Banner',
                  style: const TextStyle(
                      fontSize: 17, fontWeight: FontWeight.w800),
                ),
                const SizedBox(height: 12),
                const Text('Banner Image',
                    style:
                        TextStyle(fontSize: 12, fontWeight: FontWeight.w700)),
                const SizedBox(height: 8),
                SizedBox(
                  height: 82,
                  child: ListView.separated(
                    scrollDirection: Axis.horizontal,
                    itemCount: _heroImages.length,
                    separatorBuilder: (_, __) => const SizedBox(width: 8),
                    itemBuilder: (_, i) {
                      final img = _heroImages[i];
                      final isSel = pickedImage == img;
                      return GestureDetector(
                        onTap: () => setSheetState(() => pickedImage = img),
                        child: Container(
                          padding: const EdgeInsets.all(2),
                          decoration: BoxDecoration(
                            borderRadius: BorderRadius.circular(12),
                            border: Border.all(
                              color: isSel
                                  ? AppColors.terracotta
                                  : Colors.transparent,
                              width: 2,
                            ),
                          ),
                          child: BoutiqueImage(
                            assetPath: img,
                            width: 120,
                            height: 76,
                            borderRadius: BorderRadius.circular(10),
                          ),
                        ),
                      );
                    },
                  ),
                ),
                const SizedBox(height: 12),
                TextField(
                  controller: eyebrowCtrl,
                  decoration: const InputDecoration(labelText: 'Eyebrow'),
                ),
                const SizedBox(height: 10),
                TextField(
                  controller: titleCtrl,
                  decoration: const InputDecoration(labelText: 'Heading *'),
                ),
                const SizedBox(height: 10),
                TextField(
                  controller: subCtrl,
                  maxLines: 2,
                  decoration: const InputDecoration(labelText: 'Subtitle'),
                ),
                SwitchListTile(
                  contentPadding: EdgeInsets.zero,
                  title: const Text('Active on Homepage Slider',
                      style: TextStyle(fontSize: 13.5, fontWeight: FontWeight.w600)),
                  activeThumbColor: AppColors.terracotta,
                  value: active,
                  onChanged: (v) => setSheetState(() => active = v),
                ),
                const SizedBox(height: 10),
                SizedBox(
                  width: double.infinity,
                  child: ElevatedButton(
                    onPressed: () {
                      final heading = titleCtrl.text.trim();
                      if (heading.isEmpty) return;
                      final store = AdminScope.of(context);
                      if (existing == null) {
                        store.saveBanner(
                          BannerModel(
                            id: 'bnr-${DateTime.now().millisecondsSinceEpoch % 1000}',
                            eyebrow: eyebrowCtrl.text.trim(),
                            title: heading,
                            subtitle: subCtrl.text.trim(),
                            ctaText: 'Explore Collection',
                            imageAsset: pickedImage,
                            active: active,
                          ),
                          isNew: true,
                        );
                      } else {
                        store.saveBanner(
                          existing.copyWith(
                            eyebrow: eyebrowCtrl.text.trim(),
                            title: heading,
                            subtitle: subCtrl.text.trim(),
                            imageAsset: pickedImage,
                            active: active,
                          ),
                        );
                      }
                      Navigator.pop(ctx);
                      showAppSnackBar(
                        context,
                        existing == null
                            ? 'Added banner slide'
                            : 'Updated banner slide',
                      );
                    },
                    child: const Text('Save Banner'),
                  ),
                ),
              ],
            ),
          ),
        ),
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    final store = AdminScope.of(context);

    final reviewedProducts = <String>{
      'All',
      ...store.reviews.map((r) => r.productName),
    }.toList();

    final rq = _revQuery.trim().toLowerCase();
    final filteredReviews = store.reviews.where((rv) {
      final matchSt = _revStatus == 'All' || rv.status == _revStatus;
      final matchProd =
          _revProduct == 'All' || rv.productName == _revProduct;
      final matchRating = _revRating == 'All'
          ? true
          : _revRating == '5★'
              ? rv.rating == 5
              : _revRating == '4★'
                  ? rv.rating == 4
                  : rv.rating <= 3;
      final matchQ = rq.isEmpty ||
          rv.customerName.toLowerCase().contains(rq) ||
          rv.productName.toLowerCase().contains(rq) ||
          rv.title.toLowerCase().contains(rq) ||
          rv.comment.toLowerCase().contains(rq);
      return matchSt && matchProd && matchRating && matchQ;
    }).toList();

    return Scaffold(
      appBar: AppBar(
        title: const Text('Storefront & Reviews'),
        bottom: TabBar(
          controller: _tabCtrl,
          labelColor: AppColors.terracotta,
          indicatorColor: AppColors.terracotta,
          tabs: const [
            Tab(text: 'Banners'),
            Tab(text: 'Reviews'),
          ],
        ),
      ),
      floatingActionButton: _tabCtrl.index == 1
          ? null
          : FloatingActionButton(
              backgroundColor: AppColors.terracotta,
              foregroundColor: Colors.white,
              onPressed: () => _openBannerSheet(context),
              child: const Icon(Icons.add),
            ),
      body: TabBarView(
        controller: _tabCtrl,
        children: [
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
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Row(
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
                                onChanged: (_) =>
                                    store.toggleBannerActive(b.id),
                              ),
                            ],
                          ),
                          const Divider(height: 16),
                          Row(
                            mainAxisAlignment: MainAxisAlignment.end,
                            children: [
                              TextButton.icon(
                                onPressed: () =>
                                    _openBannerSheet(context, existing: b),
                                icon: const Icon(Icons.edit_outlined, size: 16),
                                label: const Text('Edit Image & Text'),
                              ),
                              if (store.banners.length > 1)
                                IconButton(
                                  onPressed: () => store.deleteBanner(b.id),
                                  icon: const Icon(Icons.delete_outline,
                                      color: AppColors.errorRed, size: 20),
                                ),
                            ],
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
          Column(
            children: [
              Padding(
                padding: const EdgeInsets.fromLTRB(16, 12, 16, 6),
                child: Column(
                  children: [
                    TextField(
                      onChanged: (v) => setState(() => _revQuery = v),
                      decoration: const InputDecoration(
                        hintText: 'Search customer, product, review...',
                        prefixIcon: Icon(Icons.search),
                        isDense: true,
                      ),
                    ),
                    const SizedBox(height: 8),
                    Row(
                      children: [
                        Expanded(
                          child: BoutiqueDropdown(
                            label: 'Product',
                            value: reviewedProducts.contains(_revProduct)
                                ? _revProduct
                                : 'All',
                            options: reviewedProducts,
                            onChanged: (v) => setState(() => _revProduct = v),
                          ),
                        ),
                        const SizedBox(width: 8),
                        Expanded(
                          child: BoutiqueDropdown(
                            label: 'Rating',
                            value: _revRating,
                            options: const ['All', '5★', '4★', '≤3★'],
                            onChanged: (v) => setState(() => _revRating = v),
                          ),
                        ),
                      ],
                    ),
                  ],
                ),
              ),
              HorizontalChipBar(
                items: const ['All', 'Approved', 'Pending', 'Rejected'],
                selected: _revStatus,
                onSelected: (st) => setState(() => _revStatus = st),
              ),
              Expanded(
                child: filteredReviews.isEmpty
                    ? const Center(
                        child: Text('No matching reviews found.',
                            style: TextStyle(color: AppColors.mutedText)),
                      )
                    : ListView.separated(
                        padding: const EdgeInsets.fromLTRB(16, 6, 16, 24),
                        itemCount: filteredReviews.length,
                        separatorBuilder: (_, __) => const SizedBox(height: 10),
                        itemBuilder: (_, i) {
                          final rv = filteredReviews[i];
                          final linkedProduct = store.products
                              .where((p) =>
                                  p.id == rv.productId ||
                                  p.name == rv.productName)
                              .firstOrNull;
                          final linkedCustomer = store.customers
                              .where((c) =>
                                  c.name.toLowerCase() ==
                                  rv.customerName.toLowerCase())
                              .firstOrNull;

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
                                  mainAxisAlignment:
                                      MainAxisAlignment.spaceBetween,
                                  children: [
                                    Expanded(
                                      child: Text(rv.productName,
                                          maxLines: 1,
                                          overflow: TextOverflow.ellipsis,
                                          style: const TextStyle(
                                              fontWeight: FontWeight.w700,
                                              fontSize: 13)),
                                    ),
                                    const SizedBox(width: 8),
                                    StatusBadge(label: rv.status),
                                  ],
                                ),
                                const SizedBox(height: 4),
                                Text(
                                    '${rv.customerName} • ${'★' * rv.rating} • ${rv.date}',
                                    style: const TextStyle(
                                        fontSize: 11.5,
                                        color: AppColors.festiveGold,
                                        fontWeight: FontWeight.w700)),
                                const SizedBox(height: 6),
                                Text(rv.title,
                                    style: const TextStyle(
                                        fontWeight: FontWeight.w600,
                                        fontSize: 13)),
                                Text(rv.comment,
                                    style: const TextStyle(
                                        fontSize: 12,
                                        color: AppColors.mutedText)),
                                const SizedBox(height: 10),
                                Wrap(
                                  spacing: 8,
                                  runSpacing: 6,
                                  children: [
                                    if (linkedProduct != null)
                                      OutlinedButton.icon(
                                        style: OutlinedButton.styleFrom(
                                            minimumSize: const Size(86, 34)),
                                        onPressed: () => Navigator.push(
                                          context,
                                          MaterialPageRoute(
                                            builder: (_) =>
                                                AddEditProductScreen(
                                                    existing: linkedProduct),
                                          ),
                                        ),
                                        icon: const Icon(
                                            Icons.checkroom_outlined,
                                            size: 14),
                                        label: const Text('Product',
                                            style: TextStyle(fontSize: 11.5)),
                                      ),
                                    if (linkedCustomer != null)
                                      OutlinedButton.icon(
                                        style: OutlinedButton.styleFrom(
                                            minimumSize: const Size(92, 34)),
                                        onPressed: () => Navigator.push(
                                          context,
                                          MaterialPageRoute(
                                            builder: (_) =>
                                                CustomerDetailScreen(
                                                    customerId:
                                                        linkedCustomer.id),
                                          ),
                                        ),
                                        icon: const Icon(Icons.person_outline,
                                            size: 14),
                                        label: const Text('Customer',
                                            style: TextStyle(fontSize: 11.5)),
                                      ),
                                    if (rv.status != 'Approved')
                                      ElevatedButton(
                                        style: ElevatedButton.styleFrom(
                                          backgroundColor:
                                              AppColors.successGreen,
                                          minimumSize: const Size(82, 34),
                                        ),
                                        onPressed: () {
                                          store.updateReviewStatus(
                                              rv.id, 'Approved');
                                          showAppSnackBar(
                                              context, 'Review approved');
                                        },
                                        child: const Text('Approve',
                                            style: TextStyle(fontSize: 12)),
                                      ),
                                    if (rv.status != 'Rejected')
                                      OutlinedButton(
                                        style: OutlinedButton.styleFrom(
                                            minimumSize: const Size(74, 34)),
                                        onPressed: () {
                                          store.updateReviewStatus(
                                              rv.id, 'Rejected');
                                          showAppSnackBar(
                                              context, 'Review rejected');
                                        },
                                        child: const Text('Reject',
                                            style: TextStyle(
                                                fontSize: 12,
                                                color: AppColors.errorRed)),
                                      ),
                                  ],
                                ),
                              ],
                            ),
                          );
                        },
                      ),
              ),
            ],
          ),
        ],
      ),
    );
  }
}
