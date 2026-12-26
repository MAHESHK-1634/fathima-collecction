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
  bool _gridView = false;
  String _query = '';
  String _categoryFilter = 'All';
  String _statusFilter = 'All';
  String _stockFilter = 'All';

  void _updateVariantStock(
    BuildContext context,
    ProductModel product,
    ProductVariant variant,
    int delta,
  ) {
    AdminScope.of(context).adjustVariantStock(
      productId: product.id,
      sku: variant.sku,
      delta: delta,
    );
    showAppSnackBar(
      context,
      'Updated ${variant.sku} stock (${delta > 0 ? '+$delta' : '$delta'})',
    );
  }

  @override
  Widget build(BuildContext context) {
    final store = AdminScope.of(context);
    final q = _query.trim().toLowerCase();

    final products = store.products.where((p) {
      final matchCat =
          _categoryFilter == 'All' || p.category == _categoryFilter;
      final matchStatus = _statusFilter == 'All'
          ? true
          : _statusFilter == 'Active'
              ? p.active
              : !p.active;
      final matchQ = q.isEmpty ||
          p.name.toLowerCase().contains(q) ||
          p.category.toLowerCase().contains(q) ||
          p.subcategory.toLowerCase().contains(q) ||
          p.variants.any((v) => v.sku.toLowerCase().contains(q));
      return matchCat && matchStatus && matchQ;
    }).toList();

    final variantRows = <(ProductModel, ProductVariant)>[];
    for (final p in products) {
      for (final v in p.variants) {
        final matchSt = _stockFilter == 'All' || v.stockStatus == _stockFilter;
        final matchQ = q.isEmpty ||
            p.name.toLowerCase().contains(q) ||
            v.sku.toLowerCase().contains(q) ||
            v.colorName.toLowerCase().contains(q);
        if (matchSt && matchQ) {
          variantRows.add((p, v));
        }
      }
    }

    return Scaffold(
      backgroundColor: AppColors.lightGrey,
      floatingActionButton: FloatingActionButton.extended(
        backgroundColor: AppColors.terracotta,
        foregroundColor: Colors.white,
        onPressed: () => Navigator.push(
          context,
          MaterialPageRoute(builder: (_) => const AddEditProductScreen()),
        ),
        icon: const Icon(Icons.add),
        label: const Text('Add Product'),
      ),
      body: Column(
        children: [
          Padding(
            padding: const EdgeInsets.fromLTRB(16, 12, 16, 8),
            child: Column(
              children: [
                LayoutBuilder(
                  builder: (_, constraints) {
                    final compact = constraints.maxWidth < 345;
                    final seg = SegmentedButton<int>(
                      showSelectedIcon: false,
                      segments: [
                        ButtonSegment(
                          value: 0,
                          icon: const Icon(Icons.checkroom, size: 16),
                          label: Text(
                            'Products',
                            maxLines: 1,
                            overflow: TextOverflow.ellipsis,
                            style: TextStyle(fontSize: compact ? 11.5 : 12.5),
                          ),
                        ),
                        ButtonSegment(
                          value: 1,
                          icon: const Icon(Icons.inventory_2_outlined, size: 16),
                          label: Text(
                            'Stock',
                            maxLines: 1,
                            overflow: TextOverflow.ellipsis,
                            style: TextStyle(fontSize: compact ? 11.5 : 12.5),
                          ),
                        ),
                      ],
                      selected: {_mode},
                      onSelectionChanged: (s) =>
                          setState(() => _mode = s.first),
                    );
                    final toggleBox = _mode == 0
                        ? Container(
                            decoration: BoxDecoration(
                              color: AppColors.white,
                              borderRadius: BorderRadius.circular(14),
                              border: Border.all(color: AppColors.cardBorder),
                            ),
                            child: Row(
                              mainAxisSize: MainAxisSize.min,
                              children: [
                                IconButton(
                                  visualDensity: VisualDensity.compact,
                                  tooltip: 'List view',
                                  onPressed: () =>
                                      setState(() => _gridView = false),
                                  icon: Icon(
                                    Icons.view_list_rounded,
                                    color: !_gridView
                                        ? AppColors.terracotta
                                        : AppColors.mutedText,
                                  ),
                                ),
                                IconButton(
                                  visualDensity: VisualDensity.compact,
                                  tooltip: 'Card grid view',
                                  onPressed: () =>
                                      setState(() => _gridView = true),
                                  icon: Icon(
                                    Icons.grid_view_rounded,
                                    color: _gridView
                                        ? AppColors.terracotta
                                        : AppColors.mutedText,
                                  ),
                                ),
                              ],
                            ),
                          )
                        : null;

                    if (compact && toggleBox != null) {
                      return Column(
                        crossAxisAlignment: CrossAxisAlignment.stretch,
                        children: [
                          seg,
                          const SizedBox(height: 8),
                          Align(
                            alignment: Alignment.centerRight,
                            child: toggleBox,
                          ),
                        ],
                      );
                    }
                    return Row(
                      children: [
                        Expanded(child: seg),
                        if (toggleBox != null) ...[
                          const SizedBox(width: 8),
                          toggleBox,
                        ],
                      ],
                    );
                  },
                ),
                const SizedBox(height: 10),
                TextField(
                  onChanged: (v) => setState(() => _query = v),
                  decoration: const InputDecoration(
                    hintText: 'Search product, category, or SKU...',
                    prefixIcon: Icon(Icons.search),
                    isDense: true,
                  ),
                ),
                const SizedBox(height: 8),
                if (_mode == 0)
                  Row(
                    children: [
                      Expanded(
                        child: BoutiqueDropdown(
                          label: 'Category',
                          value: _categoryFilter,
                          options: [
                            'All',
                            ...store.categories.map((c) => c.name),
                          ].toSet().toList(),
                          onChanged: (v) =>
                              setState(() => _categoryFilter = v),
                        ),
                      ),
                      const SizedBox(width: 8),
                      Expanded(
                        child: BoutiqueDropdown(
                          label: 'Status',
                          value: _statusFilter,
                          options: const ['All', 'Active', 'Inactive'],
                          onChanged: (v) =>
                              setState(() => _statusFilter = v),
                        ),
                      ),
                    ],
                  )
                else
                  HorizontalChipBar(
                    items: const [
                      'All',
                      'In Stock',
                      'Low Stock',
                      'Out of Stock',
                    ],
                    selected: _stockFilter,
                    padding: EdgeInsets.zero,
                    onSelected: (st) => setState(() => _stockFilter = st),
                  ),
              ],
            ),
          ),
          Expanded(
            child: _mode == 0
                ? products.isEmpty
                    ? const Center(
                        child: Text('No matching products.',
                            style: TextStyle(color: AppColors.mutedText)),
                      )
                    : _gridView
                        ? LayoutBuilder(
                            builder: (_, constraints) {
                              final w = constraints.maxWidth;
                              final cols = w >= 620 ? 3 : 2;
                              final aspect = w < 350 ? 0.53 : (w >= 620 ? 0.62 : 0.58);
                              return GridView.builder(
                                padding:
                                    const EdgeInsets.fromLTRB(16, 4, 16, 100),
                                itemCount: products.length,
                                gridDelegate:
                                    SliverGridDelegateWithFixedCrossAxisCount(
                                  crossAxisCount: cols,
                                  mainAxisSpacing: 10,
                                  crossAxisSpacing: 10,
                                  childAspectRatio: aspect,
                                ),
                                itemBuilder: (_, i) {
                                  final p = products[i];
                                  final uniqueHexes = p.variants
                                      .map((v) => v.colorHex)
                                      .toSet()
                                      .take(4)
                                      .toList();
                                  return InkWell(
                                    borderRadius: BorderRadius.circular(18),
                                    onTap: () => Navigator.push(
                                      context,
                                      MaterialPageRoute(
                                        builder: (_) =>
                                            AddEditProductScreen(existing: p),
                                      ),
                                    ),
                                    child: Container(
                                      decoration: BoxDecoration(
                                        color: AppColors.white,
                                        borderRadius: BorderRadius.circular(18),
                                        border: Border.all(
                                            color: AppColors.cardBorder),
                                      ),
                                      child: Column(
                                        crossAxisAlignment:
                                            CrossAxisAlignment.start,
                                        children: [
                                          Expanded(
                                            child: Stack(
                                              children: [
                                                BoutiqueImage(
                                                  assetPath: p.primaryImage,
                                                  width: double.infinity,
                                                  height: double.infinity,
                                                  borderRadius:
                                                      const BorderRadius
                                                          .vertical(
                                                    top: Radius.circular(17),
                                                  ),
                                                ),
                                                if (p.discountPercent > 0)
                                                  Positioned(
                                                    bottom: 8,
                                                    left: 8,
                                                    child: Container(
                                                      padding: const EdgeInsets
                                                          .symmetric(
                                                          horizontal: 8,
                                                          vertical: 3),
                                                      decoration: BoxDecoration(
                                                        color:
                                                            AppColors.terracotta,
                                                        borderRadius:
                                                            BorderRadius
                                                                .circular(16),
                                                      ),
                                                      child: Text(
                                                        '${p.discountPercent}% OFF',
                                                        style: const TextStyle(
                                                          color: Colors.white,
                                                          fontSize: 10,
                                                          fontWeight:
                                                              FontWeight.w700,
                                                        ),
                                                      ),
                                                    ),
                                                  ),
                                                Positioned(
                                                  top: 8,
                                                  right: 8,
                                                  child: StatusBadge(
                                                    label: p.active
                                                        ? 'Active'
                                                        : 'Inactive',
                                                  ),
                                                ),
                                              ],
                                            ),
                                          ),
                                          Padding(
                                            padding: const EdgeInsets.all(10),
                                            child: Column(
                                              crossAxisAlignment:
                                                  CrossAxisAlignment.start,
                                              mainAxisSize: MainAxisSize.min,
                                              children: [
                                                Text(
                                                  '${p.category} • ${p.subcategory}',
                                                  maxLines: 1,
                                                  overflow:
                                                      TextOverflow.ellipsis,
                                                  style: const TextStyle(
                                                    fontSize: 10.5,
                                                    fontWeight: FontWeight.w700,
                                                    color: AppColors.deepBrown,
                                                  ),
                                                ),
                                                const SizedBox(height: 2),
                                                Text(
                                                  p.name,
                                                  maxLines: 2,
                                                  overflow:
                                                      TextOverflow.ellipsis,
                                                  style: const TextStyle(
                                                    fontWeight: FontWeight.w700,
                                                    fontSize: 13.5,
                                                    height: 1.25,
                                                  ),
                                                ),
                                                const SizedBox(height: 5),
                                                Row(
                                                  children: uniqueHexes
                                                      .map((hex) => Container(
                                                            width: 11,
                                                            height: 11,
                                                            margin:
                                                                const EdgeInsets
                                                                    .only(
                                                                    right: 4),
                                                            decoration:
                                                                BoxDecoration(
                                                              color: Color(hex),
                                                              shape: BoxShape
                                                                  .circle,
                                                              border: Border.all(
                                                                  color: Colors
                                                                      .black12),
                                                            ),
                                                          ))
                                                      .toList(),
                                                ),
                                                const SizedBox(height: 6),
                                                Row(
                                                  mainAxisAlignment:
                                                      MainAxisAlignment
                                                          .spaceBetween,
                                                  children: [
                                                    Expanded(
                                                      child: FittedBox(
                                                        fit: BoxFit.scaleDown,
                                                        alignment: Alignment
                                                            .centerLeft,
                                                        child: Text(
                                                          formatInr(
                                                              p.sellingPrice),
                                                          style:
                                                              const TextStyle(
                                                            fontWeight:
                                                                FontWeight.w800,
                                                            color: AppColors
                                                                .terracotta,
                                                            fontSize: 14.5,
                                                          ),
                                                        ),
                                                      ),
                                                    ),
                                                    const SizedBox(width: 6),
                                                    Text(
                                                      '${p.totalStock} pcs',
                                                      style: const TextStyle(
                                                        fontSize: 11,
                                                        color:
                                                            AppColors.mutedText,
                                                        fontWeight:
                                                            FontWeight.w600,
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
                              );
                            },
                          )
                        : ListView.separated(
                            padding: const EdgeInsets.fromLTRB(16, 4, 16, 100),
                            itemCount: products.length,
                            separatorBuilder: (_, __) =>
                                const SizedBox(height: 10),
                            itemBuilder: (_, i) {
                              final p = products[i];
                              final uniqueHexes = p.variants
                                  .map((v) => v.colorHex)
                                  .toSet()
                                  .take(4)
                                  .toList();
                              return InkWell(
                                borderRadius: BorderRadius.circular(18),
                                onTap: () => Navigator.push(
                                  context,
                                  MaterialPageRoute(
                                    builder: (_) =>
                                        AddEditProductScreen(existing: p),
                                  ),
                                ),
                                child: Container(
                                  padding: const EdgeInsets.all(14),
                                  decoration: BoxDecoration(
                                    color: AppColors.white,
                                    borderRadius: BorderRadius.circular(18),
                                    border: Border.all(
                                        color: AppColors.cardBorder),
                                  ),
                                  child: Row(
                                    children: [
                                      BoutiqueImage(
                                        assetPath: p.primaryImage,
                                        width: 64,
                                        height: 82,
                                        borderRadius: BorderRadius.circular(14),
                                      ),
                                      const SizedBox(width: 12),
                                      Expanded(
                                        child: Column(
                                          crossAxisAlignment:
                                              CrossAxisAlignment.start,
                                          children: [
                                            Row(
                                              mainAxisAlignment:
                                                  MainAxisAlignment
                                                      .spaceBetween,
                                              children: [
                                                Expanded(
                                                  child: Text(
                                                    '${p.category} • ${p.subcategory}',
                                                    maxLines: 1,
                                                    overflow:
                                                        TextOverflow.ellipsis,
                                                    style: const TextStyle(
                                                      fontSize: 11.5,
                                                      fontWeight:
                                                          FontWeight.w700,
                                                      color: AppColors.deepBrown,
                                                    ),
                                                  ),
                                                ),
                                                const SizedBox(width: 6),
                                                if (p.discountPercent > 0)
                                                  StatusBadge(
                                                      label:
                                                          '${p.discountPercent}% OFF'),
                                              ],
                                            ),
                                            const SizedBox(height: 3),
                                            Text(
                                              p.name,
                                              maxLines: 2,
                                              overflow: TextOverflow.ellipsis,
                                              style: const TextStyle(
                                                fontWeight: FontWeight.w700,
                                                fontSize: 14.5,
                                              ),
                                            ),
                                            const SizedBox(height: 6),
                                            SizedBox(
                                              width: double.infinity,
                                              child: Wrap(
                                                alignment:
                                                    WrapAlignment.spaceBetween,
                                                crossAxisAlignment:
                                                    WrapCrossAlignment.center,
                                                spacing: 8,
                                                runSpacing: 4,
                                                children: [
                                                  Row(
                                                    mainAxisSize:
                                                        MainAxisSize.min,
                                                    children: [
                                                      Text(
                                                        formatInr(
                                                            p.sellingPrice),
                                                        style: const TextStyle(
                                                          fontWeight:
                                                              FontWeight.w800,
                                                          color: AppColors
                                                              .terracotta,
                                                          fontSize: 15,
                                                        ),
                                                      ),
                                                      const SizedBox(width: 6),
                                                      Text(
                                                        formatInr(p.mrp),
                                                        style: const TextStyle(
                                                          fontSize: 11.5,
                                                          color: AppColors
                                                              .mutedText,
                                                          decoration:
                                                              TextDecoration
                                                                  .lineThrough,
                                                        ),
                                                      ),
                                                    ],
                                                  ),
                                                  Row(
                                                    mainAxisSize:
                                                        MainAxisSize.min,
                                                    children: [
                                                      ...uniqueHexes.map((hex) =>
                                                          Container(
                                                            width: 10,
                                                            height: 10,
                                                            margin:
                                                                const EdgeInsets
                                                                    .only(
                                                                    right: 3),
                                                            decoration:
                                                                BoxDecoration(
                                                              color: Color(hex),
                                                              shape: BoxShape
                                                                  .circle,
                                                              border: Border.all(
                                                                  color: Colors
                                                                      .black12),
                                                            ),
                                                          )),
                                                      const SizedBox(width: 4),
                                                      Text(
                                                        '${p.totalStock} pcs',
                                                        style: TextStyle(
                                                          fontSize: 11.5,
                                                          fontWeight:
                                                              FontWeight.w700,
                                                          color:
                                                              p.totalStock <= 8
                                                                  ? AppColors
                                                                      .errorRed
                                                                  : AppColors
                                                                      .successGreen,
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
                                    ],
                                  ),
                                ),
                              );
                            },
                          )
                : ListView.separated(
                    padding: const EdgeInsets.fromLTRB(16, 4, 16, 100),
                    itemCount: variantRows.length,
                    separatorBuilder: (_, __) => const SizedBox(height: 8),
                    itemBuilder: (_, i) {
                      final (prod, variant) = variantRows[i];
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
                              assetPath: prod.primaryImage,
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
                                    prod.name,
                                    maxLines: 1,
                                    overflow: TextOverflow.ellipsis,
                                    style: const TextStyle(
                                        fontWeight: FontWeight.w700,
                                        fontSize: 13.5),
                                  ),
                                  const SizedBox(height: 2),
                                  Text(
                                    '${variant.sku} • ${variant.size} • ${variant.colorName}',
                                    maxLines: 2,
                                    overflow: TextOverflow.ellipsis,
                                    style: const TextStyle(
                                        fontSize: 11.5,
                                        color: AppColors.mutedText),
                                  ),
                                  const SizedBox(height: 4),
                                  StatusBadge(label: variant.stockStatus),
                                ],
                              ),
                            ),
                            Row(
                              mainAxisSize: MainAxisSize.min,
                              children: [
                                IconButton(
                                  visualDensity: VisualDensity.compact,
                                  padding: EdgeInsets.zero,
                                  constraints: const BoxConstraints(
                                      minWidth: 32, minHeight: 32),
                                  onPressed: variant.available > 0
                                      ? () => _updateVariantStock(
                                          context, prod, variant, -1)
                                      : null,
                                  icon: const Icon(Icons.remove_circle_outline,
                                      size: 20),
                                ),
                                Padding(
                                  padding:
                                      const EdgeInsets.symmetric(horizontal: 4),
                                  child: Text(
                                    '${variant.available}',
                                    style: const TextStyle(
                                        fontWeight: FontWeight.w800,
                                        fontSize: 14),
                                  ),
                                ),
                                IconButton(
                                  visualDensity: VisualDensity.compact,
                                  padding: EdgeInsets.zero,
                                  constraints: const BoxConstraints(
                                      minWidth: 32, minHeight: 32),
                                  onPressed: () => _updateVariantStock(
                                      context, prod, variant, 5),
                                  icon: const Icon(Icons.add_circle_outline,
                                      color: AppColors.terracotta, size: 20),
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
