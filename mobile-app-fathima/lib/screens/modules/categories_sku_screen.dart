import 'package:flutter/material.dart';
import '../../models/admin_models.dart';
import '../../state/admin_store.dart';
import '../../theme/app_theme.dart';
import '../../widgets/common_widgets.dart';

class CategoriesSkuScreen extends StatefulWidget {
  final int initialTab;
  const CategoriesSkuScreen({super.key, this.initialTab = 0});

  @override
  State<CategoriesSkuScreen> createState() => _CategoriesSkuScreenState();
}

class _CategoriesSkuScreenState extends State<CategoriesSkuScreen> {
  String _skuQuery = '';

  void _openAddCategory(BuildContext context) {
    final nameCtrl = TextEditingController();
    final subCtrl = TextEditingController(text: 'Signature Line, Festive');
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
            const Text('Add Category',
                style: TextStyle(fontSize: 17, fontWeight: FontWeight.w700)),
            const SizedBox(height: 12),
            TextField(
              controller: nameCtrl,
              decoration: const InputDecoration(labelText: 'Category Name'),
            ),
            const SizedBox(height: 12),
            TextField(
              controller: subCtrl,
              decoration: const InputDecoration(
                  labelText: 'Subcategories (comma separated)'),
            ),
            const SizedBox(height: 14),
            SizedBox(
              width: double.infinity,
              child: ElevatedButton(
                onPressed: () {
                  final name = nameCtrl.text.trim();
                  if (name.isEmpty) return;
                  AdminScope.of(context).addCategory(
                    CategoryModel(
                      id: 'cat-${DateTime.now().millisecondsSinceEpoch % 1000}',
                      name: name,
                      slug: name.toLowerCase().replaceAll(' ', '-'),
                      imageAsset: 'assets/images/prod-floral-coord.jpg',
                      subcategories: subCtrl.text
                          .split(',')
                          .map((e) => e.trim())
                          .where((e) => e.isNotEmpty)
                          .toList(),
                      displayOrder: AdminScope.of(context).categories.length + 1,
                    ),
                  );
                  Navigator.pop(ctx);
                  showAppSnackBar(context, 'Added category $name');
                },
                child: const Text('Save Category'),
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
    final skuRows = <(ProductModel, ProductVariant)>[];
    for (final p in store.products) {
      for (final v in p.variants) {
        if (_skuQuery.trim().isEmpty ||
            v.sku.toLowerCase().contains(_skuQuery.trim().toLowerCase()) ||
            p.name.toLowerCase().contains(_skuQuery.trim().toLowerCase())) {
          skuRows.add((p, v));
        }
      }
    }

    return DefaultTabController(
      length: 2,
      initialIndex: widget.initialTab,
      child: Scaffold(
        appBar: AppBar(
          title: const Text('Categories & SKUs'),
          bottom: const TabBar(
            labelColor: AppColors.terracotta,
            indicatorColor: AppColors.terracotta,
            tabs: [
              Tab(text: 'Categories'),
              Tab(text: 'SKU Registry'),
            ],
          ),
        ),
        floatingActionButton: FloatingActionButton(
          backgroundColor: AppColors.terracotta,
          foregroundColor: Colors.white,
          onPressed: () => _openAddCategory(context),
          child: const Icon(Icons.add),
        ),
        body: TabBarView(
          children: [
            // Categories
            ListView.separated(
              padding: const EdgeInsets.fromLTRB(16, 12, 16, 80),
              itemCount: store.categories.length,
              separatorBuilder: (_, __) => const SizedBox(height: 10),
              itemBuilder: (_, i) {
                final c = store.categories[i];
                final count = store.products
                    .where((p) => p.category == c.name)
                    .length;
                return Container(
                  padding: const EdgeInsets.all(14),
                  decoration: BoxDecoration(
                    color: AppColors.white,
                    borderRadius: BorderRadius.circular(18),
                    border: Border.all(color: AppColors.cardBorder),
                  ),
                  child: Row(
                    children: [
                      BoutiqueImage(
                        assetPath: c.imageAsset,
                        width: 54,
                        height: 64,
                        borderRadius: BorderRadius.circular(12),
                      ),
                      const SizedBox(width: 12),
                      Expanded(
                        child: Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            Text('${c.name} ($count products)',
                                style: const TextStyle(
                                    fontWeight: FontWeight.w700, fontSize: 14)),
                            const SizedBox(height: 3),
                            Text(c.subcategories.join(' • '),
                                style: const TextStyle(
                                    fontSize: 12, color: AppColors.mutedText)),
                          ],
                        ),
                      ),
                      Switch(
                        value: c.active,
                        activeThumbColor: AppColors.terracotta,
                        onChanged: (_) => store.toggleCategoryActive(c.id),
                      ),
                    ],
                  ),
                );
              },
            ),
            // SKU Registry
            Column(
              children: [
                Padding(
                  padding: const EdgeInsets.fromLTRB(16, 12, 16, 8),
                  child: TextField(
                    onChanged: (v) => setState(() => _skuQuery = v),
                    decoration: const InputDecoration(
                      hintText: 'Lookup SKU code (e.g. FLC-SAR-001)...',
                      prefixIcon: Icon(Icons.qr_code_scanner),
                    ),
                  ),
                ),
                Expanded(
                  child: ListView.separated(
                    padding: const EdgeInsets.fromLTRB(16, 4, 16, 24),
                    itemCount: skuRows.length,
                    separatorBuilder: (_, __) => const SizedBox(height: 8),
                    itemBuilder: (_, i) {
                      final (p, v) = skuRows[i];
                      return Container(
                        padding: const EdgeInsets.all(14),
                        decoration: BoxDecoration(
                          color: AppColors.white,
                          borderRadius: BorderRadius.circular(16),
                          border: Border.all(color: AppColors.cardBorder),
                        ),
                        child: Row(
                          mainAxisAlignment: MainAxisAlignment.spaceBetween,
                          children: [
                            Expanded(
                              child: Column(
                                crossAxisAlignment: CrossAxisAlignment.start,
                                children: [
                                  Text(v.sku,
                                      style: const TextStyle(
                                          fontWeight: FontWeight.w800,
                                          fontSize: 13,
                                          color: AppColors.deepBrown)),
                                  const SizedBox(height: 2),
                                  Text(
                                    '${p.name} (${v.size}, ${v.colorName})',
                                    maxLines: 1,
                                    overflow: TextOverflow.ellipsis,
                                    style: const TextStyle(
                                        fontSize: 12,
                                        color: AppColors.mutedText),
                                  ),
                                ],
                              ),
                            ),
                            StatusBadge(label: '${v.available} left'),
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
      ),
    );
  }
}
