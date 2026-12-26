import 'package:flutter/material.dart';
import '../../models/admin_models.dart';
import '../../state/admin_store.dart';
import '../../theme/app_theme.dart';
import '../../widgets/common_widgets.dart';

class _AutoSwatch {
  final String name;
  final int hex;
  const _AutoSwatch(this.name, this.hex);
}

const List<_AutoSwatch> _presetSwatches = [
  _AutoSwatch('Terracotta', 0xFFD2622A),
  _AutoSwatch('Marigold Yellow', 0xFFE6A817),
  _AutoSwatch('Royal Plum', 0xFF5B2343),
  _AutoSwatch('Forest Olive', 0xFF556B2F),
  _AutoSwatch('Blush Peach', 0xFFF4C2C2),
  _AutoSwatch('Ivory Cream', 0xFFF8F1E5),
  _AutoSwatch('Rosewood', 0xFF8C3B3B),
  _AutoSwatch('Midnight Charcoal', 0xFF2A2A2A),
  _AutoSwatch('Emerald Green', 0xFF1C6B4B),
  _AutoSwatch('Deep Maroon', 0xFF6E1C28),
];

const List<_AutoSwatch> _extraSwatches = [
  _AutoSwatch('Crimson Red', 0xFFDC143C),
  _AutoSwatch('Coral', 0xFFFF7F50),
  _AutoSwatch('Peach', 0xFFFFCBA4),
  _AutoSwatch('Mustard Gold', 0xFFD4AF37),
  _AutoSwatch('Sage Green', 0xFF8F9779),
  _AutoSwatch('Teal', 0xFF008080),
  _AutoSwatch('Royal Blue', 0xFF4169E1),
  _AutoSwatch('Navy Blue', 0xFF000080),
  _AutoSwatch('Lavender', 0xFFB57EDC),
  _AutoSwatch('Rani Pink', 0xFFE0115F),
  _AutoSwatch('Wine', 0xFF722F37),
  _AutoSwatch('Chocolate Brown', 0xFF5C3A21),
  _AutoSwatch('Sand Beige', 0xFFD2B48C),
  _AutoSwatch('Jet Black', 0xFF111111),
];

bool _isLightColor(int argb) {
  final c = Color(argb);
  final r = (c.r * 255).round();
  final g = (c.g * 255).round();
  final b = (c.b * 255).round();
  return (r * 299 + g * 587 + b * 114) / 1000 > 185;
}

class AddEditProductScreen extends StatefulWidget {
  final ProductModel? existing;
  const AddEditProductScreen({super.key, this.existing});

  @override
  State<AddEditProductScreen> createState() => _AddEditProductScreenState();
}

class _AddEditProductScreenState extends State<AddEditProductScreen> {
  final _nameCtrl = TextEditingController();
  final _priceCtrl = TextEditingController(text: '2999');
  final _costCtrl = TextEditingController(text: '1650');
  final _offerCtrl = TextEditingController(text: '25');
  final _mrpCtrl = TextEditingController(text: '3999');
  final _fabricCtrl = TextEditingController();
  final _descCtrl = TextEditingController();
  final _newSubCtrl = TextEditingController();

  String _category = 'Sarees';
  String _subcategory = '';
  bool _isNew = true;
  bool _isBest = false;
  bool _isTrending = false;
  bool _active = true;

  final List<String> _selectedImages = [];
  final List<String> _sizes = ['S', 'M', 'L', 'XL'];
  final List<_AutoSwatch> _selectedColors = [];

  static const _galleryOptions = [
    'assets/images/prod-purple-saree.jpg',
    'assets/images/prod-yellow-festive.jpg',
    'assets/images/prod-olive-anarkali.jpg',
    'assets/images/prod-floral-coord.jpg',
    'assets/images/prod-terracotta-anarkali.jpg',
    'assets/images/prod-rose-organza-saree.jpg',
    'assets/images/prod-cream-top.jpg',
    'assets/images/prod-rust-dress.jpg',
  ];

  int _calcMrp(int price, int offerPct) {
    final pct = offerPct.clamp(0, 95);
    if (pct <= 0 || price <= 0) return price;
    return (price / (1 - pct / 100)).round();
  }

  int _calcOffer(int price, int mrp) {
    if (mrp <= price || mrp <= 0) return 0;
    return (((mrp - price) / mrp) * 100).round().clamp(0, 95);
  }

