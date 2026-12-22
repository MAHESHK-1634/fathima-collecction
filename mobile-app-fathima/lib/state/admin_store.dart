import 'package:flutter/material.dart';
import '../data/seed_data.dart';
import '../models/admin_models.dart';

class AdminStore extends ChangeNotifier {
  bool _isLoggedIn = false;
  AdminUser _currentUser = SeedData.demoAdmin;

  List<CategoryModel> _categories = List.of(SeedData.categories);
  List<ProductModel> _products = List.of(SeedData.products);
  List<OrderModel> _orders = List.of(SeedData.orders);
  List<ReturnRequestModel> _returns = List.of(SeedData.returns);
  List<CustomerModel> _customers = List.of(SeedData.customers);
  List<CouponModel> _coupons = List.of(SeedData.coupons);
  List<BannerModel> _banners = List.of(SeedData.banners);
  List<ReviewModel> _reviews = List.of(SeedData.reviews);
  List<NotificationModel> _notifications = List.of(SeedData.notifications);
  List<ActivityLogModel> _activityLogs = List.of(SeedData.activityLogs);
  List<StockMovementModel> _stockMovements = List.of(SeedData.stockMovements);
  List<StaffModel> _staff = List.of(SeedData.staffList);
  ShippingSettingsModel _shipping = SeedData.shippingSettings;
  BusinessSettingsModel _business = SeedData.businessSettings;

  // Navigation helper for deep-links from Dashboard & Alerts into main tabs
  int _selectedTabIndex = 0;
  String? _ordersFilterPreset;

  bool get isLoggedIn => _isLoggedIn;
  AdminUser get currentUser => _currentUser;
  int get selectedTabIndex => _selectedTabIndex;
  String? get ordersFilterPreset => _ordersFilterPreset;

  List<CategoryModel> get categories => _categories;
  List<ProductModel> get products => _products;
  List<OrderModel> get orders => _orders;
  List<ReturnRequestModel> get returns => _returns;
  List<CustomerModel> get customers => _customers;
  List<CouponModel> get coupons => _coupons;
  List<BannerModel> get banners => _banners;
  List<ReviewModel> get reviews => _reviews;
  List<NotificationModel> get notifications => _notifications;
  List<ActivityLogModel> get activityLogs => _activityLogs;
  List<StockMovementModel> get stockMovements => _stockMovements;
  List<StaffModel> get staff => _staff;
  ShippingSettingsModel get shipping => _shipping;
  BusinessSettingsModel get business => _business;

  RoleModel get currentRole => SeedData.roles.firstWhere(
        (r) => r.id == _currentUser.roleId,
        orElse: () => SeedData.roles.first,
      );

  bool hasModuleAccess(String moduleName) =>
      currentRole.modules.contains(moduleName);

  int get unreadNotificationsCount =>
      _notifications.where((n) => !n.read).length;

  int get pendingOrdersCount => _orders
      .where((o) =>
          o.status == 'Confirmed' ||
          o.status == 'Processing' ||
          o.status == 'Packed')
      .length;

  int get pendingReturnsCount => _returns
      .where((r) => r.status == 'Requested' || r.status == 'Pending')
      .length;

  int get lowStockVariantsCount {
    int count = 0;
    for (final p in _products) {
      for (final v in p.variants) {
        if (v.available <= 5) count++;
      }
    }
    return count;
  }

  int get totalRevenue => _orders
      .where((o) => o.status != 'Cancelled')
      .fold<int>(0, (sum, o) => sum + o.total);

  int get pendingCodAmount => _orders
      .where((o) =>
          o.paymentMethod == 'Cash on Delivery' &&
          o.codCollectionStatus == 'Pending Collection' &&
          o.status != 'Cancelled')
      .fold<int>(0, (sum, o) => sum + o.total);

  int get collectedCodAmount => _orders
      .where((o) =>
          o.paymentMethod == 'Cash on Delivery' &&
          o.codCollectionStatus == 'Collected')
      .fold<int>(0, (sum, o) => sum + o.total);

  void setTab(int index, {String? ordersFilter}) {
    _selectedTabIndex = index;
    _ordersFilterPreset = ordersFilter;
    notifyListeners();
  }

