import 'package:flutter/material.dart';
import '../../models/admin_models.dart';
import '../../state/admin_store.dart';
import '../../theme/app_theme.dart';
import '../../widgets/common_widgets.dart';

class AddEditProductScreen extends StatefulWidget {
  final ProductModel? existing;
  const AddEditProductScreen({super.key, this.existing});

  @override
  State<AddEditProductScreen> createState() => _AddEditProductScreenState();
}

class _AddEditProductScreenState extends State<AddEditProductScreen> {
  final _nameCtrl = TextEditingController();
  final _mrpCtrl = TextEditingController();
  final _priceCtrl = TextEditingController();
  final _fabricCtrl = TextEditingController();
  final _descCtrl = TextEditingController();

  String _category = 'Sarees';
  bool _isNew = true;
  bool _isBest = false;
  bool _isTrending = false;
  bool _active = true;

  final List<String> _selectedImages = [];
  final List<String> _sizes = ['S', 'M', 'L', 'XL'];
  final _galleryOptions = const [
    'assets/images/prod-purple-saree.jpg',
    'assets/images/prod-yellow-festive.jpg',
    'assets/images/prod-olive-anarkali.jpg',
    'assets/images/prod-floral-coord.jpg',
    'assets/images/prod-terracotta-anarkali.jpg',
    'assets/images/prod-rose-organza-saree.jpg',
    'assets/images/prod-cream-top.jpg',
    'assets/images/prod-rust-dress.jpg',
  ];

  @override
  void initState() {
    super.initState();
    final p = widget.existing;
    if (p != null) {
      _nameCtrl.text = p.name;
      _mrpCtrl.text = p.mrp.toString();
      _priceCtrl.text = p.sellingPrice.toString();
      _fabricCtrl.text = p.fabric;
      _descCtrl.text = p.description;
      _category = p.category;
      _isNew = p.isNewArrival;
      _isBest = p.isBestSeller;
      _isTrending = p.isTrending;
      _active = p.active;
      _selectedImages.addAll(p.imageAssets);
    } else {
      _selectedImages.add('assets/images/prod-terracotta-anarkali.jpg');
    }
  }

  @override
  void dispose() {
    _nameCtrl.dispose();
    _mrpCtrl.dispose();
    _priceCtrl.dispose();
    _fabricCtrl.dispose();
    _descCtrl.dispose();
    super.dispose();
  }