  @override
  void initState() {
    super.initState();
    final p = widget.existing;
    if (p != null) {
      _nameCtrl.text = p.name;
      _priceCtrl.text = '${p.sellingPrice}';
      _costCtrl.text = '${p.effectiveCostPrice}';
      _mrpCtrl.text = '${p.mrp}';
      _offerCtrl.text = '${_calcOffer(p.sellingPrice, p.mrp)}';
      _fabricCtrl.text = p.fabric;
      _descCtrl.text = p.description;
      _category = p.category;
      _subcategory = p.subcategory;
      _isNew = p.isNewArrival;
      _isBest = p.isBestSeller;
      _isTrending = p.isTrending;
      _active = p.active;
      _selectedImages.addAll(p.imageAssets);

      final seenHex = <int>{};
      for (final v in p.variants) {
        if (seenHex.add(v.colorHex)) {
          _selectedColors.add(_AutoSwatch(v.colorName, v.colorHex));
        }
      }
      if (_selectedColors.isEmpty) {
        _selectedColors.add(_presetSwatches.first);
      }
    } else {
      _selectedImages.add('assets/images/prod-terracotta-anarkali.jpg');
      _selectedColors.add(_presetSwatches.first);
    }
  }

  @override
  void dispose() {
    _nameCtrl.dispose();
    _priceCtrl.dispose();
    _costCtrl.dispose();
    _offerCtrl.dispose();
    _mrpCtrl.dispose();
    _fabricCtrl.dispose();
    _descCtrl.dispose();
    _newSubCtrl.dispose();
    super.dispose();
  }

  void _syncMrpFromPriceOrOffer() {
    final price = int.tryParse(_priceCtrl.text.trim()) ?? 0;
    final pct = (int.tryParse(_offerCtrl.text.trim()) ?? 0).clamp(0, 95);
    _mrpCtrl.text = '${_calcMrp(price, pct)}';
    setState(() {});
  }

  void _syncOfferFromMrp() {
    final price = int.tryParse(_priceCtrl.text.trim()) ?? 0;
    final mrp = int.tryParse(_mrpCtrl.text.trim()) ?? 0;
    _offerCtrl.text = '${_calcOffer(price, mrp)}';
    setState(() {});
  }

  void _toggleColor(_AutoSwatch sw) {
    final exists = _selectedColors
        .any((c) => c.hex == sw.hex || c.name.toLowerCase() == sw.name.toLowerCase());
    if (exists) {
      if (_selectedColors.length <= 1) {
        showAppSnackBar(context, 'Keep at least one colour', isError: true);
        return;
      }
      setState(() {
        _selectedColors.removeWhere(
            (c) => c.hex == sw.hex || c.name.toLowerCase() == sw.name.toLowerCase());
      });
    } else {
      setState(() => _selectedColors.add(sw));
    }
  }