  void clearOrdersFilterPreset() {
    _ordersFilterPreset = null;
  }

  void loginDemo({String? email, String? roleId}) {
    final chosenRole = roleId != null
        ? SeedData.roles.firstWhere((r) => r.id == roleId,
            orElse: () => SeedData.roles.first)
        : SeedData.roles.first;
    _currentUser = SeedData.demoAdmin.copyWith(
      roleId: chosenRole.id,
      roleLabel: chosenRole.name,
    );
    _isLoggedIn = true;
    _selectedTabIndex = 0;
    notifyListeners();
  }

  void switchRolePreview(String roleId) {
    final role = SeedData.roles.firstWhere((r) => r.id == roleId,
        orElse: () => SeedData.roles.first);
    _currentUser =
        _currentUser.copyWith(roleId: role.id, roleLabel: role.name);
    _addLog('Roles', 'Switched mobile preview role to ${role.name}', role.id);
    notifyListeners();
  }

  void logout() {
    _isLoggedIn = false;
    notifyListeners();
  }

  void _addLog(String module, String action, String recordId) {
    _activityLogs = [
      ActivityLogModel(
        id: 'log-${DateTime.now().millisecondsSinceEpoch}',
        adminName: _currentUser.name,
        module: module,
        action: action,
        recordId: recordId,
        timestamp: 'Just now',
      ),
      ..._activityLogs,
    ];
  }

  // --- Orders ---
  void updateOrderStatus(String orderId, String newStatus, {String? note}) {
    _orders = _orders.map((o) {
      if (o.id != orderId) return o;
      return o.copyWith(
        status: newStatus,
        adminNote: note ?? o.adminNote,
        codCollectionStatus: newStatus == 'Cancelled' && o.paymentMethod == 'Cash on Delivery'
            ? 'Cancelled'
            : o.codCollectionStatus,
      );
    }).toList();
    _addLog('Orders', 'Updated status to $newStatus', orderId);
    notifyListeners();
  }

  void updateOrderCourier(String orderId, String courier, String trackingId) {
    _orders = _orders.map((o) {
      if (o.id != orderId) return o;
      return o.copyWith(courier: courier, trackingId: trackingId);
    }).toList();
    _addLog('Delivery', 'Assigned $courier ($trackingId)', orderId);
    notifyListeners();
  }

  void updateCodStatus(String orderId, String codStatus) {
    _orders = _orders.map((o) {
      if (o.id != orderId) return o;
      return o.copyWith(
        codCollectionStatus: codStatus,
        paymentStatus: codStatus == 'Collected' ? 'Paid' : o.paymentStatus,
      );
    }).toList();
    _addLog('COD', 'Marked COD as $codStatus', orderId);
    notifyListeners();
  }

  // --- Products & Stock ---
  void toggleProductActive(String productId) {
    _products = _products.map((p) {
      if (p.id != productId) return p;
      return p.copyWith(active: !p.active);
    }).toList();
    _addLog('Products', 'Toggled visibility', productId);
    notifyListeners();
  }

  void saveProduct(ProductModel product, {bool isNew = false}) {
    if (isNew) {
      _products = [product, ..._products];
      _addLog('Products', 'Created ${product.name}', product.id);
    } else {
      _products =
          _products.map((p) => p.id == product.id ? product : p).toList();
      _addLog('Products', 'Updated ${product.name}', product.id);
    }
    notifyListeners();
  }

  void adjustVariantStock({
    required String productId,
    required String sku,
    required int delta,
    required String reason,
  }) {
    String prodName = '';
    _products = _products.map((p) {
      if (p.id != productId) return p;
      prodName = p.name;
      final updatedVariants = p.variants.map((v) {
        if (v.sku != sku) return v;
        final nextStock = (v.stock + delta).clamp(0, 9999);
        return v.copyWith(stock: nextStock);
      }).toList();
      return p.copyWith(variants: updatedVariants);
    }).toList();

    _stockMovements = [
      StockMovementModel(
        id: 'mov-${DateTime.now().millisecondsSinceEpoch}',
        sku: sku,
        productName: prodName,
        delta: delta,
        reason: reason,
        by: _currentUser.name,
        timestamp: 'Just now',
      ),
      ..._stockMovements,
    ];
    _addLog(
      'Inventory',
      'Adjusted stock ${delta >= 0 ? '+$delta' : '$delta'} ($reason)',
      sku,
    );
    notifyListeners();
  }

