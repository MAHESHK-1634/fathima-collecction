import 'package:flutter/material.dart';
import '../../models/admin_models.dart';
import '../../state/admin_store.dart';
import '../../theme/app_theme.dart';
import '../../widgets/common_widgets.dart';

class CategoriesScreen extends StatefulWidget {
  const CategoriesScreen({super.key});

  @override
  State<CategoriesScreen> createState() => _CategoriesScreenState();
}

class _CategoriesScreenState extends State<CategoriesScreen> {
  String _query = '';
  String _statusFilter = 'All';
  String _sortBy = 'Priority';

  static const _presetImages = [
    'assets/images/prod-purple-saree.jpg',
    'assets/images/prod-yellow-festive.jpg',
    'assets/images/prod-floral-coord.jpg',
    'assets/images/prod-olive-anarkali.jpg',
    'assets/images/prod-terracotta-anarkali.jpg',
    'assets/images/prod-rose-organza-saree.jpg',
    'assets/images/prod-rust-dress.jpg',
    'assets/images/prod-cream-top.jpg',
  ];

  void _openCategorySheet(BuildContext context, {CategoryModel? existing}) {
    final store = AdminScope.of(context);
    final nameCtrl = TextEditingController(text: existing?.name ?? '');
    final slugCtrl = TextEditingController(text: existing?.slug ?? '');
    final subCtrl = TextEditingController(
        text: existing?.subcategories.join(', ') ?? 'Signature Line, Festive');
    final orderCtrl = TextEditingController(
        text: '${existing?.displayOrder ?? (store.categories.length + 1)}');
    String selectedImage = existing?.imageAsset ?? _presetImages.first;
    bool active = existing?.active ?? true;

    showModalBottomSheet(
      context: context,
      isScrollControlled: true,
      backgroundColor: AppColors.white,
      shape: const RoundedRectangleBorder(
        borderRadius: BorderRadius.vertical(top: Radius.circular(24)),
      ),
      builder: (ctx) => StatefulBuilder(
        builder: (ctx, setSheetState) => SafeArea(
          child: SingleChildScrollView(
            padding: EdgeInsets.fromLTRB(
              20,
              14,
              20,
              MediaQuery.of(ctx).viewInsets.bottom + 24,
            ),
            child: Column(
              mainAxisSize: MainAxisSize.min,
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Center(
                  child: Container(
                    width: 38,
                    height: 4,
                    margin: const EdgeInsets.only(bottom: 12),
                    decoration: BoxDecoration(
                      color: AppColors.softBorder,
                      borderRadius: BorderRadius.circular(10),
                    ),
                  ),
                ),
                Text(
                  existing == null ? 'Add Category' : 'Edit ${existing.name}',
                  style: const TextStyle(
                      fontSize: 18, fontWeight: FontWeight.w800),
                ),
                const SizedBox(height: 12),
                const Text('Category Image',
                    style:
                        TextStyle(fontSize: 12, fontWeight: FontWeight.w700)),
                const SizedBox(height: 8),
                SizedBox(
                  height: 76,
                  child: ListView.separated(
                    scrollDirection: Axis.horizontal,
                    itemCount: _presetImages.length,
                    separatorBuilder: (_, __) => const SizedBox(width: 8),
                    itemBuilder: (_, i) {
                      final img = _presetImages[i];
                      final isPicked = selectedImage == img;
                      return GestureDetector(
                        onTap: () => setSheetState(() => selectedImage = img),
                        child: Container(
                          padding: const EdgeInsets.all(2),
                          decoration: BoxDecoration(
                            borderRadius: BorderRadius.circular(14),
                            border: Border.all(
                              color: isPicked
                                  ? AppColors.terracotta
                                  : Colors.transparent,
                              width: 2,
                            ),
                          ),
                          child: BoutiqueImage(
                            assetPath: img,
                            width: 60,
                            height: 72,
                            borderRadius: BorderRadius.circular(11),
                          ),
                        ),
                      );
                    },
                  ),
                ),
                const SizedBox(height: 12),
                TextField(
                  controller: nameCtrl,
                  decoration: const InputDecoration(labelText: 'Category Name *'),
                ),
                const SizedBox(height: 10),
                Row(
                  children: [
                    Expanded(
                      flex: 2,
                      child: TextField(
                        controller: slugCtrl,
                        decoration:
                            const InputDecoration(labelText: 'Slug (optional)'),
                      ),
                    ),
                    const SizedBox(width: 10),
                    Expanded(
                      child: TextField(
                        controller: orderCtrl,
                        keyboardType: TextInputType.number,
                        decoration:
                            const InputDecoration(labelText: 'Priority #'),
                      ),
                    ),
                  ],
                ),
                const SizedBox(height: 10),
                TextField(
                  controller: subCtrl,
                  decoration: const InputDecoration(
                      labelText: 'Subcategories (comma separated)'),
                ),
                SwitchListTile(
                  contentPadding: EdgeInsets.zero,
                  title: const Text('Active on Storefront',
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
                      final name = nameCtrl.text.trim();
                      if (name.isEmpty) return;
                      final slug = slugCtrl.text.trim().isEmpty
                          ? name.toLowerCase().replaceAll(' ', '-')
                          : slugCtrl.text.trim().toLowerCase();
                      final subs = subCtrl.text
                          .split(',')
                          .map((e) => e.trim())
                          .where((e) => e.isNotEmpty)
                          .toList();
                      final priority = int.tryParse(orderCtrl.text.trim()) ??
                          (store.categories.length + 1);

                      if (existing == null) {
                        store.addCategory(CategoryModel(
                          id: 'cat-${DateTime.now().millisecondsSinceEpoch % 1000}',
                          name: name,
                          slug: slug,
                          imageAsset: selectedImage,
                          subcategories: subs,
                          active: active,
                          displayOrder: priority,
                        ));
                      } else {
                        store.updateCategory(existing.copyWith(
                          name: name,
                          slug: slug,
                          imageAsset: selectedImage,
                          subcategories: subs,
                          active: active,
                          displayOrder: priority,
                        ));
                      }
                      Navigator.pop(ctx);
                      showAppSnackBar(
                        context,
                        existing == null
                            ? 'Added category $name'
                            : 'Updated category $name',
                      );
                    },
                    child: const Text('Save Category'),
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
    final q = _query.trim().toLowerCase();

    var filtered = store.categories.where((c) {
      final matchStatus = _statusFilter == 'All'
          ? true
          : _statusFilter == 'Active'
              ? c.active
              : !c.active;
      final matchQ = q.isEmpty ||
          c.name.toLowerCase().contains(q) ||
          c.slug.toLowerCase().contains(q) ||
          c.subcategories.any((s) => s.toLowerCase().contains(q));
      return matchStatus && matchQ;
    }).toList();

    int linkedCount(CategoryModel c) =>
        store.products.where((p) => p.category == c.name).length;

    if (_sortBy == 'Most Products') {
      filtered.sort((a, b) => linkedCount(b).compareTo(linkedCount(a)));
    } else if (_sortBy == 'Name A–Z') {
      filtered.sort((a, b) => a.name.compareTo(b.name));
    } else {
      filtered.sort((a, b) => a.displayOrder.compareTo(b.displayOrder));
    }

    return Scaffold(
      appBar: AppBar(title: Text('Categories (${filtered.length})')),
      floatingActionButton: FloatingActionButton.extended(
        backgroundColor: AppColors.terracotta,
        foregroundColor: Colors.white,
        onPressed: () => _openCategorySheet(context),
        icon: const Icon(Icons.add),
        label: const Text('Add Category'),
      ),
      body: Column(
        children: [
          Padding(
            padding: const EdgeInsets.fromLTRB(16, 12, 16, 8),
            child: Column(
              children: [
                TextField(
                  onChanged: (v) => setState(() => _query = v),
                  decoration: const InputDecoration(
                    hintText: 'Search category, slug, or subcategory...',
                    prefixIcon: Icon(Icons.search),
                  ),
                ),
                const SizedBox(height: 10),
                Row(
                  children: [
                    Expanded(
                      child: BoutiqueDropdown(
                        label: 'Status',
                        value: _statusFilter,
                        options: const ['All', 'Active', 'Inactive'],
                        onChanged: (v) => setState(() => _statusFilter = v),
                      ),
                    ),
                    const SizedBox(width: 10),
                    Expanded(
                      child: BoutiqueDropdown(
                        label: 'Sort By',
                        value: _sortBy,
                        options: const ['Priority', 'Most Products', 'Name A–Z'],
                        onChanged: (v) => setState(() => _sortBy = v),
                      ),
                    ),
                  ],
                ),
              ],
            ),
          ),
          Expanded(
            child: filtered.isEmpty
                ? const Center(
                    child: Text('No matching categories.',
                        style: TextStyle(color: AppColors.mutedText)),
                  )
                : ListView.separated(
                    padding: const EdgeInsets.fromLTRB(16, 4, 16, 100),
                    itemCount: filtered.length,
                    separatorBuilder: (_, __) => const SizedBox(height: 10),
                    itemBuilder: (_, i) {
                      final c = filtered[i];
                      final count = linkedCount(c);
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
                              crossAxisAlignment: CrossAxisAlignment.start,
                              children: [
                                BoutiqueImage(
                                  assetPath: c.imageAsset,
                                  width: 58,
                                  height: 70,
                                  borderRadius: BorderRadius.circular(12),
                                ),
                                const SizedBox(width: 12),
                                Expanded(
                                  child: Column(
                                    crossAxisAlignment:
                                        CrossAxisAlignment.start,
                                    children: [
                                      Row(
                                        mainAxisAlignment:
                                            MainAxisAlignment.spaceBetween,
                                        children: [
                                          Expanded(
                                            child: Text(c.name,
                                                style: const TextStyle(
                                                    fontWeight: FontWeight.w700,
                                                    fontSize: 15)),
                                          ),
                                          StatusBadge(
                                              label: c.active
                                                  ? 'Active'
                                                  : 'Inactive'),
                                        ],
                                      ),
                                      const SizedBox(height: 3),
                                      Text(
                                        '$count products linked • Priority #${c.displayOrder}',
                                        style: const TextStyle(
                                            fontSize: 11.5,
                                            color: AppColors.deepBrown,
                                            fontWeight: FontWeight.w600),
                                      ),
                                      const SizedBox(height: 6),
                                      Wrap(
                                        spacing: 6,
                                        runSpacing: 6,
                                        children: c.subcategories
                                            .map((sub) => Container(
                                                  padding:
                                                      const EdgeInsets.symmetric(
                                                          horizontal: 8,
                                                          vertical: 3),
                                                  decoration: BoxDecoration(
                                                    color: AppColors.warmCream,
                                                    borderRadius:
                                                        BorderRadius.circular(
                                                            20),
                                                  ),
                                                  child: Text(sub,
                                                      style: const TextStyle(
                                                          fontSize: 10.5,
                                                          color: AppColors
                                                              .deepBrown,
                                                          fontWeight:
                                                              FontWeight.w600)),
                                                ))
                                            .toList(),
                                      ),
                                    ],
                                  ),
                                ),
                              ],
                            ),
                            const Divider(height: 18),
                            Row(
                              mainAxisAlignment: MainAxisAlignment.spaceBetween,
                              children: [
                                Row(
                                  children: [
                                    IconButton(
                                      visualDensity: VisualDensity.compact,
                                      onPressed: () =>
                                          store.reorderCategory(c.id, -1),
                                      icon: const Icon(Icons.arrow_upward,
                                          size: 18),
                                    ),
                                    IconButton(
                                      visualDensity: VisualDensity.compact,
                                      onPressed: () =>
                                          store.reorderCategory(c.id, 1),
                                      icon: const Icon(Icons.arrow_downward,
                                          size: 18),
                                    ),
                                  ],
                                ),
                                Row(
                                  children: [
                                    TextButton.icon(
                                      onPressed: () => _openCategorySheet(
                                          context,
                                          existing: c),
                                      icon: const Icon(Icons.edit_outlined,
                                          size: 16),
                                      label: const Text('Edit'),
                                    ),
                                    IconButton(
                                      onPressed: () {
                                        store.deleteCategory(c.id);
                                        showAppSnackBar(
                                            context, 'Deleted ${c.name}');
                                      },
                                      icon: const Icon(Icons.delete_outline,
                                          color: AppColors.errorRed, size: 20),
                                    ),
                                  ],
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
    );
  }
}