  void _openCustomColorPicker() {
    showModalBottomSheet(
      context: context,
      isScrollControlled: true,
      backgroundColor: AppColors.white,
      shape: const RoundedRectangleBorder(
        borderRadius: BorderRadius.vertical(top: Radius.circular(24)),
      ),
      builder: (ctx) => SafeArea(
        child: SingleChildScrollView(
          padding: const EdgeInsets.all(20),
          child: Column(
            mainAxisSize: MainAxisSize.min,
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
            const Text(
              'Pick Boutique Shade (Auto-Named)',
              style: TextStyle(fontSize: 16, fontWeight: FontWeight.w800),
            ),
            const SizedBox(height: 6),
            const Text(
              'Tap any shade below — the system assigns its colour name automatically.',
              style: TextStyle(fontSize: 12, color: AppColors.mutedText),
            ),
            const SizedBox(height: 14),
            Wrap(
              spacing: 12,
              runSpacing: 12,
              children: _extraSwatches.map((sw) {
                final picked = _selectedColors.any((c) => c.hex == sw.hex);
                final light = _isLightColor(sw.hex);
                return GestureDetector(
                  onTap: () {
                    if (!picked) {
                      setState(() => _selectedColors.add(sw));
                    }
                    Navigator.pop(ctx);
                  },
                  child: Container(
                    width: 40,
                    height: 40,
                    decoration: BoxDecoration(
                      color: Color(sw.hex),
                      shape: BoxShape.circle,
                      border: Border.all(
                        color: picked ? AppColors.charcoal : Colors.black12,
                        width: picked ? 2.5 : 1,
                      ),
                    ),
                    child: picked
                        ? Icon(Icons.check,
                            size: 18,
                            color: light ? AppColors.charcoal : Colors.white)
                        : null,
                  ),
                );
              }).toList(),
            ),
            const SizedBox(height: 12),
            ],
          ),
        ),
      ),
    );
  }

  void _pickPhotoSheet() {
    showModalBottomSheet(
      context: context,
      backgroundColor: AppColors.white,
      shape: const RoundedRectangleBorder(
        borderRadius: BorderRadius.vertical(top: Radius.circular(24)),
      ),
      builder: (ctx) => SafeArea(
        child: Padding(
          padding: const EdgeInsets.all(20),
          child: Column(
            mainAxisSize: MainAxisSize.min,
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
            const Text(
              'Upload / Choose Product Photo',
              style: TextStyle(fontSize: 16, fontWeight: FontWeight.w700),
            ),
            const SizedBox(height: 12),
            SizedBox(
              height: 96,
              child: ListView.separated(
                scrollDirection: Axis.horizontal,
                itemCount: _galleryOptions.length,
                separatorBuilder: (_, __) => const SizedBox(width: 10),
                itemBuilder: (_, i) {
                  final img = _galleryOptions[i];
                  return GestureDetector(
                    onTap: () {
                      setState(() {
                        if (!_selectedImages.contains(img)) {
                          _selectedImages.add(img);
                        }
                      });
                      Navigator.pop(ctx);
                    },
                    child: BoutiqueImage(
                      assetPath: img,
                      width: 78,
                      height: 96,
                      borderRadius: BorderRadius.circular(14),
                    ),
                  );
                },
              ),
            ),
          ],
        ),
      ),
      ),
    );
  }

  void _save() {
    final name = _nameCtrl.text.trim();
    final price = int.tryParse(_priceCtrl.text.trim()) ?? 0;
    final cost = int.tryParse(_costCtrl.text.trim()) ?? 0;
    final mrp = int.tryParse(_mrpCtrl.text.trim()) ?? 0;
    if (name.isEmpty || price <= 0 || mrp < price) {
      showAppSnackBar(
        context,
        'Enter valid name and ensure Original MRP >= Selling Price',
        isError: true,
      );
      return;
    }

    final store = AdminScope.of(context);
    final chosenSub = _newSubCtrl.text.trim().isNotEmpty
        ? _newSubCtrl.text.trim()
        : (_subcategory.isNotEmpty ? _subcategory : 'Signature');
    store.ensureSubcategory(_category, chosenSub);

    final isNew = widget.existing == null;
    final id = widget.existing?.id ??
        'flc-${DateTime.now().millisecondsSinceEpoch % 10000}';
    final prefix = _category.substring(0, 3).toUpperCase();

    final variants = <ProductVariant>[];
    for (final sz in _sizes) {
      for (final clr in _selectedColors) {
        final code = clr.name
            .replaceAll(RegExp(r'[^A-Za-z]'), '')
            .padRight(3, 'X')
            .substring(0, 3)
            .toUpperCase();
        final existingMatch = widget.existing?.variants.where(
              (v) => v.size == sz && v.colorHex == clr.hex,
            ) ??
            const [];
        if (existingMatch.isNotEmpty) {
          variants.add(existingMatch.first);
        } else {
          variants.add(ProductVariant(
            sku: 'FLC-$prefix-$id-$sz-$code',
            size: sz,
            colorName: clr.name,
            colorHex: clr.hex,
            stock: 8,
          ));
        }
      }
    }

    final model = ProductModel(
      id: id,
      name: name,
      slug: name.toLowerCase().replaceAll(' ', '-'),
      category: _category,
      subcategory: chosenSub,
      mrp: mrp,
      sellingPrice: price,
      costPrice: cost,
      fabric: _fabricCtrl.text.trim().isEmpty
          ? 'Premium Silk Blend'
          : _fabricCtrl.text.trim(),
      careInstructions: 'Dry Clean Only',
      description: _descCtrl.text.trim().isEmpty
          ? 'Curated boutique piece from Fathima Ladis Collection.'
          : _descCtrl.text.trim(),
      imageAssets: List.of(_selectedImages),
      variants: variants,
      active: _active,
      isNewArrival: _isNew,
      isBestSeller: _isBest,
      isTrending: _isTrending,
    );

    store.saveProduct(model, isNew: isNew);
    Navigator.pop(context);
    showAppSnackBar(
        context, isNew ? 'Product added to catalog' : 'Product updated');
  }

  @override
  Widget build(BuildContext context) {
    final store = AdminScope.of(context);
    final selectedCat = store.categories.firstWhere(
      (c) => c.name == _category,
      orElse: () => store.categories.first,
    );

    final subOptions = <String>{
      ...selectedCat.subcategories,
      ...store.products
          .where((p) => p.category == _category)
          .map((p) => p.subcategory),
      if (_subcategory.isNotEmpty) _subcategory,
    }.where((s) => s.trim().isNotEmpty).toList();

    final effectiveSub = subOptions.contains(_subcategory)
        ? _subcategory
        : (subOptions.isNotEmpty ? subOptions.first : '');

    final allSwatches = <_AutoSwatch>[..._selectedColors];
    for (final p in _presetSwatches) {
      final has = allSwatches
          .any((c) => c.hex == p.hex || c.name.toLowerCase() == p.name.toLowerCase());
      if (!has) allSwatches.add(p);
    }

    final price = int.tryParse(_priceCtrl.text.trim()) ?? 0;
    final cost = int.tryParse(_costCtrl.text.trim()) ?? 0;
    final mrp = int.tryParse(_mrpCtrl.text.trim()) ?? 0;
    final discPct = _calcOffer(price, mrp);
    final margin = price - cost;

    return Scaffold(
      appBar: AppBar(
        title: Text(widget.existing == null ? 'Add Product' : 'Edit Product'),
      ),
      body: ListView(
        padding: const EdgeInsets.fromLTRB(16, 12, 16, 24),
        children: [
          // Photos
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
                const Text('Product Photos',
                    style:
                        TextStyle(fontWeight: FontWeight.w700, fontSize: 14)),
                const SizedBox(height: 10),
                SizedBox(
                  height: 92,
                  child: ListView(
                    scrollDirection: Axis.horizontal,
                    children: [
                      InkWell(
                        onTap: _pickPhotoSheet,
                        borderRadius: BorderRadius.circular(14),
                        child: Container(
                          width: 82,
                          height: 92,
                          decoration: BoxDecoration(
                            color: AppColors.warmCream,
                            borderRadius: BorderRadius.circular(14),
                            border: Border.all(color: AppColors.terracotta),
                          ),
                          child: const Column(
                            mainAxisAlignment: MainAxisAlignment.center,
                            children: [
                              Icon(Icons.add_a_photo_outlined,
                                  color: AppColors.terracotta),
                              SizedBox(height: 4),
                              Text('Upload Photo',
                                  style: TextStyle(
                                      fontSize: 10.5,
                                      fontWeight: FontWeight.w700,
                                      color: AppColors.terracotta)),
                            ],
                          ),
                        ),
                      ),
                      const SizedBox(width: 10),
                      ..._selectedImages.map((img) => Padding(
                            padding: const EdgeInsets.only(right: 10),
                            child: Stack(
                              children: [
                                BoutiqueImage(
                                  assetPath: img,
                                  width: 78,
                                  height: 92,
                                  borderRadius: BorderRadius.circular(14),
                                ),
                                if (_selectedImages.length > 1)
                                  Positioned(
                                    top: 4,
                                    right: 4,
                                    child: GestureDetector(
                                      onTap: () => setState(
                                          () => _selectedImages.remove(img)),
                                      child: Container(
                                        padding: const EdgeInsets.all(3),
                                        decoration: const BoxDecoration(
                                          color: Colors.black54,
                                          shape: BoxShape.circle,
                                        ),
                                        child: const Icon(Icons.close,
                                            size: 13, color: Colors.white),
                                      ),
                                    ),
                                  ),
                              ],
                            ),
                          )),
                    ],
                  ),
                ),
              ],
            ),
          ),
          const SizedBox(height: 12),
          // Basic Info & Subcategory Dropdown + New Subcategory Add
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
                const Text('Basic Information',
                    style:
                        TextStyle(fontWeight: FontWeight.w700, fontSize: 14)),
                const SizedBox(height: 12),
                TextField(
                  controller: _nameCtrl,
                  decoration:
                      const InputDecoration(labelText: 'Product Title *'),
                ),
                const SizedBox(height: 10),
                BoutiqueDropdown(
                  label: 'Category',
                  value: _category,
                  options: store.categories.map((c) => c.name).toSet().toList(),
                  onChanged: (v) {
                    final cat = store.categories.firstWhere((c) => c.name == v,
                        orElse: () => store.categories.first);
                    setState(() {
                      _category = v;
                      _subcategory = cat.subcategories.isNotEmpty
                          ? cat.subcategories.first
                          : '';
                    });
                  },
                ),
                const SizedBox(height: 10),
                if (subOptions.isNotEmpty)
                  BoutiqueDropdown(
                    label: 'Subcategory',
                    value: effectiveSub,
                    options: subOptions,
                    onChanged: (v) => setState(() => _subcategory = v),
                  ),
                const SizedBox(height: 8),
                Row(
                  children: [
                    Expanded(
                      child: TextField(
                        controller: _newSubCtrl,
                        decoration: const InputDecoration(
                          labelText: 'New subcategory (if not listed)',
                          isDense: true,
                        ),
                      ),
                    ),
                    const SizedBox(width: 8),
                    OutlinedButton(
                      onPressed: () {
                        final added = _newSubCtrl.text.trim();
                        if (added.isEmpty) return;
                        store.ensureSubcategory(_category, added);
                        setState(() {
                          _subcategory = added;
                          _newSubCtrl.clear();
                        });
                        showAppSnackBar(
                            context, 'Added "$added" to $_category');
                      },
                      child: const Text('+ Add'),
                    ),
                  ],
                ),
                const SizedBox(height: 10),
                TextField(
                  controller: _fabricCtrl,
                  decoration:
                      const InputDecoration(labelText: 'Fabric & Material'),
                ),
                const SizedBox(height: 10),
                TextField(
                  controller: _descCtrl,
                  maxLines: 3,
                  decoration: const InputDecoration(labelText: 'Description'),
                ),
              ],
            ),
          ),
          const SizedBox(height: 12),
          // Pricing, Cost, Offer % -> Auto MRP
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
                const Text('Pricing & Offer Calculation',
                    style:
                        TextStyle(fontWeight: FontWeight.w700, fontSize: 14)),
                const SizedBox(height: 12),
                Row(
                  children: [
                    Expanded(
                      child: TextField(
                        controller: _priceCtrl,
                        keyboardType: TextInputType.number,
                        onChanged: (_) => _syncMrpFromPriceOrOffer(),
                        decoration: const InputDecoration(
                            labelText: 'Selling Price (₹) *'),
                      ),
                    ),
                    const SizedBox(width: 10),
                    Expanded(
                      child: TextField(
                        controller: _costCtrl,
                        keyboardType: TextInputType.number,
                        onChanged: (_) => setState(() {}),
                        decoration:
                            const InputDecoration(labelText: 'Cost Price (₹)'),
                      ),
                    ),
                  ],
                ),
                const SizedBox(height: 10),
                Row(
                  children: [
                    Expanded(
                      child: TextField(
                        controller: _offerCtrl,
                        keyboardType: TextInputType.number,
                        onChanged: (_) => _syncMrpFromPriceOrOffer(),
                        decoration:
                            const InputDecoration(labelText: 'Offer %'),
                      ),
                    ),
                    const SizedBox(width: 10),
                    Expanded(
                      child: TextField(
                        controller: _mrpCtrl,
                        keyboardType: TextInputType.number,
                        onChanged: (_) => _syncOfferFromMrp(),
                        decoration: const InputDecoration(
                            labelText: 'Original MRP (₹)'),
                      ),
                    ),
                  ],
                ),
                const SizedBox(height: 10),
                Container(
                  padding: const EdgeInsets.all(12),
                  decoration: BoxDecoration(
                    color: AppColors.warmCream,
                    borderRadius: BorderRadius.circular(12),
                  ),
                  child: Row(
                    mainAxisAlignment: MainAxisAlignment.spaceBetween,
                    children: [
                      Text('Offer: $discPct% OFF',
                          style: const TextStyle(
                              fontWeight: FontWeight.w700,
                              color: AppColors.terracotta,
                              fontSize: 12)),
                      Text(
                        'Margin: ${formatInr(margin)}',
                        style: TextStyle(
                          fontWeight: FontWeight.w700,
                          fontSize: 12,
                          color: margin >= 0
                              ? AppColors.successGreen
                              : AppColors.errorRed,
                        ),
                      ),
                    ],
                  ),
                ),
              ],
            ),
          ),
          const SizedBox(height: 12),
          // Sizes & Visual Colour Swatches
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
                const Text('Sizes & Colours',
                    style:
                        TextStyle(fontWeight: FontWeight.w700, fontSize: 14)),
                const SizedBox(height: 10),
                Wrap(
                  spacing: 8,
                  runSpacing: 8,
                  children: ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'Free Size']
                      .map((sz) {
                    final selected = _sizes.contains(sz);
                    return FilterChip(
                      label: Text(sz),
                      selected: selected,
                      selectedColor: AppColors.charcoal,
                      labelStyle: TextStyle(
                        color: selected ? Colors.white : AppColors.charcoal,
                        fontWeight: FontWeight.w600,
                        fontSize: 12,
                      ),
                      onSelected: (_) {
                        setState(() {
                          if (selected && _sizes.length > 1) {
                            _sizes.remove(sz);
                          } else if (!selected) {
                            _sizes.add(sz);
                          }
                        });
                      },
                    );
                  }).toList(),
                ),
                const Divider(height: 22),
                Row(
                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                  children: [
                    const Text('Available Colours *',
                        style: TextStyle(
                            fontSize: 12.5,
                            fontWeight: FontWeight.w600,
                            color: AppColors.deepBrown)),
                    Text('${_selectedColors.length} selected',
                        style: const TextStyle(
                            fontSize: 11.5, color: AppColors.mutedText)),
                  ],
                ),
                const SizedBox(height: 10),
                Wrap(
                  spacing: 10,
                  runSpacing: 10,
                  crossAxisAlignment: WrapCrossAlignment.center,
                  children: [
                    ...allSwatches.map((sw) {
                      final picked = _selectedColors.any((c) =>
                          c.hex == sw.hex ||
                          c.name.toLowerCase() == sw.name.toLowerCase());
                      final light = _isLightColor(sw.hex);
                      return GestureDetector(
                        onTap: () => _toggleColor(sw),
                        child: Container(
                          width: 36,
                          height: 36,
                          decoration: BoxDecoration(
                            color: Color(sw.hex),
                            shape: BoxShape.circle,
                            border: Border.all(
                              color: picked
                                  ? AppColors.charcoal
                                  : Colors.black12,
                              width: picked ? 2.5 : 1,
                            ),
                          ),
                          child: picked
                              ? Icon(Icons.check,
                                  size: 16,
                                  color:
                                      light ? AppColors.charcoal : Colors.white)
                              : null,
                        ),
                      );
                    }),
                    OutlinedButton.icon(
                      style: OutlinedButton.styleFrom(
                        minimumSize: const Size(96, 36),
                        backgroundColor: AppColors.warmCream,
                      ),
                      onPressed: _openCustomColorPicker,
                      icon: const Icon(Icons.palette_outlined,
                          size: 16, color: AppColors.terracotta),
                      label: const Text('+ Custom',
                          style: TextStyle(
                              fontSize: 12,
                              color: AppColors.terracotta,
                              fontWeight: FontWeight.w700)),
                    ),
                  ],
                ),
              ],
            ),
          ),
          const SizedBox(height: 12),
          // Visibility flags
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
                  title: const Text('Published on Storefront'),
                  activeThumbColor: AppColors.terracotta,
                  value: _active,
                  onChanged: (v) => setState(() => _active = v),
                ),
                SwitchListTile(
                  title: const Text('New Arrival'),
                  activeThumbColor: AppColors.terracotta,
                  value: _isNew,
                  onChanged: (v) => setState(() => _isNew = v),
                ),
                SwitchListTile(
                  title: const Text('Best Seller'),
                  activeThumbColor: AppColors.terracotta,
                  value: _isBest,
                  onChanged: (v) => setState(() => _isBest = v),
                ),
                SwitchListTile(
                  title: const Text('Trending Carousel'),
                  activeThumbColor: AppColors.terracotta,
                  value: _isTrending,
                  onChanged: (v) => setState(() => _isTrending = v),
                ),
              ],
            ),
          ),
        ],
      ),
      bottomNavigationBar: SafeArea(
        child: Container(
          padding: const EdgeInsets.fromLTRB(16, 10, 16, 12),
          decoration: const BoxDecoration(
            color: AppColors.white,
            border: Border(top: BorderSide(color: AppColors.cardBorder)),
          ),
          child: SizedBox(
            width: double.infinity,
            child: ElevatedButton.icon(
              onPressed: _save,
              icon: const Icon(Icons.save_outlined),
              label: Text(widget.existing == null
                  ? 'Save New Product'
                  : 'Update Product'),
            ),
          ),
        ),
      ),
    );
  }
}