  // --- Categories ---
  void toggleCategoryActive(String id) {
    _categories = _categories
        .map((c) => c.id == id ? c.copyWith(active: !c.active) : c)
        .toList();
    _addLog('Categories', 'Toggled category status', id);
    notifyListeners();
  }

  void addCategory(CategoryModel cat) {
    _categories = [..._categories, cat];
    _addLog('Categories', 'Added category ${cat.name}', cat.id);
    notifyListeners();
  }

  // --- Returns ---
  void updateReturnStatus(String id, String status) {
    _returns = _returns
        .map((r) => r.id == id ? r.copyWith(status: status) : r)
        .toList();
    _addLog('Returns', 'Updated return request to $status', id);
    notifyListeners();
  }

  // --- Customers ---
  void toggleCustomerStatus(String id) {
    _customers = _customers.map((c) {
      if (c.id != id) return c;
      final next = c.status == 'Active' ? 'Inactive' : 'Active';
      return c.copyWith(status: next);
    }).toList();
    _addLog('Customers', 'Updated customer account status', id);
    notifyListeners();
  }

  // --- Coupons, Banners, Reviews ---
  void toggleCouponActive(String id) {
    _coupons = _coupons
        .map((c) => c.id == id ? c.copyWith(active: !c.active) : c)
        .toList();
    _addLog('Coupons', 'Toggled coupon status', id);
    notifyListeners();
  }

  void addCoupon(CouponModel coupon) {
    _coupons = [coupon, ..._coupons];
    _addLog('Coupons', 'Created coupon ${coupon.code}', coupon.code);
    notifyListeners();
  }

  void toggleBannerActive(String id) {
    _banners = _banners
        .map((b) => b.id == id ? b.copyWith(active: !b.active) : b)
        .toList();
    _addLog('Content', 'Updated homepage banner visibility', id);
    notifyListeners();
  }

  void updateReviewStatus(String id, String status) {
    _reviews = _reviews
        .map((r) => r.id == id ? r.copyWith(status: status) : r)
        .toList();
    _addLog('Reviews', 'Marked review $status', id);
    notifyListeners();
  }

  // --- Notifications ---
  void markNotificationRead(String id) {
    _notifications = _notifications
        .map((n) => n.id == id ? n.copyWith(read: true) : n)
        .toList();
    notifyListeners();
  }

  void markAllNotificationsRead() {
    _notifications =
        _notifications.map((n) => n.copyWith(read: true)).toList();
    notifyListeners();
  }

  // --- Staff & Settings ---
  void toggleStaffActive(String id) {
    _staff = _staff
        .map((s) => s.id == id ? s.copyWith(active: !s.active) : s)
        .toList();
    _addLog('Staff', 'Toggled staff access', id);
    notifyListeners();
  }

  void addStaffMember(StaffModel member) {
    _staff = [..._staff, member];
    _addLog('Staff', 'Added ${member.name} (${member.roleName})', member.id);
    notifyListeners();
  }

  void updateShippingSettings(ShippingSettingsModel next) {
    _shipping = next;
    _addLog('Shipping', 'Updated shipping rates & COD threshold', 'shipping');
    notifyListeners();
  }

  void updateBusinessSettings(BusinessSettingsModel next) {
    _business = next;
    _addLog('Settings', 'Updated store & WhatsApp settings', 'business');
    notifyListeners();
  }
}

class AdminScope extends InheritedNotifier<AdminStore> {
  const AdminScope({
    super.key,
    required AdminStore store,
    required super.child,
  }) : super(notifier: store);

  static AdminStore of(BuildContext context) {
    final scope = context.dependOnInheritedWidgetOfExactType<AdminScope>();
    assert(scope != null, 'AdminScope not found in widget tree');
    return scope!.notifier!;
  }
}
