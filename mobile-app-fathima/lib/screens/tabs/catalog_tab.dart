import 'package:flutter/material.dart';
import '../../models/admin_models.dart';
import '../../state/admin_store.dart';
import '../../theme/app_theme.dart';
import '../../widgets/common_widgets.dart';
import '../catalog/add_edit_product_screen.dart';

class CatalogTab extends StatefulWidget {
  const CatalogTab({super.key});

  @override
  State<CatalogTab> createState() => _CatalogTabState();
}

class _CatalogTabState extends State<CatalogTab> {
  int _mode = 0; // 0 = Products, 1 = Variant Stock
  String _query = '';
  String _stockFilter = 'All';

  void _openStockReasonSheet(
      BuildContext context, ProductModel product, ProductVariant variant, int delta) {
    final reasonCtrl = TextEditingController(
      text: delta > 0 ? 'New boutique batch received' : 'Offline shop sale',
    );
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
            Text(
              'Adjust Stock (${delta > 0 ? '+$delta' : '$delta'})',
              style: const TextStyle(fontSize: 17, fontWeight: FontWeight.w700),
            ),
            const SizedBox(height: 4),
            Text(
              '${product.name} • Size ${variant.size} • ${variant.sku}',
              style: const TextStyle(fontSize: 12, color: AppColors.mutedText),
            ),
            const SizedBox(height: 14),
            TextField(
              controller: reasonCtrl,
              decoration: const InputDecoration(labelText: 'Adjustment Reason'),
            ),
            const SizedBox(height: 14),
            SizedBox(
              width: double.infinity,
              child: ElevatedButton(
                onPressed: () {
                  AdminScope.of(context).adjustVariantStock(
                    productId: product.id,
                    sku: variant.sku,
                    delta: delta,
                    reason: reasonCtrl.text.trim().isEmpty
                        ? 'Manual adjustment'
                        : reasonCtrl.text.trim(),
                  );
                  Navigator.pop(ctx);
                  showAppSnackBar(context, 'Updated stock for ${variant.sku}');
                },
                child: const Text('Confirm Stock Update'),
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
    final q = _query.trim().toLowerCase();

    final products = store.products.where((p) {
      return q.isEmpty ||
          p.name.toLowerCase().contains(q) ||
          p.category.toLowerCase().contains(q) ||
          p.variants.any((v) => v.sku.toLowerCase().contains(q));
    }).toList();

    return Scaffold(
      backgroundColor: AppColors.lightGrey,
      floatingActionButton: FloatingActionButton.extended(
        backgroundColor: AppColors.terracotta,
        foregroundColor: AppColors.white,
        onPressed: () => Navigator.push(
          context,
          MaterialPageRoute(builder: (_) => const AddEditProductScreen()),
        ),
        icon: const Icon(Icons.add),
        label: const Text('Add Product'),
      ),
      body: Column(
        children: [
          // Mode Toggle + Search
          Padding(
            padding: const EdgeInsets.fromLTRB(16, 12, 16, 8),
            child: Column(
              children: [
                SegmentedButton<int>(
                  segments: const [
                    ButtonSegment(
                        value: 0,
                        icon: Icon(Icons.checkroom, size: 17),
                        label: Text('Products')),
                    ButtonSegment(
                        value: 1,
                        icon: Icon(Icons.inventory_2_outlined, size: 17),
                        label: Text('Variant Stock')),
                  ],
                  selected: {_mode},
                  onSelectionChanged: (s) => setState(() => _mode = s.first),
                ),
                const SizedBox(height: 10),
                TextField(
                  onChanged: (v) => setState(() => _query = v),
                  decoration: const InputDecoration(
                    hintText: 'Search dress, saree, category or SKU...',
                    prefixIcon: Icon(Icons.search),
                  ),
                ),
              ],
            ),
          ),
          if (_mode == 1)
            SizedBox(
              height: 36,
              child: ListView(
                padding: const EdgeInsets.symmetric(horizontal: 16),
                scrollDirection: Axis.horizontal,
                children: ['All', 'In Stock', 'Low Stock', 'Out of Stock']
                    .map((st) => Padding(
                          padding: const EdgeInsets.only(right: 8),
                          child: ChoiceChip(
                            label: Text(st),
                            selected: _stockFilter == st,
                            selectedColor: AppColors.terracotta,
                            labelStyle: TextStyle(
                              color: _stockFilter == st
                                  ? AppColors.white
                                  : AppColors.charcoal,
                              fontSize: 12,
                              fontWeight: FontWeight.w600,
                            ),
                            onSelected: (_) =>
                                setState(() => _stockFilter = st),
                          ),
                        ))
                    .toList(),
              ),
            ),
          const SizedBox(height: 6),
          Expanded(
            child: _mode == 0
                ? ListView.separated(
                    padding: const EdgeInsets.fromLTRB(16, 4, 16, 90),
                    itemCount: products.length,
                    separatorBuilder: (_, __) => const SizedBox(height: 10),
                    itemBuilder: (_, i) {
                      final p = products[i];
                      return InkWell(
                        borderRadius: BorderRadius.circular(18),
                        onTap: () => Navigator.push(
                          context,
                          MaterialPageRoute(
                            builder: (_) => AddEditProductScreen(existing: p),
                          ),
                        ),
                        child: Container(
                          padding: const EdgeInsets.all(14),
                          decoration: BoxDecoration(
                            color: AppColors.white,
                            borderRadius: BorderRadius.circular(18),
                            border: Border.all(color: AppColors.cardBorder),
                          ),
                          child: Row(
                            children: [
                              BoutiqueImage(
                                assetPath: p.primaryImage,
                                width: 62,
                                height: 76,
                                borderRadius: BorderRadius.circular(14),
                              ),
                              const SizedBox(width: 12),
                              Expanded(
                                child: Column(
                                  crossAxisAlignment: CrossAxisAlignment.start,
                                  children: [
                                    Row(
                                      mainAxisAlignment:
                                          MainAxisAlignment.spaceBetween,
                                      children: [
                                        Text(
                                          p.category,
                                          style: const TextStyle(
                                            fontSize: 11,
                                            fontWeight: FontWeight.w700,
                                            color: AppColors.deepBrown,
                                          ),
                                        ),
                                        StatusBadge(
                                          label:
                                              p.active ? 'Active' : 'Inactive',
                                        ),
                                      ],
                                    ),
                                    const SizedBox(height: 3),
                                    Text(
                                      p.name,
                                      maxLines: 2,
                                      overflow: TextOverflow.ellipsis,
                                      style: const TextStyle(
                                        fontWeight: FontWeight.w700,
                                        fontSize: 13.5,
                                      ),
                                    ),
                                    const SizedBox(height: 5),
                                    Row(
                                      mainAxisAlignment:
                                          MainAxisAlignment.spaceBetween,
                                      children: [
                                        Row(
                                          children: [
                                            Text(
                                              formatInr(p.sellingPrice),
                                              style: const TextStyle(
                                                fontWeight: FontWeight.w800,
                                                color: AppColors.terracotta,
                                                fontSize: 14,
                                              ),
                                            ),
                                            const SizedBox(width: 6),
                                            Text(
                                              formatInr(p.mrp),
                                              style: const TextStyle(
                                                fontSize: 11,
                                                color: AppColors.mutedText,
                                                decoration:
                                                    TextDecoration.lineThrough,
                                              ),
                                            ),
                                          ],
                                        ),
                                        Text(
                                          'Stock: ${p.totalStock}',
                                          style: TextStyle(
                                            fontSize: 12,
                                            fontWeight: FontWeight.w700,
                                            color: p.totalStock <= 5
                                                ? AppColors.errorRed
                                                : AppColors.successGreen,
                                          ),
                                        ),
                                      ],
                                    ),
                                  ],
                                ),
                              ),
                            ],
                          ),
                        ),
                      );
                    },
                  )
                : _VariantInventoryList(
                    products: products,
                    stockFilter: _stockFilter,
                    onAdjust: _openStockReasonSheet,
                  ),
          ),
        ],
      ),
    );
  }
}

class _VariantInventoryList extends StatelessWidget {
  final List<ProductModel> products;
  final String stockFilter;
  final void Function(BuildContext, ProductModel, ProductVariant, int) onAdjust;

  const _VariantInventoryList({
    required this.products,
    required this.stockFilter,
    required this.onAdjust,
  });

  @override
  Widget build(BuildContext context) {
    final rows = <(ProductModel, ProductVariant)>[];
    for (final p in products) {
      for (final v in p.variants) {
        if (stockFilter == 'All' || v.stockStatus == stockFilter) {
          rows.add((p, v));
        }
      }
    }

    return ListView.separated(
      padding: const EdgeInsets.fromLTRB(16, 4, 16, 90),
      itemCount: rows.length,
      separatorBuilder: (_, __) => const SizedBox(height: 10),
      itemBuilder: (ctx, i) {
        final (product, variant) = rows[i];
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
                assetPath: product.primaryImage,
                width: 48,
                height: 58,
                borderRadius: BorderRadius.circular(12),
              ),
              const SizedBox(width: 12),
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(
                      product.name,
                      maxLines: 1,
                      overflow: TextOverflow.ellipsis,
                      style: const TextStyle(
                          fontWeight: FontWeight.w700, fontSize: 13),
                    ),
                    const SizedBox(height: 2),
                    Text(
                      '${variant.size} • ${variant.colorName} • ${variant.sku}',
                      style: const TextStyle(
                          fontSize: 11, color: AppColors.mutedText),
                    ),
                    const SizedBox(height: 4),
                    StatusBadge(label: variant.stockStatus),
                  ],
                ),
              ),
              const SizedBox(width: 8),
              // Quick +/- Stock Steppers
              Row(
                children: [
                  IconButton.filledTonal(
                    style: IconButton.styleFrom(
                      backgroundColor: AppColors.warmCream,
                      minimumSize: const Size(38, 38),
                    ),
                    onPressed: variant.stock > 0
                        ? () => onAdjust(ctx, product, variant, -1)
                        : null,
                    icon: const Icon(Icons.remove,
                        size: 18, color: AppColors.charcoal),
                  ),
                  Padding(
                    padding: const EdgeInsets.symmetric(horizontal: 8),
                    child: Text(
                      '${variant.available}',
                      style: const TextStyle(
                        fontWeight: FontWeight.w800,
                        fontSize: 15,
                      ),
                    ),
                  ),
                  IconButton.filled(
                    style: IconButton.styleFrom(
                      backgroundColor: AppColors.terracotta,
                      minimumSize: const Size(38, 38),
                    ),
                    onPressed: () => onAdjust(ctx, product, variant, 5),
                    icon: const Icon(Icons.add, size: 18, color: Colors.white),
                  ),
                ],
              ),
            ],
          ),
        );
      },
    );
  }
}