  void _pickCloudinaryDemoImage() {
    showModalBottomSheet(
      context: context,
      backgroundColor: AppColors.white,
      shape: const RoundedRectangleBorder(
        borderRadius: BorderRadius.vertical(top: Radius.circular(24)),
      ),
      builder: (ctx) => Padding(
        padding: const EdgeInsets.all(20),
        child: Column(
          mainAxisSize: MainAxisSize.min,
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            const Text(
              'Camera / Cloudinary Upload (Demo)',
              style: TextStyle(fontSize: 16, fontWeight: FontWeight.w700),
            ),
            const SizedBox(height: 4),
            const Text(
              'In production, image_picker captures from Camera/Gallery and uploads to Cloudinary.',
              style: TextStyle(fontSize: 12, color: AppColors.mutedText),
            ),
            const SizedBox(height: 14),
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
    );
  }

  void _save() {
    final name = _nameCtrl.text.trim();
    final mrp = int.tryParse(_mrpCtrl.text.trim()) ?? 0;
    final price = int.tryParse(_priceCtrl.text.trim()) ?? 0;
    if (name.isEmpty || mrp <= 0 || price <= 0) {
      showAppSnackBar(context, 'Enter valid product name, MRP and selling price',
          isError: true);
      return;
    }

    final store = AdminScope.of(context);
    final isNew = widget.existing == null;
    final id = widget.existing?.id ??
        'flc-${DateTime.now().millisecondsSinceEpoch % 10000}';
    final prefix = _category.substring(0, 3).toUpperCase();

    final variants = widget.existing?.variants ??
        _sizes
            .map((sz) => ProductVariant(
                  sku: 'FLC-$prefix-$id-$sz-DEF',
                  size: sz,
                  colorName: 'Boutique Signature',
                  colorHex: 0xFFD2622A,
                  stock: 10,
                ))
            .toList();

    final model = ProductModel(
      id: id,
      name: name,
      slug: name.toLowerCase().replaceAll(' ', '-'),
      category: _category,
      subcategory: 'Boutique Edit',
      mrp: mrp,
      sellingPrice: price,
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
    final mrp = int.tryParse(_mrpCtrl.text.trim()) ?? 0;
    final price = int.tryParse(_priceCtrl.text.trim()) ?? 0;
    final disc =
        mrp > 0 && price > 0 && price <= mrp ? (((mrp - price) / mrp) * 100).round() : 0;

    return Scaffold(
      appBar: AppBar(
        title: Text(widget.existing == null ? 'Add Product' : 'Edit Product'),
      ),
      body: ListView(
        padding: const EdgeInsets.fromLTRB(16, 12, 16, 96),
        children: [
          // Photos card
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
                const Text('Product Photos (Cloudinary Ready)',
                    style: TextStyle(fontWeight: FontWeight.w700, fontSize: 14)),
                const SizedBox(height: 10),
                SizedBox(
                  height: 92,
                  child: ListView(
                    scrollDirection: Axis.horizontal,
                    children: [
                      InkWell(
                        onTap: _pickCloudinaryDemoImage,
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
                              Text('Add Photo',
                                  style: TextStyle(
                                      fontSize: 11,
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
                                      child: const CircleAvatar(
                                        radius: 11,
                                        backgroundColor: Colors.black54,
                                        child: Icon(Icons.close,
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
          // Details card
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
                TextField(
                  controller: _nameCtrl,
                  decoration: const InputDecoration(labelText: 'Product Name'),
                ),
                const SizedBox(height: 12),
                DropdownButtonFormField<String>(
                  initialValue: _category,
                  decoration: const InputDecoration(labelText: 'Category'),
                  items: store.categories
                      .map((c) => DropdownMenuItem(
                            value: c.name,
                            child: Text(c.name),
                          ))
                      .toList(),
                  onChanged: (v) {
                    if (v != null) setState(() => _category = v);
                  },
                ),
                const SizedBox(height: 12),
                Row(
                  children: [
                    Expanded(
                      child: TextField(
                        controller: _mrpCtrl,
                        keyboardType: TextInputType.number,
                        onChanged: (_) => setState(() {}),
                        decoration: const InputDecoration(labelText: 'MRP (₹)'),
                      ),
                    ),
                    const SizedBox(width: 10),
                    Expanded(
                      child: TextField(
                        controller: _priceCtrl,
                        keyboardType: TextInputType.number,
                        onChanged: (_) => setState(() {}),
                        decoration:
                            const InputDecoration(labelText: 'Selling Price (₹)'),
                      ),
                    ),
                  ],
                ),
                if (disc > 0) ...[
                  const SizedBox(height: 8),
                  StatusBadge(label: '$disc% Discount Applied'),
                ],
                const SizedBox(height: 12),
                TextField(
                  controller: _fabricCtrl,
                  decoration: const InputDecoration(labelText: 'Fabric & Material'),
                ),
                const SizedBox(height: 12),
                TextField(
                  controller: _descCtrl,
                  maxLines: 3,
                  decoration: const InputDecoration(labelText: 'Description'),
                ),
              ],
            ),
          ),
          const SizedBox(height: 12),
          // Visibility flags
          Container(
            padding: const EdgeInsets.all(12),
            decoration: BoxDecoration(
              color: AppColors.white,
              borderRadius: BorderRadius.circular(18),
              border: Border.all(color: AppColors.cardBorder),
            ),
            child: Column(
              children: [
                SwitchListTile(
                  title: const Text('Published (Visible to Customers)',
                      style: TextStyle(fontSize: 14, fontWeight: FontWeight.w600)),
                  activeThumbColor: AppColors.terracotta,
                  value: _active,
                  onChanged: (v) => setState(() => _active = v),
                ),
                SwitchListTile(
                  title: const Text('New Arrival',
                      style: TextStyle(fontSize: 14, fontWeight: FontWeight.w600)),
                  activeThumbColor: AppColors.terracotta,
                  value: _isNew,
                  onChanged: (v) => setState(() => _isNew = v),
                ),
                SwitchListTile(
                  title: const Text('Best Seller',
                      style: TextStyle(fontSize: 14, fontWeight: FontWeight.w600)),
                  activeThumbColor: AppColors.terracotta,
                  value: _isBest,
                  onChanged: (v) => setState(() => _isBest = v),
                ),
                SwitchListTile(
                  title: const Text('Trending Style',
                      style: TextStyle(fontSize: 14, fontWeight: FontWeight.w600)),
                  activeThumbColor: AppColors.terracotta,
                  value: _isTrending,
                  onChanged: (v) => setState(() => _isTrending = v),
                ),
              ],
            ),
          ),
        ],
      ),
      bottomSheet: Container(
        padding: const EdgeInsets.fromLTRB(16, 10, 16, 16),
        decoration: const BoxDecoration(
          color: AppColors.white,
          border: Border(top: BorderSide(color: AppColors.cardBorder)),
        ),
        child: SafeArea(
          child: SizedBox(
            width: double.infinity,
            child: ElevatedButton(
              onPressed: _save,
              child: Text(widget.existing == null
                  ? 'Save & Publish Product'
                  : 'Save Changes'),
            ),
          ),
        ),
      ),
    );
  }
}
